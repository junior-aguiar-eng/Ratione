import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aplicarLote, validarCaso } from '@ratione/autos';
import { documentoDosAutos } from '../autos/documento';
import { prepararTrechoDaDecisao } from '../argumenta/extracao';
import { criarSessaoExtracao, extrairDocumento, type Leitor } from './extrair';
import { LIMITES_DE_DOCUMENTO } from './validar';

const bytes = Buffer.from('%PDF-1.7\nsimulado');
const cabecalho = { total: 3, marcadores: [{ titulo: 'Decisão', pagina: 1 }], avisos: [] };
const pagina = (numero: number, texto: string) => ({
  numero, texto, metodo: 'nativo' as const, avisos: [], posicoes: []
});

test('a mesma versão alimenta Autos e Argumenta e mantém os dois vínculos do anexo', async () => {
  let leituras = 0;
  const sessao = criarSessaoExtracao(async function* () {
    leituras++;
    yield cabecalho;
    yield pagina(3, 'Outra peça.');
    yield pagina(1, 'DECISÃO');
    yield pagina(2, 'Pedido acolhido.');
  });
  const entrada = { bytes, sessao, versao: 2 };
  const [a, b] = await Promise.all([extrairDocumento(entrada), extrairDocumento({ ...entrada, bytes: bytes.slice() })]);
  const c = validarCaso({ id: 'c', titulo: 'Exemplo', versao: 1, feitos: [
    { id: 'v1', titulo: 'Principal', tipo: 'principal' },
    { id: 'v2', titulo: 'Incidente', tipo: 'incidente' }
  ] });
  const importar = (feito: string) => ({ casoId: c.id, documentos: [documentoDosAutos(a, 'anexo', [feito])] });
  const final = aplicarLote(aplicarLote(c, importar('v1')), importar('v2'));
  assert.deepEqual(final.documentos, [{
    id: 'anexo', versao: 2, feitos: ['v1', 'v2'], paginas: ['DECISÃO', 'Pedido acolhido.', 'Outra peça.']
  }]);
  const decisao = prepararTrechoDaDecisao(b, 1, 2);
  assert.deepEqual(decisao.paragrafos, ['DECISÃO', 'Pedido acolhido.']);
  assert.deepEqual(decisao.ancoras, [{ pagina: 1, ordem: 1 }, { pagina: 2, ordem: 2 }]);
  assert.equal(leituras, 1);
  await extrairDocumento(entrada);
  assert.equal(leituras, 1);
  await extrairDocumento({ ...entrada, versao: 3 });
  await extrairDocumento({ ...entrada, bytes: Buffer.concat([bytes, Buffer.from('x')]) });
  assert.equal(leituras, 3);
  sessao.limpar();
  await extrairDocumento(entrada);
  assert.equal(leituras, 4);
});

test('texto UTF-8 conserva páginas lógicas vazias e não junta parágrafos de páginas distintas', async () => {
  const r = await extrairDocumento({ bytes: Buffer.from('Início\f\ffinal.\r\n'), versao: 1 });
  assert.equal(r.paginacao, 'logica');
  assert.deepEqual(r.paginas.map(p => p.texto), ['Início', '', 'final.\r\n']);
  assert.equal(r.paginas[1].metodo, 'branco');
  assert.deepEqual(prepararTrechoDaDecisao(r, 1, 3).paragrafos, ['Início', 'final.']);
  assert.throws(() => prepararTrechoDaDecisao(r, 0, 1), /intervalo/i);
  assert.throws(() => prepararTrechoDaDecisao(r, 1, 4), /intervalo/i);
});

