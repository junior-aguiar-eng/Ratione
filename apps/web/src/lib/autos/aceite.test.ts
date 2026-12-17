import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loteDeAceite, responderLote } from '../../../scripts/documentos/simulacao/lote';
import { avaliarCaso, consolidarAceite } from './aceite';
import { FilaAutos } from './operacao';

async function executarLote() {
  const fila = new FilaAutos({ NODE_ENV: 'test', AUTOS_OPERACAO_SIMULADA: 'sim' });
  const lote = await loteDeAceite();
  const ids = lote.map(c => fila.enfileirar(c.pedido));
  await fila.executar(responderLote);
  return lote.map(({ pedido, gabarito }, i) => {
    const resumo = fila.consultar(pedido.dono, ids[i])!;
    const resultado = resumo.vinculo ? fila.abrir(pedido.dono, resumo.vinculo) : null;
    return { gabarito, resumo, resultado, vazamento: false };
  });
}

test('o lote mede fontes por área, devolve a peça parcial e mantém pendente a revisão humana', async () => {
  const casos = (await executarLote()).map(avaliarCaso);
  assert.equal(casos.length, 3);
  const aceite = consolidarAceite(casos);
  assert.equal(aceite.estado, 'aguarda_revisao_humana');
  assert.equal(aceite.unidades, 2);
  assert.equal(aceite.estornos, 1);
  assert.equal(aceite.cobrancaRealUsd, 0);
  assert.ok(aceite.custoEstimadoUsd > 0);
  const consumo = aceite.areas.find(a => a.area === 'Consumidor')!;
  assert.equal(consumo.referenciasCorretas, 10);
  assert.equal(consumo.taxaReferencias, 1);
  const civil = aceite.areas.find(a => a.area === 'Civil')!;
  assert.equal(civil.semLeitura, 1);
  assert.equal(civil.referenciasCorretas, 3);
  assert.equal(civil.pedidosOmitidos, 0);
  assert.equal(civil.inversoes, 0);
  assert.equal(casos[2].taxaReferencias, null);
  assert.equal(casos[2].unidades, 0);
  assert.equal(casos[0].conflitos, 1);
  assert.equal(casos[0].inversoes, 0);
});

test('inversão, fonte fabricada ou acesso alheio bloqueiam o lote mesmo com as outras áreas corretas', async () => {
  const originais = await executarLote();
  for (const erro of ['inversoes', 'fontesFabricadas', 'vazamentos'] as const) {
    const lote = structuredClone(originais);
    const c = lote[1];
    const p = c.resultado!.pecas[0];
    assert.ok(p.tipo === 'decisao');
    if (erro === 'inversoes') p.comandos[0].resultado = 'rejeitada';
    if (erro === 'fontesFabricadas') p.comandos[0].dispositivo.trecho = 'Trecho inventado.';
    if (erro === 'vazamentos') c.vazamento = true;
    const avaliados = lote.map(avaliarCaso);
    assert.equal(avaliados[1][erro], 1);
    assert.equal(consolidarAceite(avaliados).estado, 'bloqueado');
  }
});

test('omissão de um pedido, perda da entrega e lote vazio não passam como sucesso', async () => {
  const lote = await executarLote();
  const c = lote[1];
  const p = c.resultado!.pecas[0];
  assert.ok(p.tipo === 'decisao');
  p.comandos = [];
  const r = avaliarCaso(c);
  assert.equal(r.pedidosOmitidos, 1);
  assert.equal(r.taxaReferencias, 0);
  assert.equal(consolidarAceite([r]).estado, 'bloqueado');
  c.resultado = null;
  assert.equal(consolidarAceite([avaliarCaso(c)]).estado, 'bloqueado');
  assert.equal(consolidarAceite([]).estado, 'bloqueado');
});

test('as menções de um acórdão não compensam um pedido reclassificado como alegação', async () => {
  const lote = await executarLote();
  const c = lote[0];
  const p = c.resultado!.pecas[0];
  assert.ok(p.tipo === 'manifestacao');
  p.alegacoes.push(p.pedidos[0].fonte);
  p.pedidos = [];
  const r = avaliarCaso(c);
  assert.equal(r.pedidosOmitidos, 1);
  assert.equal(r.referenciasCorretas, 9);
  assert.equal(consolidarAceite(lote.map(avaliarCaso)).estado, 'bloqueado');
});

test('trocar o papel das fontes legítimas ou usar outra peça não passa no gabarito', async () => {
  const [c] = await executarLote();
  const p = c.resultado!.pecas[0];
  assert.ok(p.tipo === 'manifestacao');
  [p.alegacoes[0], p.pedidos[0].fonte] = [p.pedidos[0].fonte, p.alegacoes[0]];
  const r = avaliarCaso(c);
  assert.equal(r.referenciasCorretas, 8);
  assert.equal(r.bloqueado, true);
});
