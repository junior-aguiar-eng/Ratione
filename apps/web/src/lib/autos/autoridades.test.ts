import assert from 'node:assert/strict';
import { test } from 'node:test';
import { exemploConsorcio } from '@ratione/autos';
import { tarefaDoCatalogo } from '../ia/catalogo';
import { verificarAutoridades } from './autoridades';
import { acervoSimulado, demonstrarConfrontos } from './simularConfrontos';
import { avaliarTese, registrarApreciacao, type Rascunho } from './revisaoTeses';

test('três confrontos, seis teses e 42 referências com 39 fragilidades continuam em revisão', async () => {
  const caso = exemploConsorcio();
  const pares = await demonstrarConfrontos(caso);
  const teses = pares.flatMap(p => p.teses);
  assert.equal(pares.length, 3);
  assert.equal(teses.length, 6);
  assert.equal(tarefaDoCatalogo('autos-confrontos'), null);
  assert.equal(teses.flatMap(t => t.provas).length + teses.length, 42);
  assert.equal(new Set(teses.flatMap(t => t.provas.map(p => p.excertoId))).size, 36);
  assert.equal(new Set(teses.map(t => t.autoridade.citacao)).size, 6);
  const fragilidades = teses.flatMap(t => [...t.provas.map(p => p.fragilidade), t.autoridade.fragilidade].filter(Boolean));
  assert.equal(fragilidades.length, 39);
  assert.equal(new Set(fragilidades).size, 39);
  assert.deepEqual(new Set(teses.map(t => t.consulta.estado)),
    new Set(['encontrada', 'nao_localizada', 'fora_do_corpus']));
  assert.doesNotMatch(JSON.stringify(pares), /\/tesemap\?|\/normaviva\?|suporteAtual/);
});

test('uma revisão é local à tese, data e versão e exige novo registro quando a fonte muda', async () => {
  const [par] = await demonstrarConfrontos(exemploConsorcio());
  const tese = par.teses[0];
  const r: Rascunho = {
    pertinencia: { decisao: 'sim', fundamento: 'Mesma proposta.' },
    temporal: { decisao: 'sim', fundamento: 'Versão aplicável à data indicada.' }
  };
  const data = '2024-04-17';
  assert.equal(avaliarTese(tese, data, r).suporteSimulado, false);
  const revisao = registrarApreciacao(tese, data, r);
  assert.equal(avaliarTese(tese, data, revisao).suporteSimulado, true);
  assert.equal(avaliarTese(tese, '2024-04-18', revisao).suporteSimulado, false);
  assert.equal(avaliarTese({ ...tese, id: 'outra' }, data, revisao).suporteSimulado, false);
  tese.consulta.fonte!.versao++;
  assert.equal(avaliarTese(tese, data, revisao).suporteSimulado, false);
  delete tese.consulta.fonte;
  assert.equal(avaliarTese(tese, data, revisao).suporteSimulado, false);
  assert.equal(revisao.temporal.fundamento, r.temporal.fundamento);
});

test('a autoridade ausente não apaga o rascunho nem permite aprovar por engano', async () => {
  const [par] = await demonstrarConfrontos(exemploConsorcio());
  const r: Rascunho = {
    pertinencia: { decisao: 'sim', fundamento: 'Esboço local' }, temporal: { decisao: 'pendente', fundamento: '' }
  };
  for (const tese of par.teses) {
    assert.throws(() => registrarApreciacao(tese, '2024-04-17', r));
    assert.equal(r.pertinencia.fundamento, 'Esboço local');
  }
});

test('indisponibilidade do banco conserva todos os argumentos e não vira ausência no corpus', async () => {
  const acervo = acervoSimulado();
  acervo.banco.nosPorId = async () => { throw new Error('indisponível'); };
  const pares = await demonstrarConfrontos(exemploConsorcio(), acervo);
  const t = pares[0].teses[0];
  assert.ok(t.tese && t.provas.length);
  assert.equal(t.consulta.estado, 'indisponivel');
  assert.equal(t.consulta.fonte, undefined);
});

test('a norma fictícia distingue o artigo encontrado do parágrafo não conferido', async () => {
  const acervo = acervoSimulado();
  const artigo = 'art. 10 da Lei 91005/2023';
  const paragrafo = 'art. 10, § 2º, da Lei 91005/2023';
  const r = await verificarAutoridades([artigo, paragrafo], acervo);
  assert.equal(r.get(artigo)?.fonte?.id, 'sim-e');
  assert.equal(r.get(paragrafo)?.estado, 'encontrada');
  assert.equal(r.get(paragrafo)?.fonte, undefined);
  const [a] = (await demonstrarConfrontos(exemploConsorcio(), acervo))[2].teses;
  assert.equal(a.autoridade.citacao, artigo);
  const v = avaliarTese(a, '2024-07-29');
  assert.equal(v.correspondencia, 'diverge');
  assert.equal(v.origem, 'sem_revisao');
});

test('lotes de mais de 60 citações não perdem o último resultado', async () => {
  const citacoes = Array.from({ length: 65 }, (_, i) => 'Tema ' + (93000 + i));
  citacoes.push('Tema 91001');
  const r = await verificarAutoridades(citacoes, acervoSimulado());
  assert.equal(r.size, 66);
  assert.equal(r.get('Tema 91001')?.fonte?.id, 'sim-a');
});

test('a busca distingue ausência, formato desconhecido, ambiguidade e resultado sem fonte vinculada', async () => {
  const acervo = acervoSimulado();
  const [primeira] = acervo.fontes;
  const consultar = () => verificarAutoridades([primeira.citacao, 'Tema 99991', 'texto não reconhecido'], acervo);
  const r = await consultar();
  assert.equal(r.get(primeira.citacao)?.estado, 'encontrada');
  assert.equal(r.get('Tema 99991')?.estado, 'nao_localizada');
  assert.equal(r.get('texto não reconhecido')?.estado, 'indisponivel');
  acervo.banco.nosPorId = async () => [{ id: 'outro', rotulo: 'Outra fonte' }];
  assert.equal((await consultar()).get(primeira.citacao)?.fonte, undefined);
  acervo.banco.nosPorId = async () => [primeira, primeira].map(f => ({ id: f.id, rotulo: 'Ambígua' }));
  assert.equal((await consultar()).get(primeira.citacao)?.fonte, undefined);
});

test('mudar o lado ou a prova exige reexaminar a pertinência da autoridade', async () => {
  const [par] = await demonstrarConfrontos(exemploConsorcio());
  const t = par.teses[0];
  const sim = { decisao: 'sim' as const, fundamento: 'Fundamento de teste.' };
  const r = registrarApreciacao(t, '2024-04-17', { pertinencia: sim, temporal: sim });
  for (const alteracao of [{ parteId: 're' }, { provas: par.teses[1].provas }, { distincao: 'Novo limite' }]) {
    const v = avaliarTese({ ...t, ...alteracao }, '2024-04-17', r);
    assert.equal(v.registrada, false);
    assert.equal(v.suporteSimulado, false);
  }
});
