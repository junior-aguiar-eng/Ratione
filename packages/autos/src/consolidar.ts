import { DataIsoSchema, ValidacaoHumanaSchema, type ValidacaoHumana } from '@ratione/core';
import { z } from 'zod';
import type { CasoAutosV1 } from './caso';

const texto = z.string().trim().min(1);
const positivo = z.int().positive();
const fonte = z.strictObject({ pagina: positivo, paragrafo: positivo, trecho: texto });
const datas = z.strictObject({
  assinatura: DataIsoSchema.optional(), julgamento: DataIsoSchema.optional(), publicacao: DataIsoSchema.optional()
}).refine(d => d.assinatura || d.julgamento || d.publicacao, 'Falta a data do ato');
const base = {
  casoId: texto, id: texto, documentoId: texto, versao: positivo, feitoId: texto, autorId: texto,
  inicio: positivo, fim: positivo, datas, origem: z.literal('sugerido_ia')
};
const comando = z.strictObject({
  pedidoId: texto, questao: fonte, dispositivo: fonte,
  resultado: z.enum(['acolhida', 'rejeitada', 'parcialmente_acolhida', 'nao_conhecida', 'prejudicada']),
  fundamentos: z.array(fonte)
});

/** Projeção para conferência. A sugestão não entra no caso como fato ou decisão validada. */
export const PecaNormalizadaSchema = z.discriminatedUnion('tipo', [
  z.strictObject({
    ...base, tipo: z.literal('decisao'), comandos: z.array(comando).min(1),
    intervaloDispositivo: z.strictObject({ inicio: positivo, fim: positivo })
  }),
  z.strictObject({
    ...base, tipo: z.literal('manifestacao'), autoria: fonte,
    pedidos: z.array(z.strictObject({ pedidoId: texto, fonte })),
    alegacoes: z.array(fonte), provasIndicadas: z.array(fonte)
  })
]);
export type PecaNormalizada = z.infer<typeof PecaNormalizadaSchema>;
export type FontePeca = z.infer<typeof fonte>;
type Referencia = Pick<PecaNormalizada, 'id' | 'versao'>;
type Evento = Referencia & { tipo: keyof PecaNormalizada['datas']; data: string };
interface Conclusao {
  pedidoId: string;
  dependencias: Referencia[];
  conflito: boolean;
  revisao?: { alcance: string; validacao: ValidacaoHumana };
}

export interface Consolidacao {
  caso: CasoAutosV1;
  pecas: PecaNormalizada[];
  eventos: Evento[];
  vigentes: ReadonlyMap<string, Conclusao>;
  historico: Conclusao[];
}

export function iniciarConsolidacao(caso: CasoAutosV1): Consolidacao {
  return { caso, pecas: [], eventos: [], vigentes: new Map(), historico: [] };
}

function pedidos(p: PecaNormalizada) {
  return (p.tipo === 'decisao' ? p.comandos : p.pedidos).map(v => v.pedidoId);
}

function conferir(c: CasoAutosV1, p: PecaNormalizada) {
  if (p.casoId !== c.id) throw new Error('Peça de outro caso.');
  if (!c.participantes.some(a => a.id === p.autorId)) throw new Error('Autor da peça inexistente.');
  const d = c.documentos.find(d => d.id === p.documentoId && d.versao === p.versao);
  if (!d?.feitos.includes(p.feitoId) || p.fim > d.paginas.length || p.inicio > p.fim) {
    throw new Error('Documento, versão, feito ou intervalo incompatível com a peça ' + p.id);
  }
  const ids = pedidos(p);
  if (new Set(ids).size !== ids.length || ids.some(id => !c.pedidos.some(v => v.id === id))) {
    throw new Error('Vínculo de pedido ausente ou repetido na peça ' + p.id);
  }
  if (p.tipo === 'decisao' && p.comandos.some(v => v.dispositivo.paragrafo < p.intervaloDispositivo.inicio ||
      v.dispositivo.paragrafo > p.intervaloDispositivo.fim)) {
    throw new Error('Comando fora do dispositivo da peça ' + p.id);
  }
  const fontes = p.tipo === 'decisao'
    ? p.comandos.flatMap(v => [v.questao, v.dispositivo, ...v.fundamentos])
    : [p.autoria, ...p.pedidos.map(v => v.fonte), ...p.alegacoes, ...p.provasIndicadas];
  for (const f of fontes) {
    if (f.pagina < p.inicio || f.pagina > p.fim || !d.paginas[f.pagina - 1].includes(f.trecho)) {
      throw new Error('Fonte da peça ' + p.id + ' com trecho incompatível na página ' + f.pagina);
    }
  }
}

