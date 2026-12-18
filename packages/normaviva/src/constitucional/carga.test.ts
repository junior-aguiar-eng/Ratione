import { it } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { criarBanco } from '@ratione/db/harness';
import { linhasDoCorpus, inserirNorma } from '../busca/carga';
import { sqlConstituicao } from './carga';

it('atualização da CF é atômica, repetível e conserva históricos, referências externas e outras normas', async () => {
  const db = await criarBanco();
  try {
    const [cf, outra] = linhasDoCorpus(join(__dirname, '../../corpus'), ['CF-1988', 'LEI-13105-2015'], { comHistorico: true });
    const base = structuredClone(cf);
    base.norma.fonte_sha256 = '1'.repeat(64);
    const id = 'CF-1988|corpo|art. 195, § 25';
    base.dispositivos = base.dispositivos.filter(d => d.id !== id);
    base.versoes = base.versoes.filter(v => v.dispositivo_id !== id);
    base.relacoes = base.relacoes.filter(r => r.origem_id !== id);
    const atualizado = 'CF-1988|corpo|art. 195, § 20';
    base.dispositivos.find(d => d.id === atualizado)!.continuacao = 'Anterior';
    assert.throws(() => sqlConstituicao(base, cf), /27 relações/);
    cf.norma.fonte_sha256 = '2'.repeat(64); // Edição sintética para testar uma única origem preexistente.
    await inserirNorma(db, base);
    await inserirNorma(db, outra);
    const rel = "select id, origem_id, destino_id from relacoes where origem_id like 'LEI-13105-2015|%' order by id";
    const externo = (await db.query(rel)).rows;
    const historico = "select id, hash, conferida_em from versoes_dispositivo where vigente_ate is not null order by id";
    const antes = (await db.query(historico)).rows;
    const conferir = async () => (await db.query("select count(*)::int n from dispositivos where norma_id='CF-1988'")).rows[0];
    await db.query("insert into public.relacoes(origem_id,tipo,origem_dado,validado_por) values ($1,'remete','curado','revisor-teste')", [atualizado]);
    const adulterar = "update public.relacoes set destino_texto=$1 where origem_id=$2 and tipo='incluido_por'";
    await db.query(adulterar, ['outro ato', atualizado]);
    await assert.rejects(db.exec(sqlConstituicao(base, cf)), /Relações de origem divergentes/);
    await db.query(adulterar, [base.relacoes.find(r => r.origem_id === atualizado && r.tipo === 'incluido_por')!.destino_texto, atualizado]);
    const corrompida = structuredClone(cf);
    corrompida.versoes.find(v => v.dispositivo_id === id)!.hash = '0'.repeat(64);
    await assert.rejects(db.exec(sqlConstituicao(base, corrompida)), /Falha na conferência final/);
    assert.deepEqual(await conferir(), { n: base.dispositivos.length });
    const sql = sqlConstituicao(base, cf);
    await db.exec(sql);
    await db.exec(sql);
    assert.deepEqual(await conferir(), { n: cf.dispositivos.length });
    assert.deepEqual((await db.query(rel)).rows, externo);
    assert.deepEqual((await db.query(historico)).rows, antes);
    assert.equal((await db.query<{ n: number }>("select count(*)::int n from relacoes where origem_id like 'CF-1988|%'")).rows[0].n, cf.relacoes.length + 1);
    assert.equal((await db.query("select id from relacoes where origem_id=$1 and origem_dado='curado'", [atualizado])).rows.length, 1);
    await db.query("update public.versoes_dispositivo set vigente_de='2026-10-16' where dispositivo_id='CF-1988|corpo|art. 7º, XV'");
    await assert.rejects(db.exec(sql), /Falha na conferência final/);
    assert.equal((await db.query<{ continuacao: string }>('select continuacao from dispositivos where id=$1', [atualizado])).rows[0].continuacao, '');
    assert.throws(() => sqlConstituicao(cf, base), /ausente/);
    assert.throws(() => sqlConstituicao(outra, cf), /CF-1988/);
  } finally {
    await db.close();
  }
});
