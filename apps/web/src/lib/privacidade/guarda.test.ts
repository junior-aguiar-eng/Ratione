import { test } from 'node:test';
import assert from 'node:assert/strict';
import { avisoArquivo, avisoAnalise, avisoAutos, confirmacaoValida, reciboDeCiencia } from './avisos';
import { limparGuardas, resumirGuardas } from './guarda';

test('a confirmação vale só para a finalidade, a versão dos autos e o prazo mostrado', () => {
  const arquivo = avisoArquivo(7);
  const v1 = avisoAutos('c2ef4d41-f9f7-4b15-b1d6-65476d975811', 1, 7);
  const v2 = avisoAutos(v1.autosId, 2, 7);
  assert.equal(confirmacaoValida(null, arquivo), false);
  assert.equal(confirmacaoValida(reciboDeCiencia(arquivo), arquivo), true);
  assert.equal(confirmacaoValida(reciboDeCiencia(arquivo), avisoArquivo(2)), false);
  assert.equal(confirmacaoValida(reciboDeCiencia(arquivo), v1), false);
  assert.equal(confirmacaoValida(reciboDeCiencia(v1), v2), false);
  assert.equal(confirmacaoValida(reciboDeCiencia(v1), avisoAutos(v1.autosId, 1, 1)), false);
  assert.equal(confirmacaoValida(reciboDeCiencia(avisoAnalise('30d')), avisoAnalise('sempre')), false);
  assert.throws(() => avisoArquivo(8));
  assert.throws(() => avisoAutos(v1.autosId, 1, 0));
  assert.match(arquivo.texto, /7 dias/);
  assert.match(avisoAnalise('sempre').texto, /até.*excluir/i);
});

test('a limpeza de vencidos do Autos continua mesmo se a de arquivos falhar e retorna falha para nova tentativa', async () => {
  const chamadas: string[] = [];
  await assert.rejects(limparGuardas({
    documentos: async () => { chamadas.push('arquivo'); throw new Error('falha'); },
    analises: async () => { chamadas.push('analise'); return 0; },
    autos: async () => { chamadas.push('autos'); return 2; }
  }), /incompleta/);
  assert.deepEqual(chamadas.sort(), ['analise', 'arquivo', 'autos']);
  assert.deepEqual(await limparGuardas({ documentos: async () => 1, analises: async () => 2, autos: async () => 0 }),
    { apagados: 1, analisesApagadas: 2, versoesApagadas: 0 });
});

test('o inventário reúne versões e ignora conteúdo, caminhos, rótulos e versões vencidas', () => {
  const sigilo = 'NOME-RESERVADO';
  const linha = { criado_em: '2026-12-17T00:00:00Z', expira_em: '2026-12-24T00:00:00Z',
    caminho: sigilo, conteudo: sigilo, rotulo: sigilo };
  const dados = resumirGuardas(
    [{ ...linha, id: 'd', tipo: 'pdf' }],
    [{ ...linha, id: 'a', expira_em: null }],
    [{ ...linha, autos_id: 'caso', versao: 1 }, { ...linha, autos_id: 'caso', versao: 2 },
      { ...linha, autos_id: 'anterior', versao: 1, expira_em: '2026-12-17T01:00:00Z' }],
    Date.parse('2026-12-18T00:00:00Z')
  );
  assert.equal(dados.length, 3);
  assert.ok(!JSON.stringify(dados).includes(sigilo));
  assert.equal(dados.find(i => i.tipo === 'autos')?.versoes, 2);
  assert.equal(dados.find(i => i.tipo === 'analises-salvas')?.expiraEm, null);
});

test('a limpeza não para quando uma das três rotinas lança erro síncrono', async () => {
  const executadas: string[] = [];
  await assert.rejects(limparGuardas({
    documentos: () => { throw new Error('indisponível'); },
    analises: async () => { executadas.push('analises'); return 0; },
    autos: async () => { executadas.push('autos'); return 0; }
  }), /incompleta/);
  assert.deepEqual(executadas, ['analises', 'autos']);
});

test('a apresentação de cada confirmação começa desmarcada, sem envio automático', async () => {
  const { createElement } = await import('react');
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { ConfirmarGuarda } = await import('../../components/ConfirmarGuarda');
  for (const aviso of [avisoArquivo(7), avisoAnalise('30d'), avisoAutos('728080ec-31a6-4475-99ff-ac9a36af6f97', 2, 1)]) {
    const html = renderToStaticMarkup(createElement(ConfirmarGuarda, { aviso, confirmar: () => assert.fail() }));
    assert.match(html, /type="checkbox"/);
    assert.doesNotMatch(html, / checked/);
    assert.match(html, /disabled/);
    assert.ok(html.includes(aviso.texto));
  }
});

test('o descarte de autos recusa origem externa e identificador inválido antes de consultar dados', async () => {
  const { DELETE } = await import('../../app/api/autos/[id]/route');
  const url = 'https://exemplo.test/api/autos/invalido';
  const params = Promise.resolve({ id: 'invalido' });
  const solicitar = (origin: string) => DELETE(new Request(url, { method: 'DELETE', headers: { origin } }), { params });
  assert.equal((await solicitar('https://outro.test')).status, 403);
  assert.equal((await solicitar('https://exemplo.test')).status, 404);
});
