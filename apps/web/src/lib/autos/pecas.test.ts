import { test } from 'node:test';
import assert from 'node:assert/strict';
import { revisarAlcance } from '@ratione/autos';
import { arquivo, iniciar, recurso, respostas, volume } from '../../../scripts/documentos/simulacao/cenario';
import { tarefaDoCatalogo } from '../ia/catalogo';
import { simularLeitura } from '../ia/simularPeca';
import { lerPecas } from './pecas';
import { extrairDocumento } from '../documentos/extrair';

async function ler(saidas = respostas()) {
  const chamadas: string[] = [];
  const mensagens: string[] = [];
  const simular = simularLeitura((etapa, mensagem) => {
    chamadas.push(etapa);
    mensagens.push(mensagem);
    return saidas[etapa];
  });
  const entrada = { documentoId: 'volume', extracao: await arquivo('volume'), recortes: volume, nomesExtras: ['Grupo Azul'] };
  const estado = await lerPecas(iniciar(), entrada, simular);
  return { estado, chamadas, mensagens, entrada, simular };
}

test('separa duas peças, preserva a fonte local e só passa parágrafos pseudonimizados à simulação', async () => {
  const { estado, chamadas, mensagens } = await ler();
  assert.deepEqual(chamadas, ['autos-manifestacao', 'argumenta-estrutura', 'argumenta-questoes', 'argumenta-fundamentos']);
  assert.equal(tarefaDoCatalogo('autos-manifestacao'), null);
  assert.doesNotMatch(mensagens.join(' '), /Grupo Azul|substituicoes|nomesExtras/);
  assert.match(mensagens[0], /\[PARTE_1\]/);
  assert.doesNotMatch(mensagens[1], /Requer a entrega/);
  assert.match(mensagens[3], /Q1\. A entrega deve prosseguir/);
  const [peticao, decisao] = estado.pecas;
  assert.ok(peticao.tipo === 'manifestacao' && decisao.tipo === 'decisao');
  assert.equal(peticao.autoria.trecho, 'Grupo Azul apresenta manifestação.');
  assert.equal(peticao.alegacoes.length, 1);
  assert.equal(peticao.provasIndicadas[0].pagina, 1);
  assert.deepEqual(decisao.comandos[0].dispositivo, { pagina: 3, paragrafo: 7, trecho: 'Defiro a entrega da carta.' });
  assert.equal(decisao.comandos[0].fundamentos[0].pagina, 3);
  assert.equal(decisao.comandos[0].questao.pagina, 2);
  assert.equal(estado.caso.fatos.length, 0);
  assert.equal(estado.caso.pronunciamentos.length, 0);
});

test('recusa trecho verossímil, mas ausente do parágrafo de prova', async () => {
  const s = respostas();
  s['argumenta-fundamentos'].fundamentos[0].descricao = 'O recibo registra entrega.';
  await assert.rejects(ler(s), /trecho/i);
});

test('recusa comando de outro julgamento até quando a resposta o declara dispositivo', async () => {
  const s = respostas();
  const errado = 'Indefiro a entrega da carta.';
  s['argumenta-estrutura'].resultado = errado;
  s['argumenta-estrutura'].secoes = [{ tipo: 'dispositivo', inicio: 3, fim: 4 }];
  Object.assign(s['argumenta-questoes'].questoes[0], { conclusao: errado, resultado: 'rejeitada', paragrafosConclusao: [4] });
  await assert.rejects(ler(s), /dispositivo/i);
});

test('uma alegação de parte não se torna fato ou comando', async () => {
  for (const campo of ['fatos', 'dispositivo']) {
    const s = respostas();
    Object.assign(s['autos-manifestacao'], { [campo]: s['autos-manifestacao'].alegacoes });
    await assert.rejects(ler(s), /manifestação/i);
  }
});

test('não aceita autoria em outra página nem parágrafo inexistente', async () => {
  const s = respostas();
  s['autos-manifestacao'].autoria.paragrafo = 2;
  await assert.rejects(ler(s), /trecho/i);
  const f = respostas();
  f['argumenta-fundamentos'].fundamentos[0].paragrafos = [90];
  await assert.rejects(ler(f), /argumenta-fundamentos/);
});

