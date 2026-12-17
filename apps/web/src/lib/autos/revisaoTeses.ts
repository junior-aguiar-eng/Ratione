import { verificarSuporte, type ParecerDaTese } from '@ratione/autos';
import type { TeseLida } from './autoridades';

export interface Rascunho extends ParecerDaTese {
  registro?: string;
}
export type Rascunhos = Record<string, Rascunho | undefined>;

export function novoRascunho(): Rascunho {
  return {
    pertinencia: { decisao: 'pendente', fundamento: '' },
    temporal: { decisao: 'pendente', fundamento: '' }
  };
}

// Só em memória. Uma edição, troca de versão ou nova data exige outra confirmação.
function chave(t: TeseLida, data: string, r: Rascunho) {
  return JSON.stringify([t.id, t.tese, t.autoridade, t.consulta, data, r.pertinencia, r.temporal]);
}

export function podeRegistrar(t: TeseLida, r: Rascunho) {
  return t.consulta.estado === 'encontrada' && !!t.consulta.fonte &&
    [r.pertinencia, r.temporal].every(a => a.decisao !== 'pendente' && !!a.fundamento.trim());
}

export function registrarApreciacao(t: TeseLida, data: string, r: Rascunho): Rascunho {
  if (!podeRegistrar(t, r)) throw new Error('Faltam a fonte ou as duas apreciações fundamentadas.');
  return { ...r, registro: chave(t, data, r) };
}

export function avaliarTese(t: TeseLida, data: string, r?: Rascunho) {
  const registrada = !!r && podeRegistrar(t, r) && r.registro === chave(t, data, r);
  const fonte = t.consulta.estado === 'encontrada' ? t.consulta.fonte : undefined;
  return { ...verificarSuporte(t.autoridade.trecho, data, fonte, registrada ? r : undefined), registrada };
}