const ordem = ['julgamento', 'assinatura', 'publicacao'] as const;

function eventosDaPeca(p: PecaNormalizada): Evento[] {
  return ordem.flatMap(tipo => {
    const data = p.datas[tipo];
    return data ? [{ id: p.id, versao: p.versao, tipo, data }] : [];
  });
}

function concluir(pedidoId: string, relacionadas: PecaNormalizada[]): Conclusao {
  const resultados = new Set(relacionadas.flatMap(p => p.tipo === 'decisao'
    ? p.comandos.filter(c => c.pedidoId === pedidoId).map(c => c.resultado) : []));
  return {
    pedidoId,
    dependencias: relacionadas.map(({ id, versao }) => ({ id, versao })),
    // Divergência é um aviso. Só a revisão humana estabelece o alcance.
    conflito: resultados.size > 1
  };
}

/** Só as peças da última leitura de cada documento permanecem vigentes, inclusive se o conjunto encolheu. */
export function pecasVigentes(pecas: readonly PecaNormalizada[]) {
  const versoes = new Map<string, number>();
  for (const p of pecas) versoes.set(p.documentoId, Math.max(p.versao, versoes.get(p.documentoId) ?? 0));
  return pecas.filter(p => p.versao === versoes.get(p.documentoId));
}

export function consolidar(estado: Consolidacao, lote: readonly PecaNormalizada[]): Consolidacao {
  if (!lote.length) return estado;
  const conhecidas = new Map(estado.pecas.map(p => [p.id, p]));
  const afetados = new Set<string>();
  const novas: PecaNormalizada[] = [];
  for (const entrada of lote) {
    const p = PecaNormalizadaSchema.parse(entrada);
    const anterior = conhecidas.get(p.id);
    if (anterior) {
      if (p.versao <= anterior.versao) {
        const existente = [...estado.pecas, ...novas].find(a => a.id === p.id && a.versao === p.versao);
        if (JSON.stringify(existente) === JSON.stringify(p)) continue;
        throw new Error('Conflito de versão da peça ' + p.id);
      }
      if (anterior.documentoId !== p.documentoId || anterior.tipo !== p.tipo || anterior.feitoId !== p.feitoId) {
        throw new Error('Origem da peça alterada sem novo identificador.');
      }
    }
    if (estado.pecas.some(a => a.documentoId === p.documentoId && a.versao >= p.versao)) {
      throw new Error('Conflito de versão do documento ' + p.documentoId);
    }
    conferir(estado.caso, p);
    novas.push(p);
    conhecidas.set(p.id, p);
  }
  if (!novas.length) return estado;
  const pecas = [...estado.pecas, ...novas];
  const atuais = pecasVigentes(pecas);
  const documentos = new Set(novas.map(p => p.documentoId));
  const alteradas = new Set<string>();
  for (const p of [...pecasVigentes(estado.pecas), ...atuais]) {
    if (!documentos.has(p.documentoId)) continue;
    alteradas.add(p.id);
    for (const id of pedidos(p)) afetados.add(id);
  }
  const vigentes = new Map(estado.vigentes);
  const historico = [...estado.historico];
  for (const id of afetados) {
    const anterior = vigentes.get(id);
    if (anterior) historico.push(anterior);
    const relacionadas = atuais.filter(p => pedidos(p).includes(id));
    if (relacionadas.length) vigentes.set(id, concluir(id, relacionadas));
    else vigentes.delete(id);
  }
  const eventos = estado.eventos.filter(e => !alteradas.has(e.id));
  for (const p of atuais) if (alteradas.has(p.id)) eventos.push(...eventosDaPeca(p));
  eventos.sort((a, b) => a.data.localeCompare(b.data) || ordem.indexOf(a.tipo) - ordem.indexOf(b.tipo) || a.id.localeCompare(b.id));
  return { caso: estado.caso, pecas, eventos, vigentes, historico };
}

export function revisarAlcance(
  estado: Consolidacao, pedidoId: string, alcance: string, validacao: ValidacaoHumana
): Consolidacao {
  const atual = estado.vigentes.get(pedidoId);
  if (!atual) throw new Error('Pedido sem conclusão vigente.');
  const revisao = { alcance: texto.parse(alcance), validacao: ValidacaoHumanaSchema.parse(validacao) };
  const vigentes = new Map(estado.vigentes);
  vigentes.set(pedidoId, { ...atual, revisao });
  return { ...estado, vigentes, historico: atual.revisao ? [...estado.historico, atual] : estado.historico };
}
