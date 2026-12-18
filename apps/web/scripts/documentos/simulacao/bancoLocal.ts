import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { como, criarBanco, criarUsuario, reabrirBanco } from '@ratione/db/harness';
import { avisoOriginalAutos, persistenciaAutos, type DependenciasAutos } from '../../../src/lib/autos/persistencia';
import { decifrar } from '../../../src/lib/documentos/cifra';
import { apagarDocumento, apagarTodosDoUsuario, dependenciasPadrao, limparVencidos,
  type DependenciasDeDocumentos, type RegistroDeDocumento } from '../../../src/lib/documentos/servico';
import { LIMITES_DE_DOCUMENTO } from '../../../src/lib/documentos/validar';
import { limparGuardas, resumirGuardas } from '../../../src/lib/privacidade/guarda';

export async function bancoLocal() {
  let db = await criarBanco();
  const chave = randomBytes(32);
  const objetos = new Map<string, Buffer>();
  const sql: DependenciasAutos['sql'] = (consulta, args) => db.transaction(async tx => {
    await tx.exec('set local role service_role');
    return (await tx.query(consulta, args)).rows;
  });
  const colunas = `select id, usuario_id as "usuarioId", tipo, tamanho_bytes as "tamanhoBytes",
    caminho, criado_em as "criadoEm", expira_em as "expiraEm" from public.documentos`;
  const arquivos: DependenciasDeDocumentos = {
    ...dependenciasPadrao(), chave: randomBytes(32), retencaoDias: 7,
    armazenamento: {
      gravar: async (caminho, dados) => { objetos.set(caminho, dados); },
      remover: async caminhos => { for (const c of caminhos) objetos.delete(c); }
    },
    banco: {
      inserir: async r => {
        await db.query(`insert into public.documentos(id,usuario_id,tipo,tamanho_bytes,caminho,expira_em)
          values ($1,$2,$3,$4,$5,$6)`, [r.id, r.usuarioId, r.tipo, r.tamanhoBytes, r.caminho, r.expiraEm]);
      },
      doUsuario: async id => (await db.query<RegistroDeDocumento>(colunas + ' where usuario_id=$1', [id])).rows,
      remover: async ids => { await db.query('delete from public.documentos where id=any($1::uuid[])', [ids]); },
      vencidos: async (ate, limite) => (await db.query<RegistroDeDocumento>(
        colunas + ' where expira_em <= $1 limit $2', [ate, limite])).rows
    }
  };
  function cliente(id: string, segredo = chave) {
    return persistenciaAutos({
      sql, simulacao: { chave: segredo, documentos: arquivos },
      sessao: async () => ({
        auth: { getUser: async () => ({ data: { user: { id } }, error: null }) },
        rpc: async () => ({ data: await como(db, id, async tx =>
          (await tx.query<{ ativa: boolean }>('select public.conta_tem_acesso() as ativa')).rows[0].ativa), error: null })
      })
    });
  }

  const a = await criarUsuario(db, 'titular@example.test');
  const b = await criarUsuario(db, 'segunda@example.test');
  const dono = cliente(a);
  const outro = cliente(b);
  const aceite = { ...avisoOriginalAutos(7), aceito: true };
  async function listar(id: string) {
    const linhas = await como(db, id, async tx => (await tx.query<{
      autos_id: string; versao: number; criado_em: Date; expira_em: Date;
    }>('select autos_id, versao, criado_em, expira_em from public.autos_versoes')).rows);
    return resumirGuardas([], [], linhas.map(l => ({
      ...l, criado_em: l.criado_em.toISOString(), expira_em: l.expira_em.toISOString()
    })));
  }
  return {
    a, b, dono, outro, listar,
    fechar: () => db.close(),
    async conferirLimites() {
      const excesso = await dono.guardarOriginal(Buffer.alloc(LIMITES_DE_DOCUMENTO.maxBytes + 1), aceite);
      assert.ok(!excesso.ok && 'status' in excesso && excesso.status === 413);
      for (let n = 0; n < LIMITES_DE_DOCUMENTO.maxPorUsuario; n++) {
        assert.ok((await outro.guardarOriginal(Buffer.from('Arquivo ' + n), aceite)).ok);
      }
      const limite = await outro.guardarOriginal(Buffer.from('Excedente'), aceite);
      assert.ok(!limite.ok && 'status' in limite && limite.status === 429);
      assert.equal(await apagarTodosDoUsuario(b, arquivos), LIMITES_DE_DOCUMENTO.maxPorUsuario);
      assert.equal(objetos.size, 0);
    },
    async original(bytes: Buffer) {
      const antes = objetos.size;
      assert.equal((await dono.guardarOriginal(bytes, { ...aceite, aceito: false })).ok, false);
      assert.equal(objetos.size, antes);
      const r = await dono.guardarOriginal(bytes, aceite);
      assert.ok(r.ok);
      const id = r.documento.id;
      const caminho = a + '/' + id;
      const cifra = objetos.get(caminho)!;
      assert.ok(!cifra.includes(bytes));
      assert.equal(decifrar(cifra, chave, caminho), null);
      const recuperado = decifrar(cifra, arquivos.chave, caminho);
      assert.ok(recuperado && recuperado.equals(bytes));
      return { id, bytes: recuperado, expiraEm: r.documento.expiraEm };
    },
    async reiniciar(autosId: string) {
      const { rows } = await db.query<{ conteudo: Uint8Array }>('select conteudo from public.autos_versoes');
      assert.equal(rows.length, 1);
      for (const trecho of ['Grupo Azul', 'entrega da carta', 'NOTA-LOCAL']) {
        assert.equal(Buffer.from(rows[0].conteudo).includes(trecho), false);
      }
      const imagem = await db.dumpDataDir();
      await db.close();
      db = await reabrirBanco(imagem);
      assert.equal((await cliente(a, randomBytes(32)).abrir(autosId, 1)).ok, false);
      assert.deepEqual(await listar(b), []);
      assert.equal((await outro.apagar(autosId)).ok, false);
      return rows[0].conteudo.length;
    },
    async descartar(autosId: string, fonte: string, modo: 'exclusao_antecipada' | 'vencimento' | 'exclusao_autos') {
      assert.equal(await apagarDocumento(b, fonte, arquivos), false);
      if (modo === 'vencimento') {
        // Antecipar o relógio da fonte no banco descartável aciona o gatilho real de vencimento.
        await db.query("update public.documentos set criado_em=now()-interval '7 days', expira_em=now()-interval '1 second' where id=$1", [fonte]);
        assert.equal((await dono.abrir(autosId, 1)).ok, false);
        assert.deepEqual(await listar(a), []);
        // Falha temporária no armazenamento. O banco deve retirar a versão mesmo assim.
        const rotinas = {
          documentos: () => limparVencidos(arquivos), analises: async () => 0,
          autos: async () => (await db.query<{ n: number }>('select public.limpar_autos_vencidos(100) as n')).rows[0].n
        };
        await assert.rejects(limparGuardas({ ...rotinas, documentos: async () => { throw new Error('Simulação'); } }),
          /incompleta/);
        assert.equal((await db.query('select 1 from public.autos_versoes')).rows.length, 0);
        assert.equal((await limparGuardas(rotinas)).apagados, 1);
        assert.equal((await limparGuardas(rotinas)).apagados, 0);
      } else if (modo === 'exclusao_autos') {
        const antes = [...objetos.keys()];
        assert.deepEqual(await dono.apagar(autosId), { ok: true, total: 1 });
        assert.deepEqual([...objetos.keys()], antes);
        assert.equal((await arquivos.banco.doUsuario(a)).length, antes.length);
      } else {
        assert.equal(await apagarDocumento(a, fonte, arquivos), true);
      }
      assert.equal(objetos.has(a + '/' + fonte), modo === 'exclusao_autos');
      assert.equal((await dono.abrir(autosId, 1)).ok, false);
      assert.deepEqual(await listar(a), []);
      assert.equal((await db.query('select 1 from public.autos_referencias')).rows.length, 0);
      if (modo !== 'exclusao_autos') {
        // Sem versões vigentes, o RPC remove só a sequência e retorna zero versões apagadas.
        assert.deepEqual(await dono.apagar(autosId), { ok: false, motivo: 'nao_encontrado' });
      }
      await apagarTodosDoUsuario(a, arquivos);
      assert.equal(objetos.size, 0);
      for (const tabela of ['documentos', 'autos_versoes', 'autos_sequencias']) {
        assert.equal((await db.query('select 1 from public.' + tabela)).rows.length, 0);
      }
      return modo;
    }
  };
}
