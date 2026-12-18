// Exercício independente da suíte normal. Requer Docker local e clientes PostgreSQL 18.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { randomBytes, randomUUID } from 'node:crypto';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { BASE_SUPABASE, PAPEIS_SUPABASE, PASTA_MIGRACOES } from '../harness';
import { executar } from './operacao';

const raiz = mkdtempSync(join(tmpdir(), 'ratione-homologacao-'));
const pasta = join(raiz, 'copias');
const chave = join(raiz, 'teste.rtn-chave');
const senha = randomBytes(32).toString('hex');
const origem = 'postgres';
const destino = 'ratione_restauro_teste';
const a = randomUUID();
const b = randomUUID();
const usuarios = `insert into auth.users(id, email) values ('${a}','a@example.invalid'), ('${b}','b@example.invalid');`;
const migracoes = readdirSync(PASTA_MIGRACOES).filter(n => n.endsWith('.sql')).sort();
const env: NodeJS.ProcessEnv = {
  PATH: process.env.PATH, SystemRoot: process.env.SystemRoot, PGHOST: '127.0.0.1',
  PGUSER: 'postgres', PGPASSWORD: senha, PGDATABASE: origem, PGSSLMODE: 'disable',
  RATIONE_BACKUP_CHAVE: chave, RATIONE_BACKUP_PASTA: pasta,
};

function sql(banco: string, input: string) {
  return execFileSync('psql', ['-X', '-w', '-qAt', '-v', 'ON_ERROR_STOP=1', '-d', banco],
    { env, input, encoding: 'utf8', stdio: 'pipe', timeout: 30_000 }).trim();
}

