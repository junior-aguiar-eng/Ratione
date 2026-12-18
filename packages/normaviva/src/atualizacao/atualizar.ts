/**
 * Atualização do corpus e fila de revisão (F3-06). A partir de `packages/normaviva`:
 *
 *   pnpm atualizar              # relê as 28 normas no Planalto e compara com o corpus; mudança vai para a fila de revisão
 *   pnpm atualizar comparar ID  # confere os arquivos e mostra todas as diferenças, sem alterar a fila
 *   pnpm atualizar aprovar ID VERSAO   # aceita o par conferido e atualiza o manifesto
 *   pnpm atualizar rejeitar ID VERSAO  # descarta a candidata conferida
 *
 * O SHA-256 dos bytes NÃO decide sozinho: em 19/10/2026, 27 das 28 páginas já diferiam em bytes poucas horas depois da coleta, sem
 * nenhuma mudança no texto (parte volátil da página do Planalto). Só entra na fila a mudança de TEXTO DE LEI, medida pelo diff dos
 * dispositivos (`comparar.ts`); mudança só de página é registrada no relatório como `so_pagina` e o corpus não é tocado.
 * Nada muda no corpus sem aprovação: a nova leitura fica em `corpus/pendentes/` e a fila em `corpus/fila-revisao.json`.
 * Código de saída: 0 sem mudança de texto de lei; 2 quando há item novo na fila (para o agendador alertar); 1 em erro de execução.
 * Falha de rede numa norma não derruba as outras e não apaga nada: aparece como `erro` no relatório.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { gunzipSync, gzipSync } from 'node:zlib';
import { join } from 'node:path';
import { baixarNorma, detectarCharset, type EntradaManifesto } from '../coleta/coletar';
import { NORMAS_PLANALTO } from '../coleta/normas';
import { compararHtml, diferencasDoHtml, type ResumoDaMudanca } from './comparar';

const PASTA = join(__dirname, '..', '..', 'corpus');
const MANIFESTO = join(PASTA, 'planalto', 'manifesto.json');
const FILA = join(PASTA, 'fila-revisao.json');
const PENDENTES = join(PASTA, 'pendentes');

export type StatusFila = 'pendente' | 'aprovada' | 'rejeitada';

export interface ItemDaFila {
  normaId: string;
  detectadoEm: string;
  shaAntigo: string;
  shaNovo: string;
  bytesAntigo: number;
  bytesNovo: number;
  /** Nova entrada do manifesto, aplicada só na aprovação. */
  entradaNova: EntradaManifesto;
  resumo: ResumoDaMudanca;
  status: StatusFila;
  revisadoEm: string | null;
  revisadoPor: string | null;
}

export type ResultadoDaNorma =
  | { normaId: string; resultado: 'sem_mudanca' }
  | { normaId: string; resultado: 'so_pagina'; shaNovo: string }
  | { normaId: string; resultado: 'mudou'; item: ItemDaFila }
  | { normaId: string; resultado: 'erro'; mensagem: string };

/** Decide, para uma norma já relida, se mudou e o que mudou. Pura: não grava nada. */
export function avaliarNorma(anterior: EntradaManifesto, htmlAnterior: string, nova: EntradaManifesto, bytesNovos: Buffer, hoje: string): ResultadoDaNorma {
  if (anterior.sha256 === nova.sha256) return { normaId: anterior.id, resultado: 'sem_mudanca' };
  const htmlNovo = detectarCharset(bytesNovos, null).texto;
  const resumo = compararHtml(htmlAnterior, htmlNovo);
  if (resumo.natureza === 'so_pagina') return { normaId: anterior.id, resultado: 'so_pagina', shaNovo: nova.sha256 };
  return {
    normaId: anterior.id,
    resultado: 'mudou',
    item: {
      normaId: anterior.id,
      detectadoEm: hoje,
      shaAntigo: anterior.sha256,
      shaNovo: nova.sha256,
      bytesAntigo: anterior.bytes,
      bytesNovo: nova.bytes,
      entradaNova: nova,
      resumo,
      status: 'pendente',
      revisadoEm: null,
      revisadoPor: null
    }
  };
}

