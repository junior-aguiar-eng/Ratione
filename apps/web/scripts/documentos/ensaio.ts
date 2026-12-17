import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { documentoDosAutos } from '../../src/lib/autos/documento';
import { prepararTrechoDaDecisao } from '../../src/lib/argumenta/extracao';
import { criarSessaoExtracao, extrairDocumento } from '../../src/lib/documentos/extrair';
import { lerLocalmente } from '../../src/lib/documentos/leitorLocal';

async function ensaiar() {
  const [python, pasta, modo] = process.argv.slice(2);
  const ler = (nome: string) => readFileSync(join(pasta, nome));
  const leitor = lerLocalmente({
    python, motor: modo === 'docling' ? 'docling' : 'nativo', ocr: modo === 'ocr' ? 'eng' : undefined
  });
  let leituras = 0;
  const sessao = criarSessaoExtracao(entrada => { leituras++; return leitor(entrada); });
  const entrada = { sessao, versao: 1, bytes: ler(modo === 'sem-indice' ? 'sem-indice.pdf' : 'indice.pdf') };
  if (modo === 'formatos') {
    const docx = await extrairDocumento({ ...entrada, bytes: ler('peca.docx') });
    const misto = await extrairDocumento({ ...entrada, bytes: ler('misto.docx') });
    assert.equal(misto.paginas[2].metodo, 'imagem');
    assert.equal(misto.paginas[1].texto.match(/Caixa de texto/g)?.length, 1);
    assert.throws(() => documentoDosAutos(misto, 'doc', ['v1']), /Página 3/);
    assert.deepEqual(docx.paginas.map(p => p.texto), ['DECISÃO', 'Pedido simulado.\n\nÚltima célula.']);
    const txt = await extrairDocumento({ ...entrada, bytes: ler('peca.txt') });
    assert.deepEqual(txt.paginas.map(p => p.texto), ['DECISÃO', 'Texto local.']);
    await assert.rejects(extrairDocumento({ ...entrada, bytes: entrada.bytes.subarray(0, -90) }), /truncado/);
    return { docx: docx.total, txt: txt.total, truncado: 'recusado' };
  }
  if (modo === 'retomada') {
    const controle = new AbortController();
    const retomadas: number[][] = [];
    const teste = criarSessaoExtracao(async function* (pedido) {
      retomadas.push(pedido.prontas);
      for await (const item of leitor(pedido)) {
        yield item;
        if ('numero' in item && item.numero === 3) controle.abort();
      }
    });
    await assert.rejects(extrairDocumento({ ...entrada, sessao: teste, sinal: controle.signal }), { name: 'AbortError' });
    const fim = await extrairDocumento({ ...entrada, sessao: teste });
    assert.deepEqual(retomadas, [[], [1, 2, 3]]);
    assert.equal(fim.paginas.length, 120);
    assert.ok(fim.paginas[119].texto.includes('Item 30 da folha 120.'));
    assert.equal(fim.paginas.filter(p => p.metodo === 'erro').length, 0);
    teste.limpar();
    return { preservadas: 3, retomadas: 117 };
  }

  const r = await extrairDocumento(entrada);
  assert.equal(r.total, 120);
  assert.equal(r.paginas[4].metodo, 'branco');
  const falhas = r.paginas.filter(p => p.metodo === 'erro').map(p => p.numero);
  assert.deepEqual(falhas, []);
  assert.ok(r.paginas[0].posicoes.length > 0);
  for (const p of r.paginas) {
    if ([5, 23, 69].includes(p.numero)) continue;
    assert.ok(p.texto.includes('Folha simulada ' + p.numero + '.'));
    for (let linha = 1; linha <= 30; linha++) {
      assert.ok(p.texto.includes('Item ' + linha + ' da folha ' + p.numero + '. Registro de entrega do bem.'));
    }
  }
  for (const n of [23, 69]) {
    const p = r.paginas[n - 1];
    if (modo === 'ocr') assert.equal(p.texto.trim(), 'ANEXO AZUL ' + n);
    else assert.equal(p.metodo, 'imagem');
  }

  const esperado = [1, 31, 61, 91];
  const inicios = r.marcadores.map(m => m.pagina);
  assert.deepEqual(inicios, modo === 'sem-indice' ? [] : esperado);
  const decisao = prepararTrechoDaDecisao(r, 31, 33);
  assert.equal(decisao.ancoras.at(-1)?.pagina, 33);
  const repetido = await extrairDocumento(entrada);
  if (modo === 'ocr') {
    assert.equal(documentoDosAutos(repetido, 'sim', ['v1', 'v2']).paginas.length, 120);
  } else {
    assert.throws(() => documentoDosAutos(repetido, 'sim', ['v1']), /23/);
  }
  assert.equal(leituras, 1);
  sessao.limpar();
  return {
    legiveis: r.paginas.filter(p => p.texto.trim()).length,
    ocr: r.paginas.filter(p => p.metodo === 'ocr').length,
    iniciosAusentes: esperado.filter(n => !inicios.includes(n)).length,
    iniciosIndevidos: inicios.filter(n => !esperado.includes(n)).length,
    leituras
  };
}

ensaiar().then(resultado => console.log(JSON.stringify(resultado)));