let id: string | undefined;
try {
  mkdirSync(pasta);
  writeFileSync(chave, randomBytes(32), { mode: 0o600 });
  const contexto = execFileSync('docker', ['context', 'inspect', '--format', '{{.Endpoints.docker.Host}}'], { encoding: 'utf8' });
  if (process.env.DOCKER_HOST || !/^(npipe|unix):/.test(contexto)) throw Error('Use Docker local.');
  id = execFileSync('docker', ['run', '--rm', '--pull=never', '-d', '-p', '127.0.0.1::5432',
    '-e', 'POSTGRES_PASSWORD', 'postgres:18-alpine'],
    { encoding: 'utf8', env: { ...process.env, POSTGRES_PASSWORD: senha } }).trim();
  const endereco = execFileSync('docker', ['port', id, '5432/tcp'], { encoding: 'utf8' }).trim();
  const porta = /^127\.0\.0\.1:(\d+)$/.exec(endereco)?.[1];
  if (!porta) throw Error('Porta local ausente.');
  env.PGPORT = porta;
  for (let i = 0; i < 60; i++) {
    try { if (sql(origem, 'select 1;') === '1') break; } catch { /* inicialização */ }
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 500);
  }
  sql(origem, `create database ${destino};`);
  sql(origem, PAPEIS_SUPABASE + BASE_SUPABASE +
    migracoes.map(n => readFileSync(join(PASTA_MIGRACOES, n), 'utf8')).join('\n'));
  sql(origem, usuarios + `
    insert into public.itens_salvos(usuario_id, modulo, tipo, titulo) values
      ('${a}', 'PrazoZero', 'prazo', 'item A'), ('${b}', 'PrazoZero', 'prazo', 'item B');
    insert into public.documentos(usuario_id,tipo,tamanho_bytes,caminho,expira_em)
      values ('${a}','pdf',10,'teste',now()+interval '1 day');
    insert into public.analises_salvas(usuario_id,tamanho_bytes,caminho) values ('${a}',10,'teste');
    select public.gravar_versao_autos('${a}',gen_random_uuid(),1,null,1,true,
      decode(repeat('ab',40),'hex'),array(select id from public.documentos),'{}','{}');
  `);
  const contagens = `select (select count(*) from perfis), (select count(*) from itens_salvos),
    (select count(*) from documentos), (select count(*) from analises_salvas),
    (select count(*) from autos_versoes), (select count(*) from autos_referencias),
    (select count(*) from autos_sequencias);`;
  assert.equal(sql(origem, contagens), '2|2|1|1|1|1|1');
  // Excede o buffer do pipe com dados pouco compressíveis, sem usar arquivos externos.
  sql(origem, `insert into public.itens_salvos(usuario_id, modulo, tipo, titulo, dados)
    select '${a}', 'PrazoZero', 'prazo', 'volume', jsonb_build_object('texto', string_agg(md5(i::text), '' order by i))
    from generate_series(1, 160000) i group by (i-1)/1600;`);
  const resumo = "select md5(string_agg(dados::text, '' order by id)) from itens_salvos where titulo='volume';";
  // Mesma ação e diretório de trabalho do Agendador, com ambiente exclusivamente sintético.
  const saida = execFileSync(process.execPath, ['--import', 'tsx', 'src/backup/cli.ts', 'copiar'], {
    cwd: resolve(__dirname, '../..'), env, stdio: 'pipe', encoding: 'utf8', timeout: 60_000,
  });
  assert.equal(readdirSync(pasta).length, 1);
  const nome = readdirSync(pasta)[0];
  const arquivo = join(pasta, nome);
  // O provedor de identidade e as extensões são pré-requisitos independentes do dump público.
  sql(destino, BASE_SUPABASE +
    'create extension unaccent with schema extensions;' + usuarios);
  const local = { ...env, PGDATABASE: destino };
  const restaurar = () => executar(['restaurar', arquivo], local);
  const bytes = readFileSync(arquivo);
  assert.deepEqual(JSON.parse(saida), { copia: nome, bytes: bytes.length, removidas: 0 });
  assert.ok(bytes.length > 2 * 1024 * 1024);
  writeFileSync(arquivo, bytes.subarray(0, -1));
  assert.throws(restaurar);
  assert.equal(sql(destino, "select count(*) from pg_tables where schemaname='public';"), '0');
  writeFileSync(arquivo, bytes);
  sql(destino, 'create table public.ocupado(id integer);');
  assert.throws(restaurar, /destino ocupado/i);
  sql(destino, 'drop table public.ocupado;');
  const inicio = performance.now();
  restaurar();
  const ms = Math.round(performance.now() - inicio);
  assert.equal(sql(destino, contagens), '2|102|0|0|0|0|1');
  assert.equal(sql(destino, resumo), sql(origem, resumo));
  const inventario = "select tablename, rowsecurity from pg_tables where schemaname='public' order by tablename;";
  assert.equal(sql(destino, inventario), sql(origem, inventario));
  for (const [usuario, titulo] of [[a, 'item A'], [b, 'item B']]) {
    assert.equal(sql(destino, `set role authenticated; set request.jwt.claim.sub = '${usuario}';
      select titulo from public.itens_salvos where titulo <> 'volume';`), titulo);
  }
  assert.throws(restaurar, /destino ocupado/i);
  assert.equal(sql(destino, contagens), '2|102|0|0|0|0|1');
  sql(origem, 'create table public.pendente_de_classificacao(id integer);');
  assert.throws(() => executar(['copiar'], env), /cobertura/i);
  sql(origem, 'drop table public.pendente_de_classificacao; alter table public.cobrancas set schema auth;');
  assert.throws(() => executar(['copiar'], env), /cobertura/i);
  assert.equal(readdirSync(pasta).length, 1);
  assert.deepEqual(readFileSync(arquivo), bytes);
  console.log({ migracoes: migracoes.length, bytes: bytes.length, restauracaoMs: ms, contas: 2 });
} finally {
  try {
    if (id) execFileSync('docker', ['stop', '-t', '3', id], { stdio: 'pipe' });
  } finally {
    rmSync(raiz, { recursive: true, force: true });
  }
}
