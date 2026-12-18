import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, realpathSync, statSync } from 'node:fs';
import { basename, dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { abrir, copiar, destinoLocal, limite, rotacionar } from './backup';

const excluir = ['documentos', 'analises_salvas', 'autos_versoes', 'autos_referencias'];
// Uma migração que mude este conjunto exige classificar a retenção antes de voltar a copiar.
const persistentes = [
  'aceites_termos', 'admin_acesso_eventos', 'analises', 'assinaturas', 'autos_sequencias',
  'casos', 'cobrancas', 'dispositivos', 'ia_fundos', 'ia_respostas', 'ia_uso', 'itens_salvos',
  'lembretes_prazo', 'mp_eventos', 'normas', 'perfis', 'plano_cotas', 'planos', 'relacoes',
  'tesemap_arestas', 'tesemap_nos', 'versoes_dispositivo',
];

function dentro(pasta: string, caminho: string) {
  const r = relative(pasta, caminho);
  return !isAbsolute(r) && r !== '..' && !r.startsWith('..' + sep);
}

function externo(caminho?: string) {
  if (!caminho || !isAbsolute(caminho)) throw Error('Caminho absoluto obrigatório.');
  const real = realpathSync(caminho);
  if (dentro(realpathSync(resolve(__dirname, '../../../..')), real)) throw Error('Use pasta fora do projeto.');
  return real;
}

function extrair(env: NodeJS.ProcessEnv) {
  if (env.PGHOST !== '127.0.0.1' &&
      (env.RATIONE_BACKUP_REMOTO !== 'autorizado' || env.PGSSLMODE !== 'verify-full')) {
    throw Error('Origem remota desativada.');
  }
  const dump = execFileSync('pg_dump', [
    '--no-password', '--format=custom', '--schema=public', '--strict-names',
    '--lock-wait-timeout=30s', ...excluir.map(t => '--exclude-table-data-and-children=public.' + t),
  ], { env, stdio: 'pipe', maxBuffer: limite, timeout: 30 * 60_000 });
  conferirDump(dump, env);
  return dump;
}

function conferirDump(dump: Buffer, env: NodeJS.ProcessEnv) {
  // --list encerra a leitura após o índice. O envio do restante pode receber EOF ou EPIPE.
  const lista = spawnSync('pg_restore', ['--list'], { input: dump, env, encoding: 'utf8', timeout: 60_000 });
  const codigo = (lista.error as NodeJS.ErrnoException | undefined)?.code;
  if (lista.status !== 0 || (lista.error && codigo !== 'EOF' && codigo !== 'EPIPE')) {
    throw Error('Não foi possível ler o índice da cópia.');
  }
  const dados = Array.from(lista.stdout.matchAll(/^\d+; \d+ \d+ TABLE DATA public (\S+) /gm), m => m[1]);
  const tabelas = Array.from(lista.stdout.matchAll(/^\d+; \d+ \d+ TABLE public (\S+) /gm), m => m[1]);
  const esperadas = [...persistentes, ...excluir];
  if (dados.length !== persistentes.length || !persistentes.every(t => dados.includes(t)) ||
      tabelas.length !== esperadas.length || !esperadas.every(t => tabelas.includes(t))) {
    throw Error('Cobertura inesperada.');
  }
  // Lê também o corpo inteiro antes de publicar. A saída SQL é descartada sem gravar em disco.
  execFileSync('pg_restore', ['--file=-', '--exit-on-error'], {
    input: dump, env, stdio: ['pipe', 'ignore', 'pipe'], timeout: 30 * 60_000,
  });
}

function exigirDestinoVazio(env: NodeJS.ProcessEnv) {
  const consulta = `select exists (
    select 1 from pg_catalog.pg_class where relnamespace = 'public'::regnamespace
    union all select 1 from pg_catalog.pg_proc where pronamespace = 'public'::regnamespace
    union all select 1 from pg_catalog.pg_type where typnamespace = 'public'::regnamespace
  );`;
  const ocupado = execFileSync('psql', ['-X', '-w', '-qAt', '-v', 'ON_ERROR_STOP=1', '-c', consulta],
    { env, stdio: 'pipe', encoding: 'utf8', timeout: 30_000 });
  if (ocupado.trim() !== 'f') throw Error('Destino ocupado. Use um esquema público vazio.');
}

export function executar(args: string[], env: NodeJS.ProcessEnv) {
  const [acao, arquivo] = args;
  if (!env.PGHOST || !env.PGUSER || !env.PGDATABASE || !/^\d{1,5}$/.test(env.PGPORT ?? '') ||
      env.PGSERVICE || env.PGHOSTADDR || /[=:/]/.test(env.PGDATABASE)) throw Error('Conexão inválida.');
  const segredo = externo(env.RATIONE_BACKUP_CHAVE);
  const dir = acao === 'copiar' ? externo(env.RATIONE_BACKUP_PASTA) : dirname(externo(arquivo));
  if (dentro(dir, segredo) || statSync(segredo).size !== 32 || !statSync(dir).isDirectory()) {
    throw Error('Verifique pasta e chave.');
  }
  const chave = readFileSync(segredo);
  try {
    if (acao === 'copiar' && args.length === 1) {
      const nova = copiar(dir, chave, () => extrair(env));
      const removidas = rotacionar(dir, chave, nova);
      return { copia: basename(nova), bytes: statSync(nova).size, removidas };
    }
    if (acao === 'restaurar' && args.length === 2) {
      destinoLocal(env);
      const input = abrir(arquivo, chave);
      exigirDestinoVazio(env);
      execFileSync('pg_restore', ['--no-password', '--no-owner', '--schema=public', '--single-transaction',
        '--exit-on-error', '--dbname', env.PGDATABASE], { env, stdio: 'pipe', input, timeout: 30 * 60_000 });
      return { restaurado: true };
    }
    throw Error('Comando inválido.');
  } finally {
    chave.fill(0);
  }
}
