import { after, afterEach, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import { como, criarBanco, criarUsuario, reabrirBanco } from '@ratione/db/harness';
import { revisarAlcance, type Consolidacao } from '@ratione/autos';
import { arquivo, iniciar, recurso, respostas, volume } from '../../../scripts/documentos/simulacao/cenario';
import { simularLeitura } from '../ia/simularPeca';
import { lerPecas } from './pecas';
import { FilaAutos } from './operacao';
import { avaliarCaso } from './aceite';
import { loteDeAceite, responderLote } from '../../../scripts/documentos/simulacao/lote';
import { apagarDocumento, dependenciasPadrao, type DependenciasDeDocumentos, type RegistroDeDocumento } from '../documentos/servico';
import { avisoAutos, avisoOriginalAutos, persistenciaAutos, type DependenciasAutos } from './persistencia';

describe('persistência local · da leitura ao descarte em PGlite', () => {
  let db: Awaited<ReturnType<typeof criarBanco>>;
  let a: string;
  let b: string;
  let estado: Consolidacao;
  const simulacao = { chave: randomBytes(32) };
  const sigilo = 'NOTA-SINTETICA-NAO-INDEXAR';
  const autosId = randomUUID();
  const origens: { documentoId: string; versao: number; originalId: string }[] = [];
  const sql: DependenciasAutos['sql'] = (consulta, args) => db.transaction(async tx => {
    await tx.exec('set local role service_role');
    return (await tx.query(consulta, args)).rows;
  });
  const cliente = (id: string, opcoes: Partial<DependenciasAutos> = {}) => persistenciaAutos({
    simulacao, sql,
    sessao: async () => ({
      auth: { getUser: async () => ({ data: { user: { id } }, error: null }) },
      rpc: async () => ({ data: true, error: null })
    }),
    ...opcoes
  });
  function pedido(versao = 1) {
    return {
      autosId, versao, dias: 2,
      confirmacao: { ...avisoAutos(autosId, versao, 2), aceito: true },
      conteudo: { estado, origens, notas: sigilo, pedido: 'Pedido de exemplo', revistos: ['p1'],
        rascunhos: { exemplo: {
          pertinencia: { decisao: 'pendente', fundamento: 'Em estudo' },
          temporal: { decisao: 'pendente', fundamento: '' }
        } } }
    };
  }

  before(async () => {
    db = await criarBanco();
    a = await criarUsuario(db, 'autos-um@example.test');
    b = await criarUsuario(db, 'autos-dois@example.test');
    const inicial = await lerPecas(iniciar(), {
      documentoId: 'volume', extracao: await arquivo('volume'), recortes: volume, nomesExtras: ['Grupo Azul']
    }, simularLeitura(id => respostas()[id]));
    const revisto = revisarAlcance(inicial, 'p1', 'Somente a carta.', { por: 'revisor', em: '2026-01-20' });
    estado = await lerPecas(revisto, {
      documentoId: 'recurso', extracao: await arquivo('recurso'), recortes: recurso
    }, simularLeitura(id => respostas(true)[id]));
    for (const doc of estado.caso.documentos) {
      const originalId = randomUUID();
      await db.query(`insert into public.documentos(id,usuario_id,tipo,tamanho_bytes,caminho,expira_em)
        values ($1,$2,'txt',200,$3,now()+interval '7 days')`, [originalId, a, a + '/' + originalId]);
      origens.push({ documentoId: doc.id, versao: doc.versao, originalId });
    }
  });
  after(async () => { await db?.close(); });
  afterEach(async () => { await cliente(a).apagar(autosId); });

  it('da fila à reabertura cifrada, a conta mantém as fontes do gabarito sem consumir outra unidade', async () => {
    const [{ pedido: lote, gabarito }] = await loteDeAceite();
    const fila = new FilaAutos({ NODE_ENV: 'test', AUTOS_OPERACAO_SIMULADA: 'sim' });
    const id = fila.enfileirar({ ...lote, dono: a });
    await fila.executar(responderLote);
    const resumo = fila.consultar(a, id)!;
    const entrega = fila.abrir(a, resumo.vinculo!);
    assert.ok(entrega);
    const p = pedido();
    p.conteudo.estado = entrega;
    assert.ok((await cliente(a).salvar(p)).ok);
    const leitura = await cliente(a).abrir(autosId, 1);
    assert.ok(leitura.ok);
    const vazamento = !!fila.abrir(b, resumo.vinculo!) || (await cliente(b).abrir(autosId, 1)).ok;
    const avaliacao = avaliarCaso({ gabarito, resumo, resultado: leitura.conteudo.estado, vazamento });
    assert.equal(avaliacao.bloqueado, false);
    assert.equal(avaliacao.referenciasCorretas, 10);
    assert.equal(fila.consumo(a), 1);
  });

  it('sem habilitação local, chave, sessão ativa ou confirmação da versão não grava', async () => {
    const falhar = async () => { throw new Error(sigilo); };
    for (const opcoes of [{ simulacao: undefined }, { simulacao: { chave: Buffer.alloc(0) } },
      { sessao: async () => null }, { sessao: falhar }]) {
      assert.equal((await cliente(a, opcoes).salvar(pedido())).ok, false);
    }
    const p = pedido();
    for (const confirmacao of [undefined, { ...p.confirmacao, aceito: false }, { ...p.confirmacao, dias: 7 },
      { ...p.confirmacao, versao: 2 }, { ...p.confirmacao, autosId: randomUUID() }]) {
      assert.equal((await cliente(a).salvar({ ...p, confirmacao })).ok, false);
    }
    assert.equal((await db.query('select 1 from public.autos_versoes')).rows.length, 0);
  });

  it('recusa documento sem origem, referência alheia e análise vinculada a uma petição', async () => {
    const p = pedido();
    for (const conteudo of [
      { ...p.conteudo, origens: origens.slice(1) },
      { ...p.conteudo, origens: origens.map(o => ({ ...o, originalId: randomUUID() })) },
      { ...p.conteudo, analises: [{ pecaId: 'peticao', versao: 1, analiseId: randomUUID() }] }
    ]) assert.equal((await cliente(a).salvar({ ...p, conteudo })).ok, false);
    assert.equal((await cliente(b).salvar(p)).ok, false);
    assert.equal((await cliente(b).salvar({ ...p, usuarioId: a })).ok, false);
  });

  it('trata prazo fora da faixa como entrada inválida sem lançar erro do validador', async () => {
    const p = pedido();
    for (const dias of [0, 8]) {
      const r = await cliente(a).salvar({ ...p, dias, confirmacao: { ...p.confirmacao, dias } });
      assert.deepEqual(r, { ok: false, motivo: 'entrada_invalida' });
    }
  });

  it('recusa textos de origens distintas associados indevidamente ao mesmo arquivo', async () => {
    const p = pedido();
    p.conteudo.origens = origens.map(o => ({ ...o, originalId: origens[0].originalId }));
    assert.equal((await cliente(a).salvar(p)).ok, false);
  });

  it('preserva as dependências históricas de um volume atualizado duas vezes após o recurso', async () => {
    const p = pedido();
    p.conteudo.origens = [...origens];
    for (const versao of [2, 3]) {
      const extracao = { ...await arquivo('volume'), versao };
      p.conteudo.estado = await lerPecas(p.conteudo.estado, {
        documentoId: 'volume', extracao, recortes: volume, nomesExtras: ['Grupo Azul']
      }, simularLeitura(id => respostas()[id]));
      const originalId = origens.find(o => o.documentoId === 'volume')!.originalId;
      p.conteudo.origens.push({ documentoId: 'volume', versao, originalId });
    }
    assert.ok((await cliente(a).salvar(p)).ok);
    const r = await cliente(a).abrir(autosId, 1);
    assert.ok(r.ok);
    assert.deepEqual(r.conteudo.estado.historico, p.conteudo.estado.historico);
  });

  it('não reabre a transcrição de outro julgamento como se fosse o dispositivo nem aceita inversão', async () => {
    const inicial = await lerPecas(iniciar(), {
      documentoId: 'volume', extracao: await arquivo('volume'), recortes: volume, nomesExtras: ['Grupo Azul']
    }, simularLeitura(id => respostas()[id]));
    for (const transcricao of [true, false]) {
      const p = pedido();
      p.conteudo.estado = structuredClone(inicial);
      p.conteudo.origens = origens.filter(o => o.documentoId !== 'recurso');
      const decisao = p.conteudo.estado.pecas[1];
      assert.ok(decisao.tipo === 'decisao');
      const comando = decisao.comandos[0];
      comando.resultado = 'rejeitada';
      if (transcricao) comando.dispositivo = { pagina: 2, paragrafo: 7, trecho: 'Indefiro a entrega da carta.' };
      assert.equal((await cliente(a).salvar(p)).ok, false);
    }
  });

  it('mantém a identidade do UUID quando o banco o devolve em letras minúsculas', async () => {
    const id = autosId.toUpperCase();
    const r = await cliente(a).salvar({ ...pedido(), autosId: id, confirmacao: { ...avisoAutos(id, 1, 2), aceito: true } });
    assert.ok(r.ok);
    const indice = await como(db, a, tx => tx.query<{ autos_id: string }>('select autos_id from public.autos_versoes'));
    assert.ok((await cliente(a).abrir(indice.rows[0].autos_id, 1)).ok);
  });

  it('a confirmação do original não autoriza salvar a versão e apagar a origem descarta o texto derivado', async () => {
    const objetos = new Map<string, Buffer>();
    const registros = new Map<string, RegistroDeDocumento>();
    const documentos: DependenciasDeDocumentos = {
      ...dependenciasPadrao(), chave: randomBytes(32), retencaoDias: 7,
      armazenamento: {
        gravar: async (nome, bytes) => { objetos.set(nome, bytes); },
        remover: async nomes => { for (const nome of nomes) objetos.delete(nome); }
      },
      banco: {
        inserir: async r => {
          await db.query(`insert into public.documentos(id,usuario_id,tipo,tamanho_bytes,caminho,expira_em)
            values ($1,$2,$3,$4,$5,$6)`, [r.id, r.usuarioId, r.tipo, r.tamanhoBytes, r.caminho, r.expiraEm]);
          registros.set(r.id, r);
        },
        remover: async ids => {
          await db.query('delete from public.documentos where id=any($1::uuid[])', [ids]);
          ids.forEach(id => registros.delete(id));
        },
        doUsuario: async dono => [...registros.values()].filter(r => r.usuarioId === dono),
        vencidos: async () => []
      }
    };
    const local = cliente(a, { simulacao: { ...simulacao, documentos } });
    const leitura = iniciar();
    const doc = leitura.caso.documentos[0];
    const bytes = Buffer.from(doc.paginas[0]);
    const consentimento = { ...avisoOriginalAutos(7), aceito: true };
    assert.equal((await local.guardarOriginal(bytes, pedido().confirmacao)).ok, false);
    assert.equal((await local.guardarOriginal(bytes, { ...consentimento, aceito: false })).ok, false);
    assert.equal(objetos.size, 0);
    const envio = await local.guardarOriginal(bytes, consentimento);
    assert.ok(envio.ok);
    assert.equal(objetos.size, 1);
    assert.ok(![...objetos.values()][0].includes(bytes));
    const id = randomUUID();
    const salvar = {
      autosId: id, versao: 1, dias: 2,
      conteudo: { estado: leitura, origens: [{ documentoId: doc.id, versao: 1, originalId: envio.documento.id }] }
    };
    assert.equal((await local.salvar({ ...salvar, confirmacao: consentimento })).ok, false);
    assert.equal((await local.salvar({ ...salvar, confirmacao: { ...avisoAutos(id, 1, 2), aceito: true } })).ok, true);
    assert.ok((await local.abrir(id, 1)).ok);
    await apagarDocumento(a, envio.documento.id, documentos);
    assert.equal(objetos.size, 0);
    assert.equal((await local.abrir(id, 1)).ok, false);
    assert.equal((await db.query('select 1 from public.autos_referencias where autos_id=$1', [id])).rows.length, 0);
  });

  it('salva duas versões e reabre após reiniciar o banco sem expor o conteúdo nos metadados', async () => {
    const salvo = await cliente(a).salvar(pedido());
    assert.equal(salvo.ok, true);
    const segunda = pedido(2);
    segunda.conteudo.notas = 'Segunda nota';
    assert.equal((await cliente(a).salvar(segunda)).ok, true);
    const dados = await db.query<{ conteudo: Uint8Array }>('select conteudo from public.autos_versoes');
    assert.equal(dados.rows.length, 2);
    for (const r of dados.rows) {
      for (const trecho of [sigilo, 'Grupo Azul', 'entrega da carta', 'Segunda nota']) {
        assert.equal(Buffer.from(r.conteudo).includes(trecho), false);
      }
    }
    const indice = await como(db, a, tx => tx.query('select autos_id, versao, pasta_id, criado_em, expira_em from public.autos_versoes'));
    assert.equal(indice.rows.length, 2);
    assert.doesNotMatch(JSON.stringify([salvo, indice.rows]), /NOTA-SINTETICA|Grupo Azul|entrega da carta/);
    const imagem = await db.dumpDataDir();
    await db.close();
    db = await reabrirBanco(imagem);
    const r = await cliente(a).abrir(autosId, 1);
    assert.ok(r.ok);
    assert.equal(r.conteudo.notas, sigilo);
    assert.equal(r.conteudo.pedido, 'Pedido de exemplo');
    assert.equal(r.conteudo.rascunhos.exemplo.pertinencia.fundamento, 'Em estudo');
    assert.deepEqual(r.conteudo.estado.eventos, estado.eventos);
    assert.equal(r.conteudo.estado.historico[0].revisao?.alcance, 'Somente a carta.');
    assert.ok(r.conteudo.estado.vigentes.get('p1')?.conflito);
    const v2 = await cliente(a).abrir(autosId, 2);
    assert.ok(v2.ok);
    assert.equal(v2.conteudo.notas, 'Segunda nota');
    assert.deepEqual(await cliente(b).abrir(autosId, 1), await cliente(b).abrir(randomUUID(), 1));
    assert.equal((await cliente(b).apagar(autosId)).ok, false);
  });

  it('bloqueia a conta suspensa mesmo quando a verificação de sessão ainda retorna positiva', async () => {
    assert.ok((await cliente(a).salvar(pedido())).ok);
    assert.ok((await cliente(a).abrir(autosId, 1)).ok);
    await db.query("update auth.users set banned_until=now()+interval '1 day' where id=$1", [a]);
    try {
      assert.equal((await cliente(a).abrir(autosId, 1)).ok, false);
      assert.equal((await cliente(a).salvar(pedido(2))).ok, false);
    } finally {
      await db.query('update auth.users set banned_until=null where id=$1', [a]);
    }
  });

  it('não aceita cifra de outra versão, dados adulterados ou chave incorreta e não repassa erros internos', async t => {
    assert.ok((await cliente(a).salvar(pedido())).ok);
    assert.ok((await cliente(a).salvar(pedido(2))).ok);
    const outro = cliente(a, { simulacao: { chave: randomBytes(32) } });
    assert.equal((await outro.abrir(autosId, 1)).ok, false);
    await db.exec('update public.autos_versoes set conteudo=(select conteudo from public.autos_versoes where versao=1) where versao=2');
    assert.equal((await cliente(a).abrir(autosId, 2)).ok, false);
    await db.exec('update public.autos_versoes set conteudo=set_byte(conteudo,20,get_byte(conteudo,20) # 1) where versao=1');
    assert.equal((await cliente(a).abrir(autosId, 1)).ok, false);
    const mensagens: unknown[][] = [];
    for (const metodo of ['log', 'error', 'info', 'warn', 'debug'] as const) {
      t.mock.method(console, metodo, (...args: unknown[]) => { mensagens.push(args); });
    }
    let parametros = '';
    const falha = await cliente(a, { sql: async (consulta, args) => {
      parametros = JSON.stringify([consulta, args]);
      throw new Error(sigilo);
    } }).salvar(pedido(3));
    assert.ok(parametros && !parametros.includes(sigilo));
    assert.equal(falha.ok, false);
    assert.ok(!JSON.stringify(falha).includes(sigilo));
    assert.deepEqual(mensagens, []);
  });

  it('a exclusão dispensa a chave e limpa versões e vínculos sem apagar os originais', async () => {
    assert.ok((await cliente(a).salvar(pedido())).ok);
    assert.ok((await cliente(a).salvar(pedido(2))).ok);
    assert.equal((await cliente(a, { simulacao: undefined }).apagar(autosId)).ok, true);
    for (const tabela of ['autos_versoes', 'autos_referencias']) {
      assert.equal((await db.query('select 1 from public.' + tabela)).rows.length, 0);
    }
    assert.equal((await db.query('select id from public.documentos')).rows.length, origens.length);
  });
});
