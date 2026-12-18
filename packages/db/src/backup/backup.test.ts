import { it } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { abrir, copiar, destinoLocal, rotacionar } from './backup';
import { executar } from './operacao';

function pasta(t: import('node:test').TestContext) {
  const dir = mkdtempSync(join(tmpdir(), 'ratione-f911-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

const chave = randomBytes(32);
const dados = Buffer.from('PGDMP-conteudo-sintetico');
const hoje = Date.UTC(2026, 11, 18);
const dia = 86_400_000;

it('cifra com nonce novo e só libera o dump íntegro, inclusive em caso de truncamento', t => {
  const dir = pasta(t);
  const a = copiar(dir, chave, () => dados, hoje);
  const b = copiar(dir, chave, () => dados, hoje);
  const original = readFileSync(a);
  assert.ok(!original.includes(dados));
  assert.notDeepEqual(original, readFileSync(b));
  assert.deepEqual(abrir(a, chave), dados);
  assert.throws(() => abrir(a, randomBytes(32)));
  for (const pos of [0, 10, original.length - 17, original.length - 1]) {
    const alterado = Buffer.from(original);
    alterado[pos] ^= 1;
    writeFileSync(a, alterado);
    assert.throws(() => abrir(a, chave));
  }
  writeFileSync(a, original.subarray(0, -1));
  assert.throws(() => abrir(a, chave));
});

it('falha de origem, formato inválido e chave curta não publicam nem removem cópias', t => {
  const dir = pasta(t);
  const anterior = copiar(dir, chave, () => dados, hoje - 9 * dia);
  assert.throws(() => copiar(dir, chave, () => { throw Error(); }, hoje));
  assert.throws(() => copiar(dir, chave, () => Buffer.from('erro'), hoje));
  assert.throws(() => copiar(dir, randomBytes(31), () => dados, hoje));
  assert.equal(readdirSync(dir).length, 1);
  assert.deepEqual(abrir(anterior, chave), dados);
});

it('só rotaciona cópias autênticas vencidas depois de publicar a nova', t => {
  const dir = pasta(t);
  copiar(dir, chave, () => dados, hoje - 7 * dia);
  const recente = copiar(dir, chave, () => dados, hoje - 6 * dia);
  const alheio = join(dir, 'outro.rtn');
  writeFileSync(alheio, 'preservar');
  const nova = copiar(dir, chave, () => dados, hoje);
  assert.equal(rotacionar(dir, chave, nova), 1);
  assert.deepEqual(abrir(recente, chave), dados);
  assert.deepEqual(abrir(nova, chave), dados);
  assert.equal(readFileSync(alheio, 'utf8'), 'preservar');
  const antiga = copiar(dir, randomBytes(32), () => dados, hoje - 8 * dia);
  assert.throws(() => rotacionar(dir, chave, nova));
  assert.ok(readFileSync(antiga).length);
});

it('recusa destino remoto, nome de banco de produção ou parâmetros de conexão', () => {
  const local = { PGHOST: '127.0.0.1', PGDATABASE: 'ratione_restauro_teste' };
  assert.doesNotThrow(() => destinoLocal(local));
  for (const mudanca of [{ PGHOST: 'externo' }, { PGDATABASE: 'postgres' },
    { PGDATABASE: 'ratione_restauro_x host=externo' }, { PGHOSTADDR: '192.0.2.1' }, { PGSERVICE: 'externo' }]) {
    assert.throws(() => destinoLocal({ ...local, ...mudanca }));
  }
});

it('uma cópia ilegível não interrompe a remoção das demais vencidas e a falha continua visível', t => {
  const dir = pasta(t);
  const vencidas = [10, 9, 8].map(d => copiar(dir, chave, () => dados, hoje - d * dia));
  const nova = copiar(dir, chave, () => dados, hoje);
  const primeira = join(dir, readdirSync(dir).find(n => vencidas.includes(join(dir, n)))!);
  writeFileSync(primeira, 'danificada');
  assert.throws(() => rotacionar(dir, chave, nova), /rotação/i);
  assert.equal(readdirSync(dir).length, 2);
  assert.equal(readFileSync(primeira, 'utf8'), 'danificada');
  assert.deepEqual(abrir(nova, chave), dados);
});

it('mudar a data no nome não antecipa a rotação e cópia nova inválida não apaga nada', t => {
  const dir = pasta(t);
  const antiga = copiar(dir, chave, () => dados, hoje - 9 * dia);
  const nova = copiar(dir, chave, () => dados, hoje);
  const falsa = nova.replace(String(hoje), String(hoje + dia));
  renameSync(nova, falsa);
  assert.throws(() => rotacionar(dir, chave, falsa));
  assert.deepEqual(abrir(antiga, chave), dados);
});

it('recusa chave na pasta sincronizável e bloqueia origem remota por padrão', t => {
  const dir = pasta(t);
  const segredo = join(dir, 'teste.rtn-chave');
  writeFileSync(segredo, chave);
  const env = {
    PGHOST: 'origem.invalid', PGPORT: '5432', PGDATABASE: 'postgres', PGUSER: 'teste',
    RATIONE_BACKUP_CHAVE: segredo, RATIONE_BACKUP_PASTA: dir,
  };
  assert.throws(() => executar(['copiar'], env), /pasta e chave/);
  env.RATIONE_BACKUP_PASTA = pasta(t);
  assert.throws(() => executar(['copiar'], env), /remota desativada/);
  assert.throws(() => executar(['copiar'], { ...env, RATIONE_BACKUP_REMOTO: 'autorizado' }), /remota desativada/);
  assert.deepEqual(readdirSync(env.RATIONE_BACKUP_PASTA), []);
});
