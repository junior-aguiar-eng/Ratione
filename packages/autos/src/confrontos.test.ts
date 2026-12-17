import { test } from 'node:test';
import assert from 'node:assert/strict';
import { exemploConsorcio } from './exemplos/consorcio';
import { conferirConfrontos, verificarSuporte, type FonteDeAutoridade } from './confrontos';

const caso = exemploConsorcio();
function proposta() {
  return [{ questaoId: 'q1', teses: ['autora', 're'].map((parteId, i) => ({
    id: 't' + i, parteId, tese: 'Posição ' + i, argumentoContrario: 'Objeção ' + i,
    distincao: 'Limite ' + i, provas: [{ excertoId: 'e13-1', fragilidade: 'Falta confirmação.' }],
    autoridade: { citacao: 'Tema 91001', trecho: 'A proposta indica o bem.' }
  })) }];
}

test('aceita um par sem exigir as contagens da demonstração', () => {
  const [par] = conferirConfrontos(caso, proposta());
  assert.equal(par.questaoId, 'q1');
  assert.deepEqual(par.teses.map(t => t.parteId), ['autora', 're']);
});

test('recusa partes repetidas, prova alheia, questão ausente e tese duplicada', () => {
  const [par] = proposta();
  const [a, b] = par.teses;
  for (const alteracao of [{ parteId: 'autora' }, { parteId: 'ausente' }, { id: a.id },
    { provas: [{ excertoId: 'ausente', fragilidade: 'Sem origem' }] }, { provas: [] }]) {
    assert.throws(() => conferirConfrontos(caso, [{ ...par, teses: [a, { ...b, ...alteracao }] }]));
  }
  assert.throws(() => conferirConfrontos(caso, [{ ...par, questaoId: 'outra' }]));
});

test('a resposta simulada não pode aprovar a própria tese ou enviar uma revisão', () => {
  for (const campo of ['suporteAtual', 'revisao', 'validada']) {
    const r = proposta();
    Object.assign(r[0].teses[0], { [campo]: true });
    assert.throws(() => conferirConfrontos(caso, r));
  }
});

const fonte: FonteDeAutoridade = {
  id: 'f1', versao: 1, texto: 'A proposta indica o bem.', inicio: '2024-01-01',
  situacao: 'vigente', revisada: true, completa: true
};
const trecho = fonte.texto;
const sim = { decisao: 'sim' as const, fundamento: 'Mesma situação no exemplo.' };
const parecer = { pertinencia: sim, temporal: { ...sim, fundamento: 'O ato está no intervalo.' } };

test('origem e correspondência não dispensam duas apreciações fundamentadas', () => {
  const inicial = verificarSuporte(trecho, '2024-02-10', fonte);
  assert.equal(inicial.origem, 'conferida');
  assert.equal(inicial.correspondencia, 'confere');
  assert.equal(inicial.pertinencia, 'pendente');
  assert.equal(inicial.temporal, 'pendente');
  assert.equal(inicial.suporteSimulado, false);
  assert.equal(verificarSuporte(trecho, '2024-02-10', fonte, parecer).suporteSimulado, true);
  for (const campo of ['pertinencia', 'temporal']) {
    for (const alteracao of [{ fundamento: ' ' }, { decisao: 'nao' }, { decisao: 'pendente' }]) {
      const incompleto = { ...parecer, [campo]: { ...sim, ...alteracao } };
      assert.equal(verificarSuporte(trecho, '2024-02-10', fonte, incompleto).suporteSimulado, false);
    }
  }
});

test('fonte incompleta, ausente, sem revisão, superada ou cancelada nunca dá suporte', () => {
  for (const f of [undefined, { ...fonte, completa: false }, { ...fonte, revisada: false },
    { ...fonte, situacao: 'superada' as const }, { ...fonte, situacao: 'cancelada' as const }]) {
    assert.equal(verificarSuporte(trecho, '2024-02-01', f, parecer).suporteSimulado, false);
  }
});

test('não aceita recorte que omite uma negativa, data impossível ou versão fora do intervalo', () => {
  const negativa = verificarSuporte('indica o bem.', '2024-02-01', { ...fonte, texto: 'Não indica o bem.' }, parecer);
  assert.equal(negativa.correspondencia, 'diverge');
  assert.equal(negativa.suporteSimulado, false);
  for (const data of ['2023-12-31', '2024-02-30', '2024-03-01']) {
    assert.equal(verificarSuporte(trecho, data, { ...fonte, fim: '2024-02-29' }, parecer).suporteSimulado, false);
  }
});
