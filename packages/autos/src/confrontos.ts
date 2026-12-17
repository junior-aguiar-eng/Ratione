import { DataIsoSchema } from '@ratione/core';
import { z } from 'zod';
import type { CasoAutosV1 } from './caso';

const texto = z.string().trim().min(1);
const tese = z.strictObject({
  id: texto, parteId: texto, tese: texto, argumentoContrario: texto, distincao: texto,
  provas: z.array(z.strictObject({ excertoId: texto, fragilidade: texto })).min(1),
  autoridade: z.strictObject({ citacao: texto, trecho: texto, fragilidade: texto.optional() })
});
export const ConfrontosSchema = z.array(z.strictObject({
  questaoId: texto, teses: z.tuple([tese, tese])
})).min(1);
export type Tese = z.infer<typeof tese>;

/** O modelo só propõe vínculos. As decisões do revisor e a fonte consultada têm entradas separadas. */
export function conferirConfrontos(caso: CasoAutosV1, entrada: unknown) {
  const pares = ConfrontosSchema.parse(entrada);
  const ids = new Set<string>();
  const excertos = new Set(caso.excertos.map(e => e.id));
  for (const par of pares) {
    if (!caso.questoes.some(q => q.id === par.questaoId)) throw new Error('Questão ausente no caso.');
    if (par.teses[0].parteId === par.teses[1].parteId) throw new Error('O confronto exige partes distintas.');
    for (const t of par.teses) {
      if (ids.has(t.id)) throw new Error('Tese repetida no lote.');
      ids.add(t.id);
      if (!caso.participantes.some(p => p.id === t.parteId)) throw new Error('Parte ausente na tese ' + t.id);
      const refs = t.provas.map(p => p.excertoId);
      if (new Set(refs).size !== refs.length || refs.some(id => !excertos.has(id))) {
        throw new Error('Prova repetida ou ausente na tese ' + t.id);
      }
    }
  }
  return pares;
}

export interface FonteDeAutoridade {
  id: string;
  versao: number;
  texto: string;
  situacao: 'vigente' | 'superada' | 'cancelada';
  revisada: boolean;
  completa: boolean;
  inicio: string;
  fim?: string;
}
export interface Apreciacao {
  decisao: 'sim' | 'nao' | 'pendente';
  fundamento: string;
}
export interface ParecerDaTese {
  pertinencia: Apreciacao;
  temporal: Apreciacao;
}

const literal = (s: string) => s.normalize('NFC').trim().replace(/\s+/g, ' ');

function origemDaFonte(f?: FonteDeAutoridade) {
  if (!f) return 'pendente';
  if (f.situacao !== 'vigente') return f.situacao;
  if (!f.completa || !f.id.trim() || !f.texto.trim() || !Number.isSafeInteger(f.versao) || f.versao < 1 ||
      !DataIsoSchema.safeParse(f.inicio).success ||
      (f.fim !== undefined && (!DataIsoSchema.safeParse(f.fim).success || f.inicio > f.fim))) return 'incompleta';
  return f.revisada ? 'conferida' : 'sem_revisao';
}

function apreciar(a?: Apreciacao) {
  return a?.fundamento.trim() ? a.decisao : 'pendente';
}

/** A comparação usa a passagem completa do banco fictício. Uma ocorrência parcial não basta. */
export function verificarSuporte(trecho: string, data: string, fonte?: FonteDeAutoridade, parecer?: ParecerDaTese) {
  const origem = origemDaFonte(fonte);
  const correspondencia = !fonte?.texto.trim() || !trecho.trim() ? 'pendente'
    : literal(fonte.texto) === literal(trecho) ? 'confere' : 'diverge';
  const pertinencia = apreciar(parecer?.pertinencia);
  const temporal = !DataIsoSchema.safeParse(data).success || !fonte || origem === 'incompleta' ? 'pendente'
    : data < fonte.inicio || (fonte.fim !== undefined && data > fonte.fim) ? 'fora_do_intervalo'
    : apreciar(parecer?.temporal);
  const suporteSimulado = origem === 'conferida' && correspondencia === 'confere' &&
    pertinencia === 'sim' && temporal === 'sim';
  return { origem, correspondencia, pertinencia, temporal, suporteSimulado } as const;
}
