/**
 * Corpus do STJ no repositório (F4-01): lê `corpus/stj/` (bytes originais em gzip + manifesto) e entrega os precedentes tipados, com o
 * adaptador para o `Precedente` do núcleo. Os arquivos só mudam por `pnpm coletar:stj`.
 *
 * Quem perdeu o tipo numa coleta (F4-07) não sai do corpus: `mantidos.json` guarda as linhas originais da última leitura em que o STJ o informou.
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { join } from 'node:path';
import { PrecedenteSchema, type Fonte, type Precedente } from '@ratione/core';
import type { ArquivoStj, ManifestoStj } from './coletar';
import { lerCsv } from './csv';
import { lerPrecedentes, montarPrecedentes, porTipoENumero, temTeseFirmada, type LinhaCsv, type PrecedenteStj } from './precedentes';

const PASTA = join(__dirname, '..', '..', 'corpus', 'stj');

export function manifestoStj(pasta = PASTA): ManifestoStj {
  return JSON.parse(readFileSync(join(pasta, 'manifesto.json'), 'utf-8'));
}

export const sha256De = (bytes: Buffer | string) => createHash('sha256').update(bytes).digest('hex');

function conferido(nome: string, bytes: Buffer, sha256: string): string {
  if (sha256De(bytes) !== sha256) throw new Error(`${nome}: SHA-256 não confere com o manifesto (arquivo alterado à mão?)`);
  return bytes.toString('utf-8');
}

function arquivoDoStj(m: ManifestoStj, nome: ArquivoStj['nome']): ArquivoStj {
  const a = m.arquivos.find(x => x.nome === nome);
  if (!a) throw new Error(`manifesto sem ${nome}`);
  return a;
}

const texto = (pasta: string, a: ArquivoStj) => conferido(a.nome, gunzipSync(readFileSync(join(pasta, a.arquivo))), a.sha256);

/** As linhas de um registro que perdeu o tipo, como o STJ as publicou na última leitura em que o informou. */
export interface VersaoMantida {
  sequencial: string;
  lidoEm: string;
  modificadoEm: string | null;
  /** SHA-256 do `Temas.csv` de onde as linhas saíram. */
  sha256: string;
  temas: LinhaCsv[];
  processos: LinhaCsv[];
}

function versoesMantidas(pasta: string, m: ManifestoStj): VersaoMantida[] {
  const { arquivo, sha256 } = m.versoesMantidas;
  return JSON.parse(conferido(arquivo, readFileSync(join(pasta, arquivo)), sha256));
}

/** A última versão íntegra de cada sequencial: a que já estava mantida segue como está; a dos demais sai dos arquivos do corpus. */
export function versoesParaManter(sequenciais: string[], pasta = PASTA): VersaoMantida[] {
  const m = manifestoStj(pasta);
  const { modificadoEm, sha256 } = arquivoDoStj(m, 'Temas.csv');
  const jaMantidas = new Map(versoesMantidas(pasta, m).map(v => [v.sequencial, v]));
  const temas = lerCsv(texto(pasta, arquivoDoStj(m, 'Temas.csv')));
  const processos = lerCsv(texto(pasta, arquivoDoStj(m, 'Processos.csv')));
  const de = (linhas: LinhaCsv[], sequencial: string) => linhas.filter(l => l.sequencialPrecedente.trim() === sequencial);
  return sequenciais.map(s => jaMantidas.get(s) ?? { sequencial: s, lidoEm: m.lidoEm, modificadoEm, sha256, temas: de(temas, s), processos: de(processos, s) });
}

/** Lê os arquivos do disco, confere o SHA-256 contra o manifesto e devolve os precedentes, com a última versão íntegra de quem perdeu o tipo. */
export function carregarPrecedentesStj(pasta = PASTA): PrecedenteStj[] {
  const m = manifestoStj(pasta);
  const { precedentes } = lerPrecedentes(texto(pasta, arquivoDoStj(m, 'Temas.csv')), texto(pasta, arquivoDoStj(m, 'Processos.csv')));
  const mantidos = versoesMantidas(pasta, m).flatMap(({ temas, processos, lidoEm, modificadoEm }) =>
    montarPrecedentes(temas, processos, m.versoesMantidas.arquivo).precedentes.map(p => ({ ...p, mantidoDe: { lidoEm, modificadoEm } }))
  );
  return [...precedentes, ...mantidos].sort(porTipoENumero);
}

/** Procedência do texto de um precedente: a leitura do manifesto ou, em quem perdeu o tipo, a da versão mantida. */
export function fonteDoPrecedente(p: PrecedenteStj, m: ManifestoStj): Fonte {
  const { lidoEm, modificadoEm } = p.mantidoDe ?? { lidoEm: m.lidoEm, modificadoEm: arquivoDoStj(m, 'Temas.csv').modificadoEm };
  return {
    id: 'stj-dados-abertos-precedentes-qualificados',
    ato: `Dados Abertos do STJ, conjunto "${m.titulo}" (${m.licenca})`,
    url: m.paginaUrl,
    lido: `Temas.csv (modificado em ${modificadoEm ?? 'data não informada'}) e Processos.csv; importação mecânica do arquivo oficial${p.mantidoDe ? '; última versão com o tipo informado pelo STJ' : ''}`,
    lidoEm
  };
}

/** Página oficial do STJ para o Tema Repetitivo (consulta por número). */
export function linkOficialDoTema(numero: number): string {
  return `https://processo.stj.jus.br/repetitivos/temas_repetitivos/pesquisa.jsp?novaConsulta=true&tipo_pesquisa=T&cod_tema_inicial=${numero}&cod_tema_final=${numero}`;
}

/**
 * Tema repetitivo ou IAC com tese firmada, não cancelado, vira `Precedente` do núcleo. Os demais (controvérsia, SIRDR, PUIL, tema afetado ainda sem
 * tese ou cancelado) devolvem `null`: não são precedente qualificado formado, ou não têm tipo correspondente no núcleo.
 */
export function paraPrecedenteDoNucleo(p: PrecedenteStj, m: ManifestoStj = manifestoStj()): Precedente | null {
  if (!temTeseFirmada(p) || p.cancelado || (p.tipo !== 'Tema' && p.tipo !== 'IAC')) return null;
  const rotulo = p.tipo === 'Tema' ? `Tema ${p.numero}` : `IAC ${p.numero}`;
  return PrecedenteSchema.parse({
    id: p.id,
    tribunal: 'STJ',
    tipo: p.tipo === 'Tema' ? 'stj_repetitivo' : 'iac',
    numeroOuTema: rotulo,
    enunciadoTese: p.tese ?? '',
    dispositivosRelacionados: [],
    dataPublicacaoAcordao: p.dataPublicacaoAcordao ?? undefined,
    linkOficial: p.tipo === 'Tema' ? linkOficialDoTema(p.numero) : undefined,
    procedencia: { origem: 'curado', fontes: [fonteDoPrecedente(p, m)] }
  });
}
