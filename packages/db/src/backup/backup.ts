import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';
import { lstatSync, readFileSync, readdirSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';

// O nome, inclusive a data de criação, faz parte dos dados autenticados.
// v1: 12 bytes de IV aleatório (no nome), dump cifrado e tag de 16 bytes.
const formato = /^ratione-v1-(\d{13})-([a-f0-9]{24})\.rtn$/;
const retencao = 7 * 86_400_000;
export const limite = 512 * 1024 * 1024;

function validar(dump: Buffer) {
  if (dump.length > limite || !dump.subarray(0, 5).equals(Buffer.from('PGDMP'))) {
    throw Error('Dump inválido ou acima do limite.');
  }
  return dump;
}

function identificar(arquivo: string) {
  const partes = formato.exec(basename(arquivo));
  if (!partes) throw Error('Nome inválido.');
  return { nome: partes[0], data: Number(partes[1]), iv: Buffer.from(partes[2], 'hex') };
}

export function abrir(arquivo: string, chave: Buffer) {
  const { nome, iv } = identificar(arquivo);
  const info = lstatSync(arquivo);
  if (!info.isFile() || info.size <= 16 || info.size > limite + 16) throw Error('Arquivo inválido.');
  const bytes = readFileSync(arquivo);
  const dec = createDecipheriv('aes-256-gcm', chave, iv, { authTagLength: 16 });
  dec.setAAD(Buffer.from(nome));
  dec.setAuthTag(bytes.subarray(-16));
  const dump = dec.update(bytes.subarray(0, -16));
  dec.final(); // Nenhum byte chega ao pg_restore antes da autenticação do arquivo inteiro.
  return validar(dump);
}

export function copiar(dir: string, chave: Buffer, extrair: () => Buffer, data = Date.now()) {
  const iv = randomBytes(12);
  const nome = `ratione-v1-${data}-${iv.toString('hex')}.rtn`;
  const arquivo = join(dir, nome);
  const cifra = createCipheriv('aes-256-gcm', chave, iv, { authTagLength: 16 });
  cifra.setAAD(Buffer.from(nome));
  const cifrado = cifra.update(validar(extrair()));
  cifra.final();
  const parcial = arquivo + '.parcial';
  writeFileSync(parcial, Buffer.concat([cifrado, cifra.getAuthTag()]), { flag: 'wx', mode: 0o600, flush: true });
  renameSync(parcial, arquivo);
  return arquivo;
}

export function rotacionar(dir: string, chave: Buffer, nova: string) {
  abrir(nova, chave);
  const corte = identificar(nova).data - retencao;
  let removidas = 0;
  let falhas = 0;
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    if (!item.isFile() || !formato.test(item.name) || identificar(item.name).data > corte) continue;
    const caminho = join(dir, item.name);
    try {
      abrir(caminho, chave);
      unlinkSync(caminho);
      removidas++;
    } catch {
      // Uma cópia ilegível fica para inspeção, sem impedir a expiração das outras.
      falhas++;
    }
  }
  if (falhas) throw new FalhaRotacao(falhas);
  return removidas;
}

export class FalhaRotacao extends Error {
  constructor(falhas: number) {
    super(`Cópia nova verificada. Rotação incompleta em ${falhas} arquivo(s) vencido(s).`);
  }
}

export function destinoLocal(env: NodeJS.ProcessEnv) {
  if (env.PGHOST !== '127.0.0.1' || env.PGHOSTADDR || env.PGSERVICE ||
      !/^ratione_restauro_[a-z0-9_]{1,40}$/.test(env.PGDATABASE ?? '')) {
    throw Error('Restauração restrita ao banco local de ensaio.');
  }
}
