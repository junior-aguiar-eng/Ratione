import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { casoConsorcio, responderConsorcio } from '../../../scripts/documentos/simulacao/lote';
import { FilaAutos, chaveTrabalho } from './operacao';

const local = { NODE_ENV: 'test', AUTOS_OPERACAO_SIMULADA: 'sim' };

test('sem saldo, não há reserva extra nem chamada. Devolver abre vaga sem misturar os donos', async () => {
  const fila = new FilaAutos(local, 1);
  const c = await casoConsorcio();
  const a = fila.enfileirar(c);
  const b = fila.enfileirar({ ...c, versao: 2 });
  await fila.executar(responderConsorcio);
  const recusado = fila.consultar(c.dono, b)!;
  assert.equal(recusado.motivo, 'sem_cota');
  assert.equal(recusado.chamadas, 0);
  assert.deepEqual(recusado.movimentos, []);
  assert.equal(fila.devolver('outro', a, 'revisao_solicitada'), false);
  assert.equal(fila.devolver(c.dono, a, 'revisao_solicitada'), true);
  const terceira = fila.enfileirar({ ...c, versao: 3 });
  await fila.executar(responderConsorcio);
  assert.equal(fila.consultar(c.dono, terceira)?.estado, 'disponivel');
});

test('a chave distingue titular, documento, versão e tarefa, mesmo com separadores nos IDs', () => {
  const chave = chaveTrabalho('a', 'b:c', 1, 'ler');
  for (const outra of [
    chaveTrabalho('a:b', 'c', 1, 'ler'), chaveTrabalho('b', 'b:c', 1, 'ler'),
    chaveTrabalho('a', 'd', 1, 'ler'), chaveTrabalho('a', 'b:c', 2, 'ler'),
    chaveTrabalho('a', 'b:c', 1, 'extrair')
  ]) assert.notEqual(chave, outra);
});

test('uma unidade para o caso entregue, sem duplicar anexo, reenvio ou execução concorrente', async () => {
  const fila = new FilaAutos(local);
  const c = await casoConsorcio();
  const id = fila.enfileirar(c);
  const antes = fila.consultar(c.dono, id)!;
  assert.equal(antes.estado, 'aguardando');
  assert.equal(antes.documentos, 2);
  assert.equal(antes.vinculo, undefined);
  assert.equal(fila.enfileirar(c), id);
  let chamadas = 0;
  const executar = () => fila.executar((d, t, m) => { chamadas++; return responderConsorcio(d, t, m); });
  await Promise.all([executar(), executar()]);
  const fim = fila.consultar(c.dono, id)!;
  assert.equal(fim.estado, 'disponivel');
  assert.deepEqual(fim.movimentos, ['reserva', 'consumo']);
  assert.equal(fim.paginas, 4);
  assert.equal(chamadas, 7);
  assert.equal(fim.chamadas, 7);
  assert.ok(fim.custoUsd > 0);
  assert.ok(fim.vinculo);
  assert.equal(fila.abrir(c.dono, fim.vinculo)?.pecas.length, 3);
  assert.equal(fila.abrir('outra', fim.vinculo), null);
  assert.equal(fila.consultar('outra', id), null);
  assert.equal(fila.enfileirar(c), id);
  await executar();
  assert.equal(chamadas, 7);
  assert.deepEqual(fila.consultar(c.dono, id), fim);
  const novo = fila.enfileirar({ ...c, versao: 2 });
  assert.notEqual(novo, id);
  await executar();
  assert.deepEqual(fila.consultar(c.dono, novo)?.movimentos, ['reserva', 'consumo']);
  assert.equal(fila.consumo(c.dono), 2);
  const outra = fila.enfileirar({ ...c, dono: 'outra' });
  assert.notEqual(outra, id);
  await executar();
  assert.equal(fila.consumo('outra'), 1);
});

