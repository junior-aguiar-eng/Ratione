import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { randomBytes, randomUUID } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { aplicarLote } from '@ratione/autos';
import { prepararTrechoDaDecisao } from '../../../src/lib/argumenta/extracao';
import { avaliarCaso, type Gabarito } from '../../../src/lib/autos/aceite';
import { FilaAutos, type PedidoLocal, type ResponderLocal } from '../../../src/lib/autos/operacao';
import type { Recorte } from '../../../src/lib/autos/pecas';
import { avisoAutos, avisoOriginalAutos } from '../../../src/lib/autos/persistencia';
import { criarSessaoExtracao, extrairDocumento, type ResultadoExtracao } from '../../../src/lib/documentos/extrair';
import { lerLocalmente } from '../../../src/lib/documentos/leitorLocal';
import { bancoLocal } from './bancoLocal';
import { loteDeAceite, responderConsorcio } from './lote';

type Cenario = 'texto' | 100 | 500 | 1000;
export const ambiente: Readonly<Record<string, string | undefined>> = Object.freeze({
  NODE_ENV: 'test', AUTOS_OPERACAO_SIMULADA: 'sim'
});
const venv = join(__dirname, '../../../../../scratch/f903/venv',
  process.platform === 'win32' ? 'Scripts/python.exe' : 'bin/python');
const python = existsSync(venv) ? venv : 'python';

function gerar(cenario: Cenario) {
  if (cenario === 'texto') return {
    volume: readFileSync(join(__dirname, 'volume.txt')), recurso: readFileSync(join(__dirname, 'recurso.txt'))
  };
  const saida = execFileSync(python, ['-I', '-B', join(__dirname, 'processo.py'), String(cenario)],
    { windowsHide: true, maxBuffer: 16 * 1024 * 1024 });
  const pdfs = JSON.parse(saida.toString());
  return { volume: Buffer.from(pdfs.volume, 'base64'), recurso: Buffer.from(pdfs.recurso, 'base64'),
    defesa: Buffer.from(pdfs.defesa, 'base64') };
}

const responder: ResponderLocal = (doc, tarefa, mensagem) => {
  assert.doesNotMatch(mensagem, /Grupo Azul|Grupo Verde/);
  if (doc !== 'defesa') return responderConsorcio(doc, tarefa, mensagem);
  assert.equal(tarefa, 'autos-manifestacao');
  const provasIndicadas = [{ paragrafo: 4, trecho: 'Indica o recibo como prova.' }];
  const linhas = mensagem.split('\n');
  for (const linha of linhas) {
    const ref = /^§(\d+)\. (.+)$/.exec(linha);
    if (ref && (ref[2] === 'ANEXO AZUL 23' || linha === linhas.at(-1))) {
      provasIndicadas.push({ paragrafo: Number(ref[1]), trecho: ref[2] });
    }
  }
  return {
    autoria: { paragrafo: 1, trecho: '[PARTE_1] apresenta defesa.' },
    alegacoes: [{ paragrafo: 2, trecho: 'Alega que houve entrega.' }],
    pedidos: [{ paragrafo: 3, trecho: 'Requer a rejeição do pedido.' }],
    provasIndicadas
  };
};

