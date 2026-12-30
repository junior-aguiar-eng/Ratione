/**
 * Precedentes qualificados do STJ (F4-01), lidos dos Dados Abertos do STJ (conjunto "Precedentes qualificados", licença CC BY).
 * Dois arquivos que se ligam por `sequencialPrecedente`: Temas (um por precedente) e Processos (os recursos de cada precedente).
 *
 * Achados da leitura real (22/10/2026), que o dicionário de dados do STJ não diz:
 * - os arquivos usam vírgula, não ponto e vírgula como o dicionário;
 * - `tipoPrecedente` vale `Tema` (não "Tema Repetitivo"), `Controvérsia`, `IAC`, `SIRDR` ou `PUIL`;
 * - o mesmo precedente repete em várias linhas quando o STJ o liga a mais de um Tema de Repercussão Geral do STF; as linhas só diferem aí;
 * - no arquivo de Processos `tipoPrecedente` pode vir vazio e `Embargos de Divergência` tem espaços no nome.
 * Desde 15/10/2026 os registros novos de Temas também vêm sem `tipoPrecedente` (F4-07). Vão para quarentena: não são descartados, não ganham tipo
 * presumido e não contam como exclusão. Quem já estava no corpus fica na última versão íntegra.
 * Coluna esperada que faltar derruba a leitura: layout mudado não pode virar dado em branco.
 */
import { z } from 'zod';
import { DataIsoSchema } from '@ratione/core';
import { lerCsv } from './csv';

export const TIPOS_STJ = ['Tema', 'Controvérsia', 'IAC', 'SIRDR', 'PUIL'] as const;
export type TipoStj = (typeof TIPOS_STJ)[number];

const ROTULO_ID: Record<TipoStj, string> = { Tema: 'TEMA', Controvérsia: 'CONTROVERSIA', IAC: 'IAC', SIRDR: 'SIRDR', PUIL: 'PUIL' };

const dataOuNula = (s: string) => (s.trim() === '' ? null : DataIsoSchema.parse(s.trim()));
const textoOuNulo = (s: string) => (s.trim() === '' ? null : s.trim());

export interface RepercussaoGeralLigada {
  /** Tema de Repercussão Geral do STF que o STJ liga a este precedente. */
  numero: string;
  descricao: string | null;
}

export interface ProcessoDoPrecedente {
  processo: string;
  numeroRegistro: string;
  relator: string | null;
  leadingCase: boolean;
  dataAfetacao: string | null;
  dataJulgamento: string | null;
  dataPublicacaoAcordao: string | null;
  processoStf: string | null;
  tribunalOrigem: string | null;
  siglaTribunalOrigem: string | null;
  ufOrigem: string | null;
  desafetado: boolean;
}

export interface PrecedenteStj {
  /** `STJ-TEMA-1076`, `STJ-IAC-5`, `STJ-SIRDR-3`, `STJ-PUIL-12`, `STJ-CONTROVERSIA-75`. */
  id: string;
  sequencial: string;
  tipo: TipoStj;
  numero: number;
  dataPrimeiraAfetacao: string | null;
  dataJulgamento: string | null;
  dataPublicacaoAcordao: string | null;
  /** Como o STJ informa ("Trânsito em Julgado", "Afetado", "Cancelada"…); não é normalizada para não inventar efeito jurídico. */
  situacao: string;
  cancelado: boolean;
  questao: string | null;
  tese: string | null;
  informacoesComplementares: string | null;
  delimitacao: string | null;
  entendimentoAnterior: string | null;
  anotacoes: string | null;
  referenciaLegislativa: string | null;
  referenciaSumular: string | null;
  sumulaOriginada: string | null;
  orgaoJulgador: string | null;
  assuntos: string | null;
  repercussaoGeral: RepercussaoGeralLigada[];
  processos: ProcessoDoPrecedente[];
  /** Só em quem perdeu o tipo e ficou na última versão íntegra (F4-07): a leitura de onde essa versão vem. */
  mantidoDe?: { lidoEm: string; modificadoEm: string | null };
}

