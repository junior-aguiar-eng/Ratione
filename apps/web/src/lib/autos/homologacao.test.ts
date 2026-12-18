import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ambiente, homologarAutos } from '../../../scripts/documentos/simulacao/homologacao';
import { lerConfigDeDocumentos } from '../documentos/config';
import { lerConfigDeAnalisesSalvas } from '../analisesSalvas/config';
import { lerConfigCobranca } from '../cobranca/config';
import { tarefaDoCatalogo } from '../ia/catalogo';
import { permiteAutos } from './acesso';

test('o ambiente de simulação não habilita o produto, upload, salvamento ou cobrança', async () => {
  assert.notEqual(ambiente.AUTOS_LIGADO, 'sim');
  assert.equal(await permiteAutos(ambiente.AUTOS_LIGADO, async () => null), false);
  assert.equal(lerConfigDeDocumentos(ambiente), null);
  assert.equal(lerConfigDeAnalisesSalvas(ambiente), null);
  assert.equal(lerConfigCobranca(ambiente).ligada, false);
  assert.equal(tarefaDoCatalogo('autos-manifestacao'), null);
  assert.equal(tarefaDoCatalogo('autos-confrontos'), null);
});

test('F9-10 · do texto sintético ao descarte, sem depender de Python ou de serviços remotos', async t => {
  const rede = t.mock.method(globalThis, 'fetch', async () => { throw new Error('Rede indisponível no ensaio.'); });
  const r = await homologarAutos('texto');
  assert.equal(rede.mock.callCount(), 0);
  assert.equal(r.paginas, 4);
  assert.equal(r.referenciasCorretas, 10);
  assert.equal(r.conflitos, 1);
  assert.equal(r.unidades, 1);
  assert.equal(r.chamadas, 7);
  assert.equal(r.vazamentos, 0);
  assert.equal(r.bloqueado, false);
  assert.equal(r.descarte, 'exclusao_antecipada');
  assert.doesNotMatch(JSON.stringify(r), /Grupo Azul|entrega da carta|@example|NOTA-LOCAL/);
});

test('o ensaio só admite os cenários internos', async () => {
  await assert.rejects(homologarAutos('arquivo.pdf' as never), /Cenário/);
});
