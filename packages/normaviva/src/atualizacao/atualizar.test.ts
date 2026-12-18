import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { compararHtml, diferencasDoHtml } from './comparar';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { avaliarNorma, comFilaExclusiva, conferirVersoes, exigirComparacao, identificarComparacao } from './atualizar';
import type { EntradaManifesto } from '../coleta/coletar';

const pagina = (corpo: string, rodape = 'v1') => `<html><body><p>Menu ${rodape}</p>${corpo}</body></html>`;

const BASE = pagina(
  '<p>Art. 1º Texto original.</p><p>Art. 2º Segundo. (Redação dada pela Lei nº 1, de 2000)</p><p>Art. 3º Terceiro.</p>'
);

describe('Comparação de leituras (F3-06)', () => {
  it('não esconde o ato quando o texto também mudou ou chegou já revogado', () => {
    const depois = pagina('<p>Art. 1º Novo. (Redação dada pela Lei nº 9, de 2025)</p><p>Art. 2º (Revogado pela Lei nº 9, de 2025)</p>');
    const dif = diferencasDoHtml(pagina('<p>Art. 1º Anterior. (Incluído pela Lei nº 8, de 2019)</p>'), depois);
    assert.equal(dif.length, 2);
    assert.match(dif[0].antes!, /Anterior.*Lei nº 8/s);
    assert.match(dif[0].depois!, /Novo.*Lei nº 9/s);
    assert.equal(dif[1].revogadoDepois, true);
    assert.match(dif[1].depois!, /Revogado pela Lei nº 9/);
  });
  it('destaca ausências e revogações mesmo quando as inclusões já encheriam a amostra', () => {
    const depois = pagina('<p>Art. 1º Texto original.</p><p>Art. 1º-A Novo.</p><p>Art. 1º-B Novo.</p><p>Art. 2º (Revogado pela Lei nº 3, de 2026)</p>');
    const resumo = compararHtml(BASE, depois, 2);
    assert.deepEqual(resumo.amostra.map(m => m.tipo), ['removido', 'revogado']);
    assert.equal(resumo.novos, 2);
  });

  it('mostra a mudança na continuação mesmo quando o início do texto é idêntico', () => {
    const inicio = '<p>Art. 1º ' + 'texto '.repeat(60) + '</p>';
    const antes = pagina(inicio + '<p>Primeira continuação.</p>');
    const depois = pagina(inicio + '<p>Segunda continuação.</p>');
    const [m] = diferencasDoHtml(antes, depois);
    assert.match(m.antes!, /Primeira continuação/);
    assert.match(m.depois!, /Segunda continuação/);
    const [previa] = compararHtml(antes, depois).amostra;
    assert.notEqual(previa.antes, previa.depois);
    assert.ok(previa.antes!.length <= 200);
  });
  it('só a página mudou (menu, rodapé): natureza so_pagina, nada na lista de mudanças', () => {
    const r = compararHtml(BASE, pagina('<p>Art. 1º Texto original.</p><p>Art. 2º Segundo. (Redação dada pela Lei nº 1, de 2000)</p><p>Art. 3º Terceiro.</p>', 'v2'));
    assert.strictEqual(r.natureza, 'so_pagina');
    assert.strictEqual(r.amostra.length, 0);
  });

  it('dispositivo novo, texto alterado e anotação nova', () => {
    const depois = pagina(
      '<p>Art. 1º Texto alterado.</p><p>Art. 2º Segundo. (Redação dada pela Lei nº 9, de 2024)</p><p>Art. 3º Terceiro.</p><p>Art. 4º Quarto. (Incluído pela Lei nº 9, de 2024)</p>'
    );
    const r = compararHtml(BASE, depois);
    assert.strictEqual(r.natureza, 'texto_de_lei');
    assert.deepStrictEqual([r.novos, r.textoAlterado, r.anotacaoAlterada, r.removidos], [1, 1, 1, 0]);
    assert.deepStrictEqual(r.amostra.map(m => `${m.tipo}:${m.rotulo}`).sort(), ['anotacao_alterada:art. 2º', 'novo:art. 4º', 'texto_alterado:art. 1º']);
  });

  it('dispositivo que passa a revogado e dispositivo removido', () => {
    const depois = pagina('<p>Art. 1º Texto original.</p><p>Art. 2º (Revogado pela Lei nº 9, de 2024)</p>');
    const r = compararHtml(BASE, depois);
    assert.strictEqual(r.revogados, 1);
    assert.strictEqual(r.removidos, 1);
    assert.ok(r.amostra.some(m => m.tipo === 'removido' && m.rotulo === 'art. 3º'));
  });
});