export type LinhaCsv = Record<string, string>;

/** Registro publicado sem `tipoPrecedente`, à espera de o STJ dizer o que é. */
export interface RegistroSemTipo {
  sequencial: string;
  /** `numeroPrecedente` como publicado. Sem o tipo não identifica o precedente: Tema 5, IAC 5 e Controvérsia 5 são registros diferentes. */
  numero: string;
  /** Linhas do arquivo com este sequencial. */
  linhas: number;
}

export interface LeituraStj {
  precedentes: PrecedenteStj[];
  quarentena: RegistroSemTipo[];
}

/**
 * A quarentena vista do corpus: o que é novo espera fora dele; o que já estava segue na versão lida em `versaoDe`. `noGrafo` diz se essa versão está
 * no site: sem tese firmada, o conhecido também não aparece.
 */
export interface QuarentenaStj {
  linhas: number;
  novos: RegistroSemTipo[];
  mantidos: Array<RegistroSemTipo & { id: string; versaoDe: string; noGrafo: boolean }>;
}

/**
 * Quanto pode esperar identificação antes de o arquivo ser dado por quebrado: 10% dos sequenciais lidos e, entre os que o corpus já conhece, 1%.
 * Em 29/12/2026 eram 1,8% e 0,2%. No ritmo de outubro a dezembro (4 a 7 registros por semana), o primeiro teto chega em seis a onze meses. A
 * justificativa está em `docs/produto/VERIFICACAO_FONTES.md` §33.
 */
export const LIMITE_SEM_TIPO = { doArquivo: 0.1, doCorpus: 0.01 };

const COLUNAS_TEMAS = [
  'sequencialPrecedente', 'tipoPrecedente', 'numeroPrecedente', 'dataPrimeiraAfetacao', 'dataJulgamento', 'dataPublicacaoAcordao', 'situacao',
  'informacoesComplementares', 'questaoSubmetidaAJulgamento', 'teseFirmada', 'anotacoesNUGEPNAC', 'delimitacaoJulgado', 'entendimentoAnterior',
  'referenciaLegislativa', 'referenciaSumular', 'sumulaOriginada', 'orgaoJulgador', 'Assuntos', 'numeroRepercussaoGeralSTF', 'descricaoRepercussaoGeral'
];
const COLUNAS_PROCESSOS = [
  'sequencialPrecedente', 'Processo', 'numeroRegistro', 'ministroRelator', 'leadingCase', 'dataAfetacao', 'dataJulgamento', 'dataPbulicacaoAcordao',
  'processoSTF', 'tribunalOrigem', 'siglaTribunalOrigem', 'origemUF', 'Desafetação'
];

function exigirColunas(linhas: LinhaCsv[], colunas: string[], arquivo: string) {
  if (linhas.length === 0) throw new Error(`${arquivo}: arquivo sem linhas`);
  const faltam = colunas.filter(c => !(c in linhas[0]));
  if (faltam.length > 0) throw new Error(`${arquivo}: faltam colunas ${faltam.join(', ')} (o STJ mudou o layout?)`);
}

const simNao = (s: string) => /^(s|sim|true|1)$/i.test(s.trim());

const TipoSchema = z.enum(TIPOS_STJ);