function conferirDefesa(r: ResultadoExtracao, g: Gabarito) {
  const recortes: Recorte[] = [];
  for (let n = 1; n <= r.total; n += 50) {
    const id = n === 1 ? 'contestacao' : 'complemento-' + n;
    recortes.push({ id, tipo: 'manifestacao', feitoId: 'v1', autorId: 're', inicio: n,
      pedidos: ['p1'], datas: { assinatura: '2026-01-02' } });
    g.pedidos.push([id, 'p1']);
    g.referencias.push(
      [id, 'defesa', 1, n, 1, 'Grupo Verde apresenta defesa.', 'autoria', null],
      [id, 'defesa', 1, n, 2, 'Alega que houve entrega.', 'alegacao', null],
      [id, 'defesa', 1, n, 3, 'Requer a rejeição do pedido.', 'pedido', 'p1'],
      [id, 'defesa', 1, n, 4, 'Indica o recibo como prova.', 'prova', null]
    );
    // A primeira página tem quatro parágrafos. As demais têm 16, salvo a imagem com uma linha.
    const ultima = Math.min(n + 49, r.total);
    if (n === 1) g.referencias.push([id, 'defesa', 1, 23, 341, 'ANEXO AZUL 23', 'prova', null]);
    g.referencias.push([id, 'defesa', 1, ultima, 4 + 16 * (ultima - n) - (n === 1 ? 15 : 0),
      'Anexo ' + ultima + ', item 16. Registro de movimentação da carta no livro de entregas.', 'prova', null]);
  }
  assert.deepEqual(r.marcadores.map(m => m.pagina), recortes.map(c => c.inicio));
  for (const p of r.paginas) {
    if (p.numero === 23) {
      assert.equal(p.metodo, 'ocr');
      assert.equal(p.texto.trim(), 'ANEXO AZUL 23');
    } else if (p.numero % 50 !== 1) {
      for (let i = 1; i <= 16; i++) assert.ok(p.texto.includes('Anexo ' + p.numero + ', item ' + i + '.'));
    }
  }
  assert.match(r.paginas[23].avisos.join(), /mista/);
  return recortes;
}

async function devolverParcial(pedido: PedidoLocal, bytes: Buffer) {
  const sessao = criarSessaoExtracao(lerLocalmente({ python }));
  try {
    const extracao = await extrairDocumento({ sessao, bytes, versao: 1 });
    assert.equal(extracao.paginas[22].metodo, 'imagem');
    const fila = new FilaAutos(ambiente);
    const id = fila.enfileirar({ ...pedido, documentos: pedido.documentos.map(d =>
      d.documentoId === 'defesa' ? { ...d, extracao } : d) });
    await fila.executar(responder);
    const r = fila.consultar(pedido.dono, id)!;
    assert.equal(r.motivo, 'paginas_sem_leitura');
    assert.equal(r.semLeitura, 1);
    assert.equal(r.chamadas, 0);
    assert.equal(r.vinculo, undefined);
    assert.deepEqual(r.movimentos, ['reserva', 'estorno']);
    return r.movimentos.filter(m => m === 'estorno').length;
  } finally {
    sessao.limpar();
  }
}