function lerJson<T>(arquivo: string, padrao: T): T {
  return existsSync(arquivo) ? (JSON.parse(readFileSync(arquivo, 'utf-8')) as T) : padrao;
}

function gravarJson(arquivo: string, valor: unknown) {
  writeFileSync(arquivo, JSON.stringify(valor, null, 2) + '\n', 'utf-8');
}

const htmlDoCorpus = (arquivo: string) => detectarCharset(gunzipSync(readFileSync(join(PASTA, 'planalto', arquivo))), null).texto;

async function atualizar(): Promise<number> {
  const hoje = new Date().toISOString().slice(0, 10);
  const manifesto: EntradaManifesto[] = JSON.parse(readFileSync(MANIFESTO, 'utf-8'));
  const fila = lerJson<ItemDaFila[]>(FILA, []);
  mkdirSync(PENDENTES, { recursive: true });
  let novosNaFila = 0;
  let soPagina = 0;
  let erros = 0;
  for (const anterior of manifesto) {
    const norma = NORMAS_PLANALTO.find(n => n.id === anterior.id);
    if (!norma) continue;
    let r: ResultadoDaNorma;
    try {
      const { entrada, bytes } = await baixarNorma(norma);
      r = avaliarNorma(anterior, htmlDoCorpus(anterior.arquivo), entrada, bytes, hoje);
      if (r.resultado === 'so_pagina') soPagina++;
      if (r.resultado === 'mudou') {
        writeFileSync(join(PENDENTES, anterior.arquivo), gzipSync(bytes, { level: 9 }));
        // uma só pendência por norma: a leitura mais recente substitui a anterior ainda não revisada
        const resto = fila.filter(f => !(f.normaId === anterior.id && f.status === 'pendente'));
        fila.length = 0;
        fila.push(...resto, r.item);
        novosNaFila++;
      }
    } catch (e) {
      r = { normaId: anterior.id, resultado: 'erro', mensagem: (e as Error).message };
      erros++;
    }
    const detalhe =
      r.resultado === 'mudou'
        ? `${r.item.resumo.natureza} (novos ${r.item.resumo.novos}, removidos ${r.item.resumo.removidos}, texto ${r.item.resumo.textoAlterado}, anotação ${r.item.resumo.anotacaoAlterada}, revogados ${r.item.resumo.revogados})`
        : r.resultado === 'erro'
          ? r.mensagem
          : '';
    console.log(`${r.resultado.padEnd(11)} ${anterior.id.padEnd(15)} ${detalhe}`);
    await new Promise(res => setTimeout(res, 1000));
  }
  gravarJson(FILA, fila);
  console.log(`\n${novosNaFila} mudança(s) de texto de lei na fila de revisão; ${soPagina} página(s) com bytes diferentes e texto igual (ignoradas); ${erros} erro(s) de leitura.`);
  return novosNaFila > 0 ? 2 : 0;
}

/** Nunca atribui o parecer da fila a uma versão diferente da que foi lida. */
export function conferirVersoes(item: ItemDaFila, anterior: EntradaManifesto, base: Buffer, candidata: Buffer) {
  const hash = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex');
  if (anterior.id !== item.normaId || item.entradaNova.id !== item.normaId ||
      anterior.arquivo !== item.entradaNova.arquivo || anterior.sha256 !== item.shaAntigo ||
      item.entradaNova.sha256 !== item.shaNovo || hash(base) !== item.shaAntigo || hash(candidata) !== item.shaNovo) {
    throw Error(`A versão de ${item.normaId} diverge da fila. Refaça a leitura e confira as diferenças.`);
  }
  return diferencasDoHtml(detectarCharset(base, null).texto, detectarCharset(candidata, null).texto);
}

