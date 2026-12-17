import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validarCaso } from './caso';
import { consolidar, iniciarConsolidacao, revisarAlcance, type PecaNormalizada } from './consolidar';

const fonte = { pagina: 1, paragrafo: 1, trecho: 'Entrega deferida.' };
const apoio = { excertos: ['e'] };
function base() {
  return iniciarConsolidacao(validarCaso({
    versao: 1, id: 'c', titulo: 'Simulação', feitos: [{ id: 'f', tipo: 'principal', titulo: 'Ação' }],
    documentos: ['a', 'b', 'x'].flatMap(id => [1, 2].map(versao => ({
      id, versao, feitos: ['f'], paginas: ['Cabe a entrega? Orçamento juntado. Entrega deferida. Entrega indeferida.']
    }))),
    excertos: [{ id: 'e', documentoId: 'a', casoId: 'c', versao: 1, pagina: 1, trecho: 'Orçamento juntado.' }],
    participantes: [{ id: 'turma', papel: 'Turma', apoio }],
    pedidos: ['p', 'q'].map(id => ({
      id, autorId: 'turma', feitoId: 'f', data: '2025-12-01', texto: 'Entrega', origem: 'curado', apoio
    }))
  }));
}

function decisao(id: string, pedidoId: string, concedida = true, versao = 1): PecaNormalizada {
  return {
    id, casoId: 'c', documentoId: id, versao, feitoId: 'f', autorId: 'turma',
    tipo: 'decisao', inicio: 1, fim: 1, origem: 'sugerido_ia',
    intervaloDispositivo: { inicio: 3, fim: 3 },
    datas: { assinatura: '2026-01-05', julgamento: '2025-12-20', publicacao: '2026-01-07' },
    comandos: [{
      pedidoId, resultado: concedida ? 'acolhida' : 'rejeitada',
      dispositivo: { ...fonte, paragrafo: 3, trecho: concedida ? 'Entrega deferida.' : 'Entrega indeferida.' },
      questao: { ...fonte, trecho: 'Cabe a entrega?' }, fundamentos: [{ ...fonte, paragrafo: 2, trecho: 'Orçamento juntado.' }]
    }]
  };
}

test('preserva cada data civil, independentemente da ordem de recebimento, e recusa data impossível', () => {
  const a = decisao('a', 'p');
  const estado = consolidar(base(), [a]);
  assert.deepEqual(estado.eventos.map(e => [e.tipo, e.data]), [
    ['julgamento', '2025-12-20'], ['assinatura', '2026-01-05'], ['publicacao', '2026-01-07']
  ]);
  assert.throws(() => consolidar(base(), [{ ...a, datas: { julgamento: '2026-02-29' } }]), /julgamento/);
});

test('invalida só o pedido afetado, mantém ressalva antiga e exige outra revisão após nova versão', () => {
  const a = decisao('a', 'p');
  const x = decisao('x', 'q');
  const inicial = consolidar(base(), [a, x]);
  const revisado = revisarAlcance(inicial, 'p', 'Somente a entrega.', { por: 'revisor', em: '2026-01-09' });
  const b = decisao('b', 'p', false);
  const conflito = consolidar(revisado, [b]);
  assert.equal(conflito.vigentes.get('q'), inicial.vigentes.get('q'));
  assert.equal(conflito.vigentes.get('p')?.conflito, true);
  assert.equal(conflito.vigentes.get('p')?.revisao, undefined);
  assert.equal(conflito.historico[0].revisao?.alcance, 'Somente a entrega.');
  assert.equal(revisado.vigentes.get('p')?.revisao?.alcance, 'Somente a entrega.');
  assert.equal(consolidar(conflito, [b, a]), conflito);
  const nova = consolidar(conflito, [decisao('b', 'p', true, 2)]);
  assert.equal(nova.vigentes.get('p')?.conflito, false);
  assert.equal(nova.historico.at(-1)?.conflito, true);
  assert.deepEqual(nova.vigentes.get('p')?.dependencias.map(d => [d.id, d.versao]), [['a', 1], ['b', 2]]);
  assert.equal(nova.pecas.length, 4);
  assert.equal(nova.eventos.length, 9);
  assert.equal(consolidar(nova, [b]), nova);
});

test('mudança de pedido recalcula os vínculos de origem e destino e não apaga o histórico', () => {
  const inicial = consolidar(base(), [decisao('a', 'p'), decisao('b', 'p', false), decisao('x', 'q')]);
  const novo = consolidar(inicial, [decisao('b', 'q', false, 2)]);
  assert.equal(novo.vigentes.get('p')?.conflito, false);
  assert.equal(novo.vigentes.get('q')?.conflito, true);
  assert.equal(novo.historico.length, 2);
  assert.equal(inicial.historico.length, 0);
});

test('recusa lote contraditório, peça alheia, trecho ausente e referência a pedido inexistente', () => {
  const antes = base();
  const a = decisao('a', 'p');
  assert.throws(() => consolidar(antes, [a, decisao('a', 'p', false)]), /versão/i);
  assert.throws(() => consolidar(antes, [{ ...a, casoId: 'outro' }]), /caso/);
  assert.throws(() => consolidar(antes, [decisao('x', 'z')]), /pedido/);
  antes.caso.documentos[0].paginas = ['Nada.'];
  assert.throws(() => consolidar(antes, [a]), /trecho/);
  assert.equal(antes.pecas.length, 0);
});