describe('Decisão da atualização (F3-06)', () => {
  it('impede gravação simultânea, mantém o bloqueio do titular e libera após erro', async t => {
    const pasta = mkdtempSync(join(tmpdir(), 'normaviva-fila-'));
    t.after(() => rmSync(pasta, { recursive: true, force: true }));
    const executar = () => comFilaExclusiva(pasta, () => 2);
    await assert.rejects(comFilaExclusiva(pasta, async () => {
      await assert.rejects(executar(), /em uso/);
      await assert.rejects(executar(), /em uso/);
      throw Error('leitura interrompida');
    }), /leitura interrompida/);
    assert.equal(await executar(), 2);
    assert.equal(await executar(), 2);
  });
  const anterior: EntradaManifesto = { id: 'LEI-1-2000', nome: 'Lei 1', url: 'u', tipoPagina: 'compilada', titulo: 't', charset: 'utf-8', bytes: 10, sha256: 'a'.repeat(64), lidoEm: '2026-10-19', arquivo: 'LEI-1-2000.html.gz' };

  it('mesmo SHA-256: sem mudança, nada na fila', () => {
    const r = avaliarNorma(anterior, BASE, { ...anterior }, Buffer.from(BASE), '2026-10-20');
    assert.strictEqual(r.resultado, 'sem_mudanca');
  });

  it('confere os dois arquivos e o manifesto antes de revisar uma versão da fila', () => {
    const hash = (s: string) => createHash('sha256').update(s).digest('hex');
    const depois = pagina('<p>Art. 1º Alterado.</p>');
    const antiga = { ...anterior, sha256: hash(BASE) };
    const nova = { ...antiga, sha256: hash(depois) };
    const r = avaliarNorma(antiga, BASE, nova, Buffer.from(depois), '2026-10-20');
    assert.equal(r.resultado, 'mudou');
    const leitura = (a: string, b: string, manifesto = antiga, item = r.item) =>
      conferirVersoes(item, manifesto, Buffer.from(a), Buffer.from(b));
    const dif = leitura(BASE, depois);
    assert.equal(dif.length, 3);
    assert.equal(dif.filter(d => d.tipo === 'removido').length, 2);
    assert.throws(() => leitura(BASE + 'x', depois), /diverge/);
    assert.throws(() => leitura(BASE, depois + 'x'), /diverge/);
    assert.throws(() => leitura(BASE, depois, nova), /diverge/);
    assert.throws(() => leitura(BASE, depois, antiga, { ...r.item, entradaNova: antiga }), /diverge/);
    const versao = identificarComparacao(r.item);
    assert.doesNotThrow(() => exigirComparacao(r.item, versao));
    assert.throws(() => exigirComparacao(r.item, undefined), /comparar/);
    assert.throws(() => exigirComparacao({ ...r.item, shaNovo: hash('outra') }, versao), /comparar/);
    assert.throws(() => exigirComparacao({ ...r.item, shaAntigo: hash('outra') }, versao), /comparar/);
  });

  it('SHA-256 diferente mas texto igual (parte volátil da página): so_pagina, não entra na fila', () => {
    const r = avaliarNorma(anterior, BASE, { ...anterior, sha256: 'c'.repeat(64) }, Buffer.from(pagina('<p>Art. 1º Texto original.</p><p>Art. 2º Segundo. (Redação dada pela Lei nº 1, de 2000)</p><p>Art. 3º Terceiro.</p>', 'v9'), 'utf8'), '2026-10-20');
    assert.strictEqual(r.resultado, 'so_pagina');
  });

  it('SHA-256 diferente com texto alterado: entra na fila como pendente, com o resumo', () => {
    const novoHtml = pagina('<p>Art. 1º Texto alterado.</p><p>Art. 2º Segundo.</p><p>Art. 3º Terceiro.</p>');
    const r = avaliarNorma(anterior, BASE, { ...anterior, sha256: 'b'.repeat(64), bytes: 99 }, Buffer.from(novoHtml, 'utf8'), '2026-10-20');
    assert.strictEqual(r.resultado, 'mudou');
    if (r.resultado !== 'mudou') return;
    assert.strictEqual(r.item.status, 'pendente');
    assert.strictEqual(r.item.detectadoEm, '2026-10-20');
    assert.strictEqual(r.item.shaAntigo, anterior.sha256);
    assert.strictEqual(r.item.resumo.natureza, 'texto_de_lei');
    assert.ok(r.item.resumo.textoAlterado >= 1);
  });
});