export function identificarComparacao(item: ItemDaFila): string {
  return createHash('sha256').update(JSON.stringify([item.normaId, item.shaAntigo, item.shaNovo])).digest('hex');
}

export function exigirComparacao(item: ItemDaFila, versao?: string) {
  if (versao !== identificarComparacao(item)) {
    throw Error(`Comparação ausente ou desatualizada. Rode pnpm atualizar comparar ${item.normaId} e use o campo versao.`);
  }
}

async function revisar(id: string, decisao: 'aprovada' | 'rejeitada' | 'comparar', versao?: string): Promise<number> {
  const fila = lerJson<ItemDaFila[]>(FILA, []);
  const item = fila.find(f => f.normaId === id && f.status === 'pendente');
  if (!item) {
    console.error(`Sem pendência na fila para ${id}.`);
    return 1;
  }
  const manifesto: EntradaManifesto[] = JSON.parse(readFileSync(MANIFESTO, 'utf-8'));
  const i = manifesto.findIndex(m => m.id === id);
  if (i < 0) throw Error(`Norma ausente do manifesto: ${id}`);
  const anterior = manifesto[i];
  const pendente = join(PENDENTES, anterior.arquivo);
  const destino = join(PASTA, 'planalto', anterior.arquivo);
  const bytes = gunzipSync(readFileSync(pendente));
  const diferencas = conferirVersoes(item, anterior, gunzipSync(readFileSync(destino)), bytes);
  if (decisao === 'comparar') {
    console.log(JSON.stringify({ normaId: id, versao: identificarComparacao(item), anterior, candidata: item.entradaNova, diferencas }, null, 2));
    return 0;
  }
  exigirComparacao(item, versao);
  if (decisao === 'aprovada') {
    if (id === 'CF-1988') {
      const { exigirConferencia } = await import('../constitucional/verificar');
      await exigirConferencia(detectarCharset(bytes, null).texto);
    }
    renameSync(pendente, destino);
    manifesto[i] = item.entradaNova;
    gravarJson(MANIFESTO, manifesto);
    console.log(`Aprovada: ${id} atualizado no corpus. Rode agora: pnpm conferir && pnpm parsear && pnpm versoes && pnpm relacoes`);
  } else {
    rmSync(pendente, { force: true });
    console.log(`Rejeitada: a leitura anterior de ${id} continua valendo.`);
  }
  item.status = decisao;
  item.revisadoEm = new Date().toISOString().slice(0, 10);
  item.revisadoPor = process.env.REVISOR ?? null;
  gravarJson(FILA, fila);
  return 0;
}

/** Um único escritor por checkout, inclusive durante o download da nova fila. */
export async function comFilaExclusiva(pasta: string, operar: () => number | Promise<number>): Promise<number> {
  const trava = join(pasta, '.fila-revisao.lock');
  try {
    writeFileSync(trava, String(process.pid), { flag: 'wx' });
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== 'EEXIST') throw e;
    throw Error('Fila em uso. Aguarde a operação em andamento. Se houve interrupção, confira o PID em .fila-revisao.lock.');
  }
  try {
    return await operar();
  } finally {
    rmSync(trava);
  }
}

async function main() {
  const [cmd, id, versao] = process.argv.slice(2);
  process.exitCode = await comFilaExclusiva(PASTA, () => {
    if (!cmd) return atualizar();
    if (!id || !['comparar', 'aprovar', 'rejeitar'].includes(cmd)) {
      throw Error('Use pnpm atualizar, pnpm atualizar comparar ID ou pnpm atualizar aprovar/rejeitar ID VERSAO.');
    }
    return revisar(id, cmd === 'comparar' ? cmd : cmd === 'aprovar' ? 'aprovada' : 'rejeitada', versao);
  });
}

if (require.main === module) main().catch(e => {
  console.error(e);
  process.exitCode = 1;
});