test('imagem sem OCR, branco e marcador ausente têm diagnósticos distintos', async () => {
  const sessao = criarSessaoExtracao(async function* () {
    yield { total: 3, marcadores: [], avisos: [] };
    yield pagina(1, 'Decisão simulada.');
    yield { ...pagina(2, ''), metodo: 'branco' };
    yield { ...pagina(3, ''), metodo: 'imagem', avisos: ['OCR necessário'] };
  });
  const r = await extrairDocumento({ bytes, versao: 1, sessao });
  assert.equal(r.paginacao, 'fisica');
  assert.match(r.avisos.join(' '), /marcadores/);
  assert.equal(r.paginas[1].metodo, 'branco');
  assert.match(r.paginas[2].avisos.join(' '), /OCR/);
  assert.throws(() => prepararTrechoDaDecisao(r, 1, 3), /3/);
  assert.throws(() => documentoDosAutos(r, 'd', ['v1']), /3/);
  assert.deepEqual(prepararTrechoDaDecisao(r, 1, 1).paragrafos, ['Decisão simulada.']);
});

test('saída interrompida conserva o número físico e permite repetir apenas o que falhou', async () => {
  const retomadas: number[][] = [];
  const leitor: Leitor = async function* ({ prontas }) {
    retomadas.push(prontas);
    yield cabecalho;
    if (!prontas.length) {
      yield pagina(1, 'A');
      yield { ...pagina(2, ''), metodo: 'erro', avisos: ['Falha de leitura'] };
      return;
    }
    yield pagina(2, 'B');
    yield pagina(3, 'C');
  };
  const sessao = criarSessaoExtracao(leitor);
  const incompleto = await extrairDocumento({ bytes, versao: 1, sessao });
  assert.deepEqual(incompleto.paginas.map(p => p.metodo), ['nativo', 'erro', 'erro']);
  assert.match(incompleto.paginas[2].avisos.join(' '), /ausente|interrompida/);
  const novo = await extrairDocumento({ bytes, versao: 1, sessao });
  assert.deepEqual(novo.paginas.map(p => p.texto), ['A', 'B', 'C']);
  assert.deepEqual(retomadas, [[], [1]]);
});

test('cancelamento preserva as páginas concluídas sem devolver sucesso parcial', async () => {
  const controle = new AbortController();
  const sessao = criarSessaoExtracao(async function* ({ prontas }) {
    yield cabecalho;
    if (!prontas.length) {
      yield pagina(1, 'Primeira');
      controle.abort();
    } else assert.deepEqual(prontas, [1]);
    yield pagina(2, 'Segunda');
    yield pagina(3, 'Terceira');
  });
  const entrada = { bytes, versao: 1, sessao };
  await assert.rejects(extrairDocumento({ ...entrada, sinal: controle.signal }), { name: 'AbortError' });
  const r = await extrairDocumento(entrada);
  assert.equal(r.paginas[0].texto, 'Primeira');
  assert.equal(r.paginas[2].texto, 'Terceira');
});

test('recusa entrada vazia, versão inválida e arquivo acima do teto antes de chamar o leitor', async () => {
  let chamadas = 0;
  const sessao = criarSessaoExtracao(async function* () { chamadas++; yield cabecalho; });
  await assert.rejects(extrairDocumento({ bytes: Buffer.alloc(0), versao: 1, sessao }), /vazio/);
  await assert.rejects(extrairDocumento({ bytes, versao: 0, sessao }), /versão/);
  await assert.rejects(extrairDocumento({
    bytes: Buffer.alloc(LIMITES_DE_DOCUMENTO.maxBytes + 1), versao: 1, sessao
  }), /10 MB/);
  assert.equal(chamadas, 0);
});

test('um PDF truncado sem contagem confiável falha como documento e pode ser tentado novamente', async () => {
  let leituras = 0;
  const sessao = criarSessaoExtracao(async function* () {
    leituras++;
    throw new Error('PDF truncado');
  });
  for (let i = 0; i < 2; i++) await assert.rejects(extrairDocumento({ bytes, versao: 1, sessao }), /truncado/);
  assert.equal(leituras, 2);
});

test('o teto do Argumenta recusa a peça longa sem cortar o texto dos Autos', async () => {
  const texto = 'A'.repeat(71000) + ' FIM';
  const r = await extrairDocumento({ bytes: Buffer.from(texto), versao: 1 });
  assert.throws(() => prepararTrechoDaDecisao(r, 1, 1), /limite/i);
  assert.equal(documentoDosAutos(r, 'd', ['v1']).paginas[0], texto);
});

