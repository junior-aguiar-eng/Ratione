import assert from 'node:assert/strict';
import { test } from 'node:test';
import { exemploConsorcio } from './consorcio';
import { aplicarLote, validarCaso } from '../caso';

test('o caso sintético cobre o roteiro e cada excerto é distinto e citado', () => {
  const c = exemploConsorcio();
  assert.deepEqual([
    c.feitos.length, c.participantes.length, c.pedidos.length, c.marcos.length,
    c.questoes.length, c.fatos.length, c.lacunas.length, c.excertos.length
  ], [8, 6, 13, 45, 5, 12, 10, 104]);
  assert.equal(new Set(c.excertos.map(e => e.trecho)).size, 104);
  const citados = c.marcos.flatMap(m => 'excertos' in m.apoio ? m.apoio.excertos : []);
  assert.deepEqual(new Set(citados), new Set(c.excertos.map(e => e.id)));
  assert.deepEqual(c.relacoes.filter(r => r.tipo !== 'remissao').map(r => [r.de, r.para]), [
    ['v2', 'v1'], ['v3', 'v2'], ['v4', 'v2'], ['v5', 'v3'],
    ['v6', 'v5'], ['v7', 'v5'], ['v8', 'v5']
  ]);
  assert.ok(c.documentos.some(d => d.feitos.includes('v2') && d.feitos.includes('v3')));
  assert.deepEqual(new Set(c.fatos.map(f => f.tipo)),
    new Set(['ocorrencia', 'alegacao', 'parecer', 'inferencia', 'decisao', 'cumprimento']));
});

test('o mesmo pedido recebe decisões de alcances distintos, rastreáveis por data e autoria', () => {
  const c = exemploConsorcio();
  const decisoes = c.pronunciamentos.filter(d =>
    d.pedidos.some(p => p.pedidoId === 'p4') && ['v4', 'v5'].includes(d.feitoId));
  assert.equal(decisoes.length, 2);
  const [a, b] = decisoes;
  assert.match(a.texto, /extinção parcial/i);
  assert.match(b.texto, /conversão em dinheiro/i);
  assert.ok(a.data < b.data);
  assert.notEqual(a.autorId, b.autorId);
  assert.notEqual(a.pedidos.find(p => p.pedidoId === 'p4')?.alcance,
    b.pedidos.find(p => p.pedidoId === 'p4')?.alcance);
  a.pedidos[0].pedidoId = 'perdido';
  assert.throws(() => validarCaso(c), /pronunciamentos.*perdido/);
});

test('estados independentes e vista pendente sem presumir ciência', () => {
  const c = exemploConsorcio();
  const estados = new Map(c.marcos.filter(m => m.estado).map(m => [m.feitoId, m.estado]));
  assert.equal(estados.get('v1'), 'suspensa');
  assert.equal(estados.get('v2'), 'arquivado');
  assert.equal(estados.get('v5'), 'vista aberta');
  assert.ok(c.marcos.some(m => m.feitoId === 'v5' && m.pendencia?.includes('manifestação')));
  assert.ok(c.lacunas.some(l => /ciência/.test(l.falta)));
});

test('preserva a distribuição das guias, sem inferir a causa da diferença', () => {
  const c = exemploConsorcio();
  assert.deepEqual(c.fatos.flatMap(f => f.valor ? [f.valor.centavos] : []),
    [5_000_000, 300_000, 4_987_500, 312_500]);
  assert.ok(c.lacunas.some(l => /memória de cálculo/i.test(l.falta)));
});

test('a importação inteira é repetível e não traz identificadores pessoais ou caminhos locais', () => {
  const c = exemploConsorcio();
  const { id, titulo, versao, ...registros } = c;
  const lote = { casoId: id, ...registros };
  const umaVez = aplicarLote(validarCaso({ id, titulo, versao }), lote);
  assert.equal(umaVez.marcos.length, 45);
  assert.deepEqual(aplicarLote(umaVez, lote), c);
  assert.doesNotMatch(JSON.stringify(c), /@|file:|localhost|[a-z]:[\\/]|\d{7}-\d{2}\.|\d{3}\.?\d{3}\.?\d{3}-?\d{2}/i);
  assert.deepEqual(c.feitos.map(f => f.externo),
    ['SIM-01', 'SIM-02', 'SIM-03', 'SIM-04', 'SIM-05', 'SIM-06', 'SIM-07', 'SIM-08']);
});
