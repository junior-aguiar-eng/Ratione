import { before, after, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import type { PGlite } from '@electric-sql/pglite';
import { como, criarBanco, criarUsuario } from './harness';

const gravar = 'select public.gravar_versao_autos($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) as expira';
const abrir = 'select public.abrir_versao_autos($1,$2,$3) as conteudo';
const apagar = 'select public.apagar_autos($1,$2) as total';
const limpar = 'select public.limpar_autos_vencidos(100) as total';
const listar = 'select autos_id, versao, pasta_id, expira_em from public.autos_versoes';

describe('Autos · duas contas sintéticas em PGlite', () => {
  let db: PGlite;
  let a: string;
  let b: string;
  const servico = <T>(sql: string, args: unknown[] = []) => db.transaction(async tx => {
    await tx.exec('set local role service_role');
    return (await tx.query<T>(sql, args)).rows[0];
  });
  async function origens(usuario: string) {
    const inserir = async (sql: string) => (await db.query<{ id: string }>(sql + ' returning id', [usuario])).rows[0].id;
    const pasta = await inserir("insert into public.casos(usuario_id,nome) values ($1,'Simulação')");
    const item = await inserir("insert into public.itens_salvos(usuario_id,modulo,tipo,titulo) values ($1,'TeseMap','tese','Simulação')");
    const doc = await inserir(`insert into public.documentos(usuario_id,tipo,tamanho_bytes,caminho,expira_em)
      values ($1,'txt',200,gen_random_uuid()::text,now()+interval '4 days')`);
    const analise = await inserir(`insert into public.analises_salvas(usuario_id,caminho,tamanho_bytes,expira_em)
      values ($1,gen_random_uuid()::text,100,now()+interval '3 days')`);
    return { pasta, item, doc, analise };
  }
  type Origens = Awaited<ReturnType<typeof origens>>;
  let fontesA: Origens;
  let fontesB: Origens;
  const parametros = (usuario: string, id: string, f: Origens, versao = 1) =>
    [usuario, id, versao, f.pasta, 7, true, Buffer.alloc(96, 1), [f.doc], [f.analise], [f.item]];
  const ler = async (usuario: string, id: string, v = 1) =>
    (await servico<{ conteudo: Uint8Array | null }>(abrir, [usuario, id, v])).conteudo;
  const gravarPara = (usuario: string, id: string, f: Origens, versao = 1) =>
    servico<{ expira: Date }>(gravar, parametros(usuario, id, f, versao));
  const visiveis = async (usuario: string) => (await como(db, usuario, tx =>
    tx.query<{ autos_id: string; pasta_id: string | null }>(listar))).rows;

  before(async () => {
    db = await criarBanco();
    a = await criarUsuario(db, 'autos-a@example.test');
    b = await criarUsuario(db, 'autos-b@example.test');
    fontesA = await origens(a);
    fontesB = await origens(b);
  });
  after(async () => { await db?.close(); });

  it('o dono vê só metadados, sem conteúdo, escrita direta ou acesso de visitante', async () => {
    const id = randomUUID();
    await gravarPara(a, id, fontesA);
    assert.ok((await visiveis(a)).some(r => r.autos_id === id));
    assert.equal((await visiveis(b)).length, 0);
    assert.equal(await ler(b, id), null);
    assert.equal((await servico<{ total: number }>(apagar, [b, id])).total, 0);
    assert.ok(await ler(a, id));
    await assert.rejects(como(db, null, tx => tx.query(listar)), /permission denied/);
    for (const sql of ['select conteudo from public.autos_versoes', 'select * from public.autos_referencias',
      'delete from public.autos_versoes', 'update public.autos_versoes set versao=2', limpar]) {
      await assert.rejects(como(db, a, tx => tx.query(sql)), /permission denied/);
    }
    await assert.rejects(como(db, a, tx => tx.query(gravar, parametros(a, id, fontesA, 2))), /permission denied/);
    await assert.rejects(como(db, a, tx => tx.query(abrir, [a, id, 1])), /permission denied/);
  });

  it('recusa pasta, documento, análise ou item de outro dono e reverte o lote inteiro', async () => {
    for (const campo of ['pasta', 'doc', 'analise', 'item'] as const) {
      const id = randomUUID();
      await assert.rejects(gravarPara(a, id, { ...fontesA, [campo]: fontesB[campo] }), /vínculo|foreign key/);
      assert.equal(await ler(a, id), null);
    }
    const id = randomUUID();
    const args = parametros(a, id, fontesA);
    args[7] = [fontesA.doc, fontesB.doc];
    await assert.rejects(servico(gravar, args), /vínculo|foreign key/);
    assert.equal(await ler(a, id), null);
  });

  it('suspensão impede leitura, gravação e alteração até reativar', async () => {
    const id = randomUUID();
    await gravarPara(b, id, fontesB);
    await db.query("update auth.users set banned_until=now()+interval '1 day' where id=$1", [b]);
    try {
      assert.deepEqual(await visiveis(b), []);
      assert.equal(await ler(b, id), null);
      await assert.rejects(gravarPara(b, id, fontesB, 2), /conta/);
      assert.equal((await servico<{ total: number }>(apagar, [b, id])).total, 0);
    } finally {
      await db.query('update auth.users set banned_until=null where id=$1', [b]);
    }
    assert.ok(await ler(b, id));
  });

  it('exige confirmação por versão, prazo curto e versão sequencial sem sobrescrever', async () => {
    const id = randomUUID();
    await gravarPara(a, id, fontesA);
    await assert.rejects(gravarPara(a, id, fontesA), /versão/);
    await assert.rejects(gravarPara(a, id, fontesA, 3), /versão/);
    const args = parametros(a, id, fontesA, 2);
    args[5] = false;
    await assert.rejects(servico(gravar, args), /confirmação/);
    args[5] = true;
    args[4] = 8;
    await assert.rejects(servico(gravar, args), /prazo/);
    await gravarPara(a, id, fontesA, 2);
    assert.ok(await ler(a, id, 2));
    assert.equal((await servico<{ total: number }>(apagar, [a, id])).total, 2);
    assert.equal(await ler(a, id), null);
    assert.equal((await db.query('select id from public.documentos where id=$1', [fontesA.doc])).rows.length, 1);
  });

  it('excluir pasta e item só desfaz vínculos. Excluir a análise elimina a versão dependente', async () => {
    const f = await origens(a);
    const id = randomUUID();
    const { expira } = await gravarPara(a, id, f);
    const prazo = await db.query<{ expira_em: Date }>('select expira_em from public.analises_salvas where id=$1', [f.analise]);
    assert.deepEqual(expira, prazo.rows[0].expira_em);
    await como(db, a, tx => tx.query('delete from public.casos where id=$1', [f.pasta]));
    await como(db, a, tx => tx.query('delete from public.itens_salvos where id=$1', [f.item]));
    assert.equal((await visiveis(a)).find(r => r.autos_id === id)?.pasta_id, null);
    assert.ok(await ler(a, id));
    await db.query('delete from public.analises_salvas where id=$1', [f.analise]);
    assert.equal(await ler(a, id), null);
    assert.equal((await db.query('select * from public.autos_referencias where autos_id=$1', [id])).rows.length, 0);
  });

  it('a exclusão de uma entre várias fontes apaga o derivado sem apagar o outro original', async () => {
    const f = await origens(a);
    const id = randomUUID();
    const args = parametros(a, id, f);
    args[7] = [f.doc, fontesA.doc];
    await servico(gravar, args);
    await db.query('delete from public.documentos where id=$1', [f.doc]);
    assert.equal(await ler(a, id), null);
    assert.equal((await db.query('select id from public.documentos where id=$1', [fontesA.doc])).rows.length, 1);
  });

  it('vencimento bloqueia imediatamente, e falha parcial da faxina permite nova tentativa', async () => {
    const f = await origens(b);
    const id = randomUUID();
    await gravarPara(b, id, f);
    await gravarPara(b, id, f, 2);
    await db.query(`update public.documentos set criado_em=now()-interval '2 days',
      expira_em=now()-interval '1 day' where id=$1`, [f.doc]);
    assert.equal(await ler(b, id), null);
    assert.ok(!(await visiveis(b)).some(r => r.autos_id === id));
    await assert.rejects(gravarPara(b, randomUUID(), f), /vencid/);
    await db.exec(`create function falhar_na_faxina() returns trigger language plpgsql as $$
      begin if old.versao=2 then raise exception 'falha simulada'; end if; return old; end $$;
      create trigger falha_local before delete on public.autos_versoes for each row execute function falhar_na_faxina();`);
    const contar = async () => (await db.query('select versao from public.autos_versoes where autos_id=$1', [id])).rows.length;
    await assert.rejects(servico(limpar), /falha simulada/);
    assert.equal(await contar(), 2);
    assert.equal(await ler(b, id, 2), null);
    await db.exec('drop trigger falha_local on public.autos_versoes');
    assert.equal((await servico<{ total: number }>(limpar)).total, 2);
    assert.equal(await contar(), 0);
    assert.equal((await servico<{ total: number }>(limpar)).total, 0);
  });

  it('a limpeza da versão mais recente não torna seu número reutilizável', async () => {
    const id = randomUUID();
    const f = await origens(b);
    await gravarPara(b, id, fontesB);
    await gravarPara(b, id, f, 2);
    await db.query('delete from public.documentos where id=$1', [f.doc]);
    assert.equal(await ler(b, id, 2), null);
    await assert.rejects(gravarPara(b, id, fontesB, 2), /versão/);
    await gravarPara(b, id, fontesB, 3);
    assert.ok(await ler(b, id, 3));
    assert.equal(await ler(b, id, 2), null);
    await servico(apagar, [b, id]);
    assert.equal((await db.query('select 1 from public.autos_sequencias where autos_id=$1', [id])).rows.length, 0);
  });

  it('excluir a conta remove versões e referências em cascata sem afetar a outra', async () => {
    const id = randomUUID();
    await gravarPara(b, id, fontesB);
    await db.query('delete from auth.users where id=$1', [a]);
    for (const tabela of ['autos_versoes', 'autos_referencias', 'autos_sequencias']) {
      assert.equal((await db.query('select 1 from public.' + tabela + ' where usuario_id=$1', [a])).rows.length, 0);
    }
    assert.ok(await ler(b, id));
  });
});