export async function homologarAutos(cenario: Cenario) {
  if (!['texto', 100, 500, 1000].includes(cenario)) throw new Error('Cenário não autorizado.');
  const arquivos = gerar(cenario);
  const [{ pedido, gabarito }] = await loteDeAceite();
  const local = await bancoLocal();
  const { a, b, dono, outro } = local;
  const sessao = criarSessaoExtracao(lerLocalmente({ python, ocr: 'eng' }));
  try {
    await local.conferirLimites();
    pedido.dono = a;
    const origens: { documentoId: string; versao: number; originalId: string }[] = [];
    async function guardar(documentoId: string, dados: Buffer) {
      const original = await local.original(dados);
      origens.push({ documentoId, versao: 1, originalId: original.id });
      return original;
    }
    const indice = await guardar('indice', Buffer.from(pedido.base.caso.documentos[0].paginas[0]));
    const [principal, recurso] = pedido.documentos;
    const volume = await guardar('volume', arquivos.volume);
    const acordao = await guardar('recurso', arquivos.recurso);
    principal.extracao = await extrairDocumento({ sessao, bytes: volume.bytes, versao: 1 });
    recurso.extracao = await extrairDocumento({ sessao, bytes: acordao.bytes, versao: 1 });
    const trecho = prepararTrechoDaDecisao(principal.extracao, 2, 3);
    assert.equal(trecho.ancoras.at(-1)?.pagina, 3);
    let estornoParcial = 0;
    if (arquivos.defesa) {
      const defesa = await guardar('defesa', arquivos.defesa);
      const extracao = await extrairDocumento({ sessao, bytes: defesa.bytes, versao: 1 });
      const recortes = conferirDefesa(extracao, gabarito);
      pedido.base.caso = aplicarLote(pedido.base.caso, { casoId: pedido.base.caso.id,
        participantes: [{ id: 're', papel: 'Requerida', apoio: { excertos: ['cadastro'] } }] });
      pedido.documentos.splice(1, 0, { documentoId: 'defesa', extracao, recortes, nomesExtras: ['Grupo Verde'] });
      estornoParcial = await devolverParcial(pedido, defesa.bytes);
    }
    const fila = new FilaAutos(ambiente, 1);
    const id = fila.enfileirar(pedido);
    await fila.passo(responder);
    assert.equal(fila.consultar(a, id)?.estado, 'em_analise');
    const chaveFila = randomBytes(32);
    const imagem = fila.exportar(chaveFila);
    fila.encerrarSimulacao();
    assert.throws(() => FilaAutos.retomar(ambiente, imagem, randomBytes(32)), /inválida/);
    const retomada = FilaAutos.retomar(ambiente, imagem, chaveFila);
    imagem.fill(0);
    chaveFila.fill(0);
    assert.equal(retomada.enfileirar(pedido), id);
    await retomada.executar(responder);
    const resumo = retomada.consultar(a, id)!;
    assert.equal(resumo.estado, 'disponivel', resumo.motivo);
    assert.equal(resumo.documentos, origens.length - 1);
    const estado = retomada.abrir(a, resumo.vinculo!)!;
    assert.ok(estado);
    const autosId = randomUUID();
    const entrada = { autosId, versao: 1, dias: 7, conteudo: { estado, origens, notas: 'NOTA-LOCAL' } };
    const incorreto = await dono.salvar({ ...entrada, confirmacao: { ...avisoOriginalAutos(7), aceito: true } });
    assert.equal(incorreto.ok, false);
    const salvar = { ...entrada, confirmacao: { ...avisoAutos(autosId, 1, 7), aceito: true } };
    assert.equal((await outro.salvar(salvar)).ok, false);
    const salvo = await dono.salvar(salvar);
    assert.ok(salvo.ok);
    assert.equal(salvo.expiraEm, indice.expiraEm);
    const bytesCifrados = await local.reiniciar(autosId);
    const itens = await local.listar(a);
    assert.equal(itens.length, 1);
    assert.equal(itens[0].expiraEm, salvo.expiraEm);
    const leitura = await dono.abrir(autosId, 1);
    assert.ok(leitura.ok);
    assert.equal(leitura.conteudo.notas, 'NOTA-LOCAL');
    assert.deepEqual(leitura.conteudo.estado.caso.documentos, estado.caso.documentos);
    const vazamento = !!retomada.consultar(b, id) || !!retomada.abrir(b, resumo.vinculo!) || (await outro.abrir(autosId, 1)).ok;
    const avaliacao = avaliarCaso({ gabarito, resumo, resultado: leitura.conteudo.estado, vazamento });
    assert.equal(avaliacao.bloqueado, false);
    assert.equal(retomada.consumo(a), 1);
    retomada.encerrarSimulacao();
    assert.equal(retomada.abrir(a, resumo.vinculo!), null);
    sessao.limpar();
    const descarte = await local.descartar(autosId, volume.id,
      cenario === 500 ? 'vencimento' : cenario === 1000 ? 'exclusao_autos' : 'exclusao_antecipada');
    const paginas = pedido.documentos.find(d => d.documentoId === 'defesa')?.extracao.paginas ?? [];
    return { ...avaliacao, caso: 'consorcio-' + cenario, bytesCifrados, descarte, estornoParcial,
      ocr: paginas.filter(p => p.metodo === 'ocr').length,
      mistas: paginas.filter(p => p.avisos.some(aviso => aviso.includes('mista'))).length };
  } finally {
    sessao.limpar();
    await local.fechar();
  }
}
