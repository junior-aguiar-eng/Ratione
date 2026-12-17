import assert from 'node:assert/strict';
import { test } from 'node:test';
import { exemploConsorcio } from '@ratione/autos';
import { apresentar, buscar, quadroPatrimonial } from './apresentacao';

test('a autorização não confirma saque e a expedição não registra ciência', () => {
  const { levantamento, vista } = apresentar(exemploConsorcio());
  assert.equal(levantamento.ordem.id, 'dec16');
  assert.match(levantamento.lacuna.impacto, /saque.*sem comprovação/);
  assert.equal(vista.ordem.id, 'm45');
  assert.match(vista.lacuna.falta, /ciência/);
  assert.match(vista.lacuna.impacto, /não permite iniciar/);
});

test('um voto citado em petição posterior não altera o dispositivo do segundo acórdão', () => {
  const c = exemploConsorcio();
  c.marcos.find(m => m.id === 'm34')!.texto = 'Voto citado: manter a extinção parcial.';
  c.pronunciamentos.reverse();
  const { recursos } = apresentar(c);
  assert.match(recursos[0].texto, /extinção parcial/);
  assert.match(recursos[1].texto, /conversão em dinheiro/);
  assert.equal(recursos[1].autorId, 't2');
  assert.deepEqual(recursos[1].apoio, { excertos: ['e31-1', 'e31-2', 'e31-3'] });
});

test('estados por data independem da ordem de chegada e remissão não cria filiação', () => {
  const c = exemploConsorcio();
  c.marcos.reverse();
  const { mapa } = apresentar(c);
  assert.deepEqual(mapa.map(m => m.feito.id), ['v1', 'v2', 'v3', 'v5', 'v6', 'v7', 'v8', 'v4']);
  assert.deepEqual(mapa.slice(0, 2).map(m => m.ultimo.estado), ['suspensa', 'arquivado']);
  assert.equal(mapa[3].ultimo.estado, 'vista aberta');
  assert.equal(mapa[3].nivel, 3);
});

test('somas iguais não compensam a divergência das rubricas sem memória de cálculo', () => {
  const c = exemploConsorcio();
  const q = quadroPatrimonial(c);
  assert.deepEqual(q.total, { titulo: 5300000, guia: 5300000, diferenca: 0 });
  assert.deepEqual(q.linhas.map(l => l.diferenca), [-12500, 12500]);
  assert.match(q.lacuna.falta, /Memória de cálculo/);
  c.fatos[2].valor!.centavos++;
  assert.equal(quadroPatrimonial(c).total.diferenca, 1);
});

test('busca inclui conteúdo das fontes e identifica o volume, sem depender de acentos', () => {
  const { registros } = apresentar(exemploConsorcio());
  assert.ok(buscar(registros, '  CONVERSAO   EM DINHEIRO ').some(r => r.id === 'dec31'));
  assert.ok(buscar(registros, 'SIM-04').some(r => r.id === 'dec27'));
  assert.ok(buscar(registros, 'utilitario azul').some(r => r.id === 'm13'));
  assert.deepEqual(buscar(registros, 'inexistenteXYZ'), []);
});

test('a última correção humana prevalece na busca e no confronto sem mudar a fonte original', () => {
  const c = exemploConsorcio();
  const original = c.pronunciamentos.find(p => p.id === 'dec31')!;
  const correcao = { id: 'rev-1', alvoId: 'dec31', texto: 'Saldo condicionado à conferência',
    apoio: { excertos: ['e31-3'] }, validacao: { por: 'revisor', em: '2025-01-02' } };
  c.correcoes.push(correcao, { ...correcao, id: 'rev-0', texto: 'Anterior', validacao: { por: 'revisor', em: '2025-01-01' } });
  const l = apresentar(c);
  assert.equal(l.recursos[1].texto, correcao.texto);
  assert.deepEqual(l.registro('dec31').apoio, correcao.apoio);
  assert.deepEqual(buscar(l.registros, 'saldo condicionado').map(r => r.id), ['dec31']);
  assert.notEqual(original.texto, correcao.texto);
});

test('cada excerto do orçamento leva aos dois volumes em que foi juntado', () => {
  const l = apresentar(exemploConsorcio());
  assert.deepEqual(l.origens('e13-1'), ['SIM-02', 'SIM-03']);
  assert.ok(buscar(l.registros, 'SIM-03').some(r => r.id === 'm13'));
});

test('o leitor do Argumenta recebe apenas os trechos da decisão escolhida, sem misturar petição ou voto citado', () => {
  const c = exemploConsorcio();
  const l = apresentar(c);
  const decisao = l.paraArgumenta('dec31');
  assert.ok(decisao);
  assert.deepEqual(decisao.ancoras.map(a => a.pagina), [1, 2, 3]);
  assert.equal(decisao.paragrafos[0], 'A segunda turma admite a conversão em dinheiro.');
  assert.doesNotMatch(decisao.paragrafos.join(' '), /primeira turma|orçamento/i);
  assert.equal(l.paraArgumenta('p4'), null);
  assert.equal(l.paraArgumenta('m34'), null);
});