function processosPorSequencial(linhas: LinhaCsv[]): Map<string, ProcessoDoPrecedente[]> {
  const porSeq = new Map<string, ProcessoDoPrecedente[]>();
  for (const l of linhas) {
    const lista = porSeq.get(l.sequencialPrecedente) ?? [];
    lista.push({
      processo: l.Processo.trim(),
      numeroRegistro: l.numeroRegistro.trim(),
      relator: textoOuNulo(l.ministroRelator),
      leadingCase: simNao(l.leadingCase),
      dataAfetacao: dataOuNula(l.dataAfetacao),
      dataJulgamento: dataOuNula(l.dataJulgamento),
      dataPublicacaoAcordao: dataOuNula(l.dataPbulicacaoAcordao),
      processoStf: textoOuNulo(l.processoSTF),
      tribunalOrigem: textoOuNulo(l.tribunalOrigem),
      siglaTribunalOrigem: textoOuNulo(l.siglaTribunalOrigem),
      ufOrigem: textoOuNulo(l.origemUF),
      desafetado: simNao(l['Desafetação'])
    });
    porSeq.set(l.sequencialPrecedente, lista);
  }
  return porSeq;
}

/** Reconhece situação de cancelamento do STJ, inclusive qualificadores ("Cancelado", "Cancelada", "Cancelado (Parcial)"). */
export function ehSituacaoCancelada(situacao: string): boolean {
  return /^cancelad[oa](?:\s|$|[-–—(/])/i.test(situacao.trim());
}

/** Até 30 itens por extenso; o resto, contado. */
export const emAmostra = (itens: string[], maximo = 30) => `${itens.slice(0, maximo).join(', ')}${itens.length > maximo ? ` e mais ${itens.length - maximo}` : ''}`;

export const porTipoENumero = (a: PrecedenteStj, b: PrecedenteStj) => a.tipo.localeCompare(b.tipo) || a.numero - b.numero;

function exigirIdsUnicos(precedentes: PrecedenteStj[]) {
  const ids = new Set<string>();
  for (const p of precedentes) {
    if (ids.has(p.id)) throw new Error(`Temas.csv: ${p.id} repetido com sequenciais diferentes`);
    ids.add(p.id);
  }
}

/** Lê os dois arquivos do STJ. Tipo vazio vai para a quarentena; tipo não vazio que não se conhece recusa a leitura inteira. */
export function lerPrecedentes(temasCsv: string, processosCsv: string, origem = 'Temas.csv'): LeituraStj {
  const temas = lerCsv(temasCsv);
  const processos = lerCsv(processosCsv);
  exigirColunas(temas, COLUNAS_TEMAS, 'Temas.csv');
  exigirColunas(processos, COLUNAS_PROCESSOS, 'Processos.csv');
  return montarPrecedentes(temas, processos, origem);
}

/** Junta as linhas repetidas de cada precedente, somando os Temas de Repercussão Geral ligados, e anexa os processos. */
export function montarPrecedentes(linhas: LinhaCsv[], linhasDeProcessos: LinhaCsv[], origem: string): LeituraStj {
  const processos = processosPorSequencial(linhasDeProcessos);
  const porSeq = new Map<string, PrecedenteStj>();
  const quarentena = new Map<string, RegistroSemTipo>();
  const semTipo = new Set<string>();
  const desconhecidos = new Map<string, string[]>();
  for (const l of linhas) {
    const tipo = l.tipoPrecedente.trim();
    const sequencial = l.sequencialPrecedente.trim();
    if (!sequencial) throw Error(`Temas.csv: sequencial ausente em ${tipo || 'registro sem tipo'} ${l.numeroPrecedente}. Origem: ${origem}`);
    if (!tipo) semTipo.add(sequencial);
    else if (!TipoSchema.safeParse(tipo).success) {
      const seqs = desconhecidos.get(tipo) ?? [];
      seqs.push(sequencial);
      desconhecidos.set(tipo, seqs);
    }
  }
  if (desconhecidos.size) {
    const grupos = [...desconhecidos].map(([valor, seqs]) => `${valor}: ${seqs.length} linha(s), sequenciais ${emAmostra([...new Set(seqs)])}`);
    throw Error(`Temas.csv: tipoPrecedente desconhecido em ${[...desconhecidos.values()].flat().length} linhas. ${grupos.join(' | ')}. Origem: ${origem}`);
  }
  for (const l of linhas) {
    const sequencial = l.sequencialPrecedente.trim();
    // Basta uma linha sem tipo para o sequencial inteiro esperar: montado só com as outras, ele perderia parte do que o STJ publicou
    if (semTipo.has(sequencial)) {
      const registro = quarentena.get(sequencial) ?? { sequencial, numero: l.numeroPrecedente.trim(), linhas: 0 };
      if (registro.numero !== l.numeroPrecedente.trim()) throw new Error(`Temas.csv: sequencial ${sequencial} aparece com dois precedentes diferentes`);
      registro.linhas++;
      quarentena.set(sequencial, registro);
      continue;
    }
    const tipo = TipoSchema.parse(l.tipoPrecedente.trim());
    const numero = Number(l.numeroPrecedente.trim());
    if (!Number.isInteger(numero) || numero <= 0) throw new Error(`Temas.csv: número inválido "${l.numeroPrecedente}" (sequencial ${l.sequencialPrecedente})`);
    const rg: RepercussaoGeralLigada | null = l.numeroRepercussaoGeralSTF.trim() ? { numero: l.numeroRepercussaoGeralSTF.trim(), descricao: textoOuNulo(l.descricaoRepercussaoGeral) } : null;
    const situacao = l.situacao.trim();
    const tese = textoOuNulo(l.teseFirmada);
    const existente = porSeq.get(sequencial);
    if (existente) {
      if (existente.tipo !== tipo || existente.numero !== numero) throw new Error(`Temas.csv: sequencial ${l.sequencialPrecedente} aparece com dois precedentes diferentes`);
      if (existente.situacao !== situacao || existente.tese !== tese) {
        throw Error(`Temas.csv: sequencial ${sequencial} com tese ou situação divergente. Origem: ${origem}`);
      }
      if (rg && !existente.repercussaoGeral.some(x => x.numero === rg.numero)) existente.repercussaoGeral.push(rg);
      continue;
    }
    porSeq.set(sequencial, {
      id: `STJ-${ROTULO_ID[tipo]}-${numero}`,
      sequencial,
      tipo,
      numero,
      dataPrimeiraAfetacao: dataOuNula(l.dataPrimeiraAfetacao),
      dataJulgamento: dataOuNula(l.dataJulgamento),
      dataPublicacaoAcordao: dataOuNula(l.dataPublicacaoAcordao),
      situacao,
      cancelado: ehSituacaoCancelada(situacao),
      questao: textoOuNulo(l.questaoSubmetidaAJulgamento),
      tese,
      informacoesComplementares: textoOuNulo(l.informacoesComplementares),
      delimitacao: textoOuNulo(l.delimitacaoJulgado),
      entendimentoAnterior: textoOuNulo(l.entendimentoAnterior),
      anotacoes: textoOuNulo(l.anotacoesNUGEPNAC),
      referenciaLegislativa: textoOuNulo(l.referenciaLegislativa),
      referenciaSumular: textoOuNulo(l.referenciaSumular),
      sumulaOriginada: textoOuNulo(l.sumulaOriginada),
      orgaoJulgador: textoOuNulo(l.orgaoJulgador),
      assuntos: textoOuNulo(l.Assuntos),
      repercussaoGeral: rg ? [rg] : [],
      processos: processos.get(sequencial) ?? []
    });
  }
  const precedentes = [...porSeq.values()].sort(porTipoENumero);
  exigirIdsUnicos(precedentes);
  return { precedentes, quarentena: [...quarentena.values()] };
}

/**
 * A "tese" que o STJ publica nem sempre é uma tese: nos temas com mérito julgado e acórdão ainda não publicado o campo traz o aviso
 * "*Aguardando a publicação do acórdão do julgamento de mérito." (5 casos em 22/10/2026). Tese firmada é a que tem texto e não é esse aviso.
 */
export function temTeseFirmada(p: Pick<PrecedenteStj, 'tese'>): boolean {
  return !!p.tese && !/^\*?\s*aguardando\s+a\s+publica/i.test(p.tese);
}

/** O que vira nó do grafo e `Precedente` do núcleo: tema repetitivo ou IAC com tese firmada, não cancelado. */
export const entraNoGrafo = (p: PrecedenteStj) => temTeseFirmada(p) && !p.cancelado && (p.tipo === 'Tema' || p.tipo === 'IAC');

/** O desaparecimento de uma linha não documenta cancelamento ou retirada de tese. */
export function exigirCobertura(antes: PrecedenteStj[], depois: PrecedenteStj[]) {
  const ids = new Set(depois.map(p => p.id));
  const ausentes = antes.filter(p => !ids.has(p.id));
  if (ausentes.length) {
    throw Error(`Temas.csv: ${ausentes.length} precedente(s) ausente(s). Conferir na fonte: ${emAmostra(ausentes.map(p => `${p.id} (sequencial ${p.sequencial})`))}`);
  }
}

/** Quem esperava identificação e não consta mais do arquivo, com tipo ou sem ele. Ninguém sai da quarentena em silêncio. */
export function sumiramDaQuarentena(antes: RegistroSemTipo[], leitura: LeituraStj): RegistroSemTipo[] {
  const lidos = new Set([...leitura.precedentes, ...leitura.quarentena].map(r => r.sequencial));
  return antes.filter(q => !lidos.has(q.sequencial));
}

/**
 * Junta a leitura nova ao corpus de `lidoAntesEm` (F4-07): quem perdeu o tipo segue na versão que o corpus tem, e o registro novo sem tipo fica fora.
 * Recusa a quarentena acima de `LIMITE_SEM_TIPO` e, por `exigirCobertura`, o precedente que não veio nem com tipo nem sem ele.
 */
export function conciliarLeitura(antes: PrecedenteStj[], leitura: LeituraStj, lidoAntesEm: string, origem = 'Temas.csv'): { precedentes: PrecedenteStj[]; quarentena: QuarentenaStj } {
  const conhecidos = new Map(antes.map(p => [p.sequencial, p]));
  const quarentena: QuarentenaStj = { linhas: 0, novos: [], mantidos: [] };
  const versoesMantidas: PrecedenteStj[] = [];
  for (const registro of leitura.quarentena) {
    const conhecido = conhecidos.get(registro.sequencial);
    quarentena.linhas += registro.linhas;
    // Com outro número já não é o mesmo registro: o do corpus fica ausente, e isso é erro
    if (conhecido && conhecido.numero === Number(registro.numero)) {
      versoesMantidas.push(conhecido);
      quarentena.mantidos.push({ ...registro, id: conhecido.id, versaoDe: conhecido.mantidoDe?.lidoEm ?? lidoAntesEm, noGrafo: entraNoGrafo(conhecido) });
    } else quarentena.novos.push(registro);
  }
  const lidos = leitura.precedentes.length + leitura.quarentena.length;
  const tetoDoArquivo = Math.floor(lidos * LIMITE_SEM_TIPO.doArquivo);
  const tetoDoCorpus = Math.floor(antes.length * LIMITE_SEM_TIPO.doCorpus);
  if (leitura.quarentena.length > tetoDoArquivo || quarentena.mantidos.length > tetoDoCorpus) {
    throw Error(
      `Temas.csv: quarentena acima do limite. ${leitura.quarentena.length} de ${lidos} sequenciais sem tipoPrecedente (até ${tetoDoArquivo}), ${quarentena.mantidos.length} deles já no corpus (até ${tetoDoCorpus}). Sequenciais: ${emAmostra(leitura.quarentena.map(q => q.sequencial))}. Origem: ${origem}`
    );
  }
  const precedentes = [...leitura.precedentes, ...versoesMantidas].sort(porTipoENumero);
  exigirIdsUnicos(precedentes);
  exigirCobertura(antes, precedentes);
  return { precedentes, quarentena };
}