test('página repetida ou fora do intervalo não sobrescreve a primeira', async () => {
  for (const n of [1, 4]) {
    const sessao = criarSessaoExtracao(async function* () {
      yield cabecalho;
      yield pagina(1, 'A');
      yield pagina(n, 'B');
    });
    await assert.rejects(extrairDocumento({ bytes, versao: 1, sessao }), /página/i);
  }
});

test('um fluxo inválido não vira sucesso no cache ao repetir o pedido', async () => {
  let chamadas = 0;
  const sessao = criarSessaoExtracao(async function* () {
    chamadas++;
    yield { ...cabecalho, total: 1 };
    yield pagina(1, 'Inicial');
    yield pagina(1, 'Repetida');
  });
  const entrada = { bytes, versao: 1, sessao };
  for (let i = 0; i < 2; i++) await assert.rejects(extrairDocumento(entrada), /repetida/);
  assert.equal(chamadas, 2);
});

test('cancelar uma das duas leituras concorrentes não cancela a outra', async () => {
  const controle = new AbortController();
  let chamadas = 0;
  const sessao = criarSessaoExtracao(async function* () {
    chamadas++;
    yield { ...cabecalho, total: 1 };
    controle.abort();
    yield pagina(1, 'Disponível');
  });
  const entrada = { bytes, versao: 1, sessao };
  const [a, b] = await Promise.allSettled([
    extrairDocumento({ ...entrada, sinal: controle.signal }), extrairDocumento(entrada)
  ]);
  assert.equal(a.status, 'rejected');
  assert.equal(b.status, 'fulfilled');
  assert.equal(chamadas, 1);
});

test('âncoras não mudam após pseudonimizar as duas páginas com a mesma tabela', async () => {
  const r = await extrairDocumento({ bytes: Buffer.from('Grupo Azul entregou.\fGrupo Azul respondeu.'), versao: 1 });
  const d = prepararTrechoDaDecisao(r, 1, 2, ['Grupo Azul']);
  assert.equal(d.substituicoes.length, 1);
  assert.deepEqual(d.paragrafos, ['[PARTE_1] entregou.', '[PARTE_1] respondeu.']);
  assert.deepEqual(d.ancoras.map(a => a.pagina), [1, 2]);
  assert.equal(r.paginas[1].texto, 'Grupo Azul respondeu.');
});

test('uma cópia alterada não desloca a página de origem nem corrompe a sessão', async () => {
  const entrada = { bytes: Buffer.from('Primeira.\fSegunda.'), versao: 1, sessao: criarSessaoExtracao() };
  const r = await extrairDocumento(entrada);
  r.paginas.shift();
  assert.throws(() => documentoDosAutos(r, 'd', ['v1']), /página/i);
  assert.throws(() => prepararTrechoDaDecisao(r, 1, 2), /página/i);
  const original = await extrairDocumento(entrada);
  assert.deepEqual(original.paginas.map(p => p.texto), ['Primeira.', 'Segunda.']);
});

test('um erro de protocolo antes da última página não contamina a retomada', async () => {
  const prontasPorTentativa: number[][] = [];
  const sessao = criarSessaoExtracao(async function* ({ prontas }) {
    prontasPorTentativa.push(prontas);
    yield cabecalho;
    if (prontasPorTentativa.length === 1) {
      yield pagina(1, 'Duvidosa');
      yield pagina(1, 'Contraditória');
      return;
    }
    if (!prontas.includes(1)) yield pagina(1, 'Correta');
    yield pagina(2, 'Segunda');
    yield pagina(3, 'Terceira');
  });
  const pedido = { bytes, versao: 1, sessao };
  await assert.rejects(extrairDocumento(pedido), /repetida/);
  const recuperado = await extrairDocumento(pedido);
  assert.deepEqual(prontasPorTentativa, [[], []]);
  assert.equal(recuperado.paginas[0].texto, 'Correta');
});
