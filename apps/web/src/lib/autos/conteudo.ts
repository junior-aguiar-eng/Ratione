import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { ValidacaoHumanaSchema } from '@ratione/core';
import { segmentar } from '@ratione/argumenta';
import { conferirSentido } from './pecas';
import { textoComQuebras } from '../argumenta/extracao';
import {
  CasoAutosV1Schema, PecaNormalizadaSchema, consolidar, iniciarConsolidacao, revisarAlcance
} from '@ratione/autos';

const texto = z.string().trim().min(1);
const versao = z.int().positive();
const referencia = z.strictObject({ id: texto, versao });
const conclusao = z.strictObject({
  pedidoId: texto,
  dependencias: z.array(referencia).min(1),
  conflito: z.boolean(),
  revisao: z.strictObject({ alcance: texto, validacao: ValidacaoHumanaSchema }).optional()
});
const apreciacao = z.strictObject({ decisao: z.enum(['pendente', 'sim', 'nao']), fundamento: z.string() });
const rascunho = z.object({ pertinencia: apreciacao, temporal: apreciacao });

/** Formato privado. A cronologia é reconstruída e o registro de suporte da tela não é transferido. */
const formatoV1 = z.strictObject({
  estado: z.strictObject({
    caso: CasoAutosV1Schema,
    pecas: z.array(PecaNormalizadaSchema),
    vigentes: z.preprocess(v => v instanceof Map ? [...v.values()] : v, z.array(conclusao)),
    historico: z.array(conclusao),
    eventos: z.array(z.unknown()).optional()
  }),
  origens: z.array(z.strictObject({ documentoId: texto, versao, originalId: z.uuid() })),
  analises: z.array(z.strictObject({ pecaId: texto, versao, analiseId: z.uuid() })).default([]),
  notas: z.string().default(''),
  pedido: z.string().default(''),
  revistos: z.array(texto).default([]),
  salvos: z.array(texto).default([]),
  rascunhos: z.record(texto, rascunho).default({})
});

function exigir(ok: boolean) {
  if (!ok) throw new Error('Conteúdo do Autos inconsistente.');
}

export function validarConteudoAutos(valor: unknown) {
  const bruto = formatoV1.parse(valor);
  const { caso, pecas, vigentes, historico } = bruto.estado;
  const { origens, analises } = bruto;
  exigir(origens.length === caso.documentos.length && caso.documentos.every(d =>
    origens.some(o => o.documentoId === d.id && o.versao === d.versao)));
  const originais = new Map<string, string[]>();
  for (const o of origens) {
    const d = caso.documentos.find(d => d.id === o.documentoId && d.versao === o.versao)!;
    const id = o.originalId.toLowerCase();
    const paginas = originais.get(id);
    exigir(!paginas || isDeepStrictEqual(paginas, d.paginas));
    originais.set(id, d.paginas);
  }
  exigir(analises.every(a => pecas.some(p =>
    p.id === a.pecaId && p.versao === a.versao && p.tipo === 'decisao')));
  exigir(bruto.revistos.every(id => caso.pedidos.some(p => p.id === id)));
  const registros = new Set([
    ...caso.pedidos, ...caso.marcos, ...caso.pronunciamentos, ...caso.fatos, ...caso.questoes,
    ...caso.participantes, ...caso.lacunas
  ].map(r => r.id));
  exigir(bruto.salvos.every(id => registros.has(id)));

  let estado = consolidar(iniciarConsolidacao(caso), pecas);
  // A página pode conter citações de outro julgamento. Conferir também o § e sua função.
  for (const p of pecas) {
    const d = caso.documentos.find(d => d.id === p.documentoId && d.versao === p.versao)!;
    const paragrafos = d.paginas.slice(p.inicio - 1, p.fim).flatMap((pagina, i) =>
      segmentar(textoComQuebras(pagina, d.quebras?.[p.inicio - 1 + i]))
        .map(trecho => ({ pagina: p.inicio + i, trecho })));
    const fontes = p.tipo === 'manifestacao'
      ? [p.autoria, ...p.pedidos.map(v => v.fonte), ...p.alegacoes, ...p.provasIndicadas]
      : p.comandos.flatMap(c => [c.questao, c.dispositivo, ...c.fundamentos]);
    for (const f of fontes) {
      const original = paragrafos[f.paragrafo - 1];
      exigir(original?.pagina === f.pagina && original.trecho === f.trecho);
    }
    if (p.tipo === 'decisao') {
      for (const c of p.comandos) conferirSentido(c.dispositivo.trecho, c.resultado);
    }
  }
  exigir(estado.pecas.length === pecas.length && estado.vigentes.size === vigentes.length);
  exigir(new Set(vigentes.map(v => v.pedidoId)).size === vigentes.length);
  for (const { revisao, ...v } of vigentes) {
    exigir(isDeepStrictEqual(estado.vigentes.get(v.pedidoId), v));
    if (revisao) estado = revisarAlcance(estado, v.pedidoId, revisao.alcance, revisao.validacao);
  }
  for (const { pedidoId, dependencias, conflito } of historico) {
    const anteriores = dependencias.map(d => {
      const p = pecas.find(p => d.id === p.id && d.versao === p.versao);
      if (!p) throw new Error('Referência histórica ausente.');
      return p;
    });
    const leitura = consolidar(iniciarConsolidacao(caso), anteriores);
    exigir(isDeepStrictEqual(leitura.vigentes.get(pedidoId), { pedidoId, dependencias, conflito }));
  }
  estado.historico = historico;
  return { ...bruto, estado };
}

export type ConteudoAutos = ReturnType<typeof validarConteudoAutos>;

export function serializarAutos(conteudo: ConteudoAutos) {
  const { caso, pecas, vigentes, historico } = conteudo.estado;
  return Buffer.from(JSON.stringify({
    formato: 1, conteudo: { ...conteudo, estado: { caso, pecas, vigentes: [...vigentes.values()], historico } }
  }), 'utf8');
}

export function restaurarAutos(bytes: Buffer) {
  const { conteudo } = z.strictObject({ formato: z.literal(1), conteudo: z.unknown() }).parse(JSON.parse(bytes.toString('utf8')));
  return validarConteudoAutos(conteudo);
}