test('retoma o caso interrompido após um documento e após a entrega, sem repetir reserva ou chamada', async () => {
  const chave = randomBytes(32);
  const fila = new FilaAutos(local);
  const c = await casoConsorcio();
  const id = fila.enfileirar(c);
  await fila.passo(responderConsorcio);
  const parcial = fila.consultar(c.dono, id)!;
  assert.equal(parcial.estado, 'em_analise');
  assert.deepEqual(parcial.movimentos, ['reserva']);
  assert.equal(parcial.chamadas, 4);
  assert.equal(fila.consumo(c.dono), 0);
  const imagem = fila.exportar(chave);
  assert.ok(!imagem.includes('Grupo Azul'));
  assert.throws(() => FilaAutos.retomar(local, imagem, randomBytes(32)));
  const retomada = FilaAutos.retomar(local, imagem, chave);
  const docs: string[] = [];
  await retomada.executar((d, t, m) => { docs.push(d); return responderConsorcio(d, t, m); });
  assert.deepEqual(docs, ['recurso', 'recurso', 'recurso']);
  const entregue = retomada.consultar(c.dono, id)!;
  assert.deepEqual(entregue.movimentos, ['reserva', 'consumo']);
  const repetida = FilaAutos.retomar(local, retomada.exportar(chave), chave);
  assert.equal(repetida.enfileirar(c), id);
  await repetida.executar(() => assert.fail('não pode chamar de novo'));
  assert.deepEqual(repetida.consultar(c.dono, id), entregue);
  assert.ok(repetida.abrir(c.dono, entregue.vinculo!)?.vigentes.get('p1')?.conflito);
  assert.equal(repetida.devolver(c.dono, id, 'revisao_solicitada'), true);
  assert.equal(repetida.devolver(c.dono, id, 'revisao_solicitada'), false);
  assert.equal(repetida.abrir(c.dono, entregue.vinculo!), null);
  assert.equal(repetida.consumo(c.dono), 0);
  assert.deepEqual(repetida.consultar(c.dono, id)?.movimentos, ['reserva', 'consumo', 'estorno']);
});

test('peça parcial é devolvida com motivo, preserva a métrica e não inicia a leitura', async () => {
  const c = await casoConsorcio();
  const pagina = c.documentos[1].extracao.paginas[0];
  Object.assign(pagina, { metodo: 'erro', texto: '', avisos: ['Documento truncado.'] });
  const fila = new FilaAutos(local);
  const id = fila.enfileirar(c);
  await fila.executar(responderConsorcio);
  const r = fila.consultar(c.dono, id)!;
  assert.equal(r.motivo, 'paginas_sem_leitura');
  assert.equal(r.semLeitura, 1);
  assert.equal(r.chamadas, 0);
  assert.equal(r.vinculo, undefined);
  assert.deepEqual(r.movimentos, ['reserva', 'estorno']);
});

test('reversão bloqueia o processamento, estorna a reserva aberta e mantém entregas anteriores', async () => {
  const c = await casoConsorcio();
  for (const env of [{}, { ...local, NODE_ENV: 'production' }, { ...local, AUTOS_OPERACAO_SIMULADA: 'nao' }]) {
    assert.throws(() => new FilaAutos(env).enfileirar(c), /desligada/);
  }
  const fila = new FilaAutos(local);
  const a = fila.enfileirar(c);
  await fila.executar(responderConsorcio);
  const b = fila.enfileirar({ ...c, versao: 2 });
  await fila.passo(responderConsorcio);
  fila.configurar({});
  await fila.executar(() => assert.fail());
  assert.equal(fila.consultar(c.dono, b)?.motivo, 'operacao_desligada');
  assert.deepEqual(fila.consultar(c.dono, b)?.movimentos, ['reserva', 'estorno']);
  assert.equal(fila.consumo(c.dono), 1);
  assert.ok(fila.abrir(c.dono, fila.consultar(c.dono, a)!.vinculo!));
  fila.configurar(local);
  assert.doesNotThrow(() => fila.enfileirar({ ...c, versao: 3 }));
});

test('conteúdo diferente na mesma versão falha antes de misturar documentos', async () => {
  const c = await casoConsorcio();
  const fila = new FilaAutos(local);
  fila.enfileirar(c);
  const alterado = structuredClone(c);
  alterado.documentos[1].extracao.paginas[0].texto = 'Alterado';
  assert.throws(() => fila.enfileirar(alterado), /versão/);
  const duplicado = structuredClone(c.documentos[0]);
  duplicado.extracao.paginas[0].texto = 'Outro';
  assert.throws(() => fila.enfileirar({ ...c, dono: 'novo', documentos: [c.documentos[0], duplicado] }), /documento/);
});

test('encerrar a simulação descarta a fila inteira e impede reabertura pelo vínculo', async () => {
  const c = await casoConsorcio();
  const fila = new FilaAutos(local);
  const id = fila.enfileirar(c);
  await fila.executar(responderConsorcio);
  const vinculo = fila.consultar(c.dono, id)!.vinculo!;
  assert.ok(fila.abrir(c.dono, vinculo));
  fila.encerrarSimulacao();
  assert.equal(fila.abrir(c.dono, vinculo), null);
  assert.equal(fila.consultar(c.dono, id), null);
  assert.throws(() => fila.enfileirar(c), /desligada/);
});