test('não relê versões conhecidas e mantém a revisão anterior quando chega outro recurso', async () => {
  const { estado, entrada, simular, chamadas } = await ler();
  const revisto = revisarAlcance(estado, 'p1', 'Limitado ao primeiro volume.', { por: 'revisor', em: '2026-01-20' });
  assert.equal(await lerPecas(revisto, entrada, simular), revisto);
  assert.equal(chamadas.length, 4);
  const seguinte = await lerPecas(revisto, {
    documentoId: 'recurso', extracao: await arquivo('recurso'), recortes: recurso
  }, simularLeitura(etapa => { chamadas.push(etapa); return respostas(true)[etapa]; }));
  assert.equal(chamadas.length, 7);
  assert.equal(seguinte.vigentes.get('p1')?.conflito, true);
  assert.equal(seguinte.historico[0].revisao?.alcance, 'Limitado ao primeiro volume.');
  assert.equal(seguinte.vigentes.get('p1')?.revisao, undefined);
  assert.equal(seguinte.eventos.length, 5);
  assert.equal(revisto.eventos.length, 4);
});

test('não confunde reenvio com troca do documento, nem aceita recortes sobrepostos', async () => {
  const { estado, entrada, simular } = await ler();
  const recortes = volume.map(p => ({ ...p, inicio: 1 }));
  await assert.rejects(lerPecas(iniciar(), { ...entrada, recortes }, simular), /recorte/i);
  entrada.extracao.paginas[1].texto = 'Outro texto.';
  await assert.rejects(lerPecas(estado, entrada, simular), /Conflito/);
});

test('mesma versão exige a mesma identificação, datas, pedidos e intervalo de dispositivo', async () => {
  const { estado, entrada, simular, chamadas } = await ler();
  for (const mudanca of [
    { datas: { julgamento: '2026-02-12' } }, { pedidos: ['outro'] }, { dispositivo: { inicio: 3, fim: 4 } }
  ]) {
    const recortes = structuredClone(entrada.recortes);
    Object.assign(recortes[1], mudanca);
    await assert.rejects(lerPecas(estado, { ...entrada, recortes }, simular), /Conflito/);
  }
  assert.equal(chamadas.length, 4);
});

test('a nova versão de um volume reaproveita a manifestação intacta e só relê a decisão alterada', async () => {
  const { estado, entrada } = await ler();
  const peticao = entrada.extracao.paginas[0].texto;
  const novaDecisao = (await arquivo('recurso')).paginas[0].texto;
  const extracao = await extrairDocumento({ bytes: Buffer.from(peticao + '\f' + novaDecisao), versao: 2 });
  const chamadas: string[] = [];
  const recortes = [volume[0], { ...volume[1], dispositivo: { inicio: 4, fim: 5 } }];
  const novo = await lerPecas(estado, { ...entrada, extracao, recortes },
    simularLeitura(id => { chamadas.push(id); return respostas(true)[id]; }));
  assert.deepEqual(chamadas, ['argumenta-estrutura', 'argumenta-questoes', 'argumenta-fundamentos']);
  assert.equal(novo.pecas.length, 4);
  assert.equal(novo.pecas[2].versao, 2);
  assert.equal(novo.pecas[3].versao, 2);
  assert.equal(novo.historico.length, 1);
  assert.equal(estado.pecas.length, 2);
});

test('rejeita questão inventada e classificação invertida do comando simulado', async () => {
  const s = respostas();
  s['argumenta-questoes'].questoes[0].enunciado = 'Existe pagamento em dobro?';
  await assert.rejects(ler(s), /trecho/);
  const invertida = respostas();
  invertida['argumenta-questoes'].questoes[0].resultado = 'rejeitada';
  await assert.rejects(ler(invertida), /classificação/i);
});

test('o corte de listas pelo contrato do Argumenta não produz uma consolidação incompleta', async () => {
  const s = respostas();
  const f = s['argumenta-fundamentos'].fundamentos[0];
  s['argumenta-fundamentos'].fundamentos = Array(51).fill(f);
  await assert.rejects(ler(s), /alterada pelo esquema/);
});

test('o PDF com blocos espaçados e quebras simples preserva a página e o parágrafo da alegação', async () => {
  const extracao = await arquivo('volume');
  extracao.paginacao = 'fisica';
  extracao.tipo = 'pdf';
  const primeira = extracao.paginas[0];
  primeira.posicoes = primeira.texto.split('\n\n').map((linha, i) => ({ texto: linha + '\n', x: 50, y: 780 - 28 * i }));
  primeira.texto = primeira.posicoes.map(p => p.texto).join('');
  const estado = await lerPecas(iniciar(), {
    documentoId: 'pdf', extracao, recortes: volume, nomesExtras: ['Grupo Azul']
  }, simularLeitura(id => respostas()[id]));
  const p = estado.pecas[0];
  assert.ok(p.tipo === 'manifestacao');
  assert.deepEqual(p.alegacoes[0], { pagina: 1, paragrafo: 2, trecho: 'Alega que a entrega não ocorreu.' });
  assert.equal(estado.caso.documentos.at(-1)?.paginas[0], primeira.texto);
});
