import { test } from 'node:test';
import assert from 'node:assert/strict';
import { identidadeDoPiloto, permiteAutos } from './acesso';
import { config } from '../../proxy';
import { unstable_doesMiddlewareMatch } from 'next/experimental/testing/server';

test('a URL direta do Autos está coberta pelo proxy de Meu espaço', () => {
  assert.equal(unstable_doesMiddlewareMatch({ config, nextConfig: {}, url: '/meu-espaco/autos' }), true);
});

test('uma sessão anônima não habilita Autos, mesmo com conta ativa', async () => {
  assert.equal(await permiteAutos('sim', async () => ({
    auth: { getUser: async () => ({ data: { user: { id: 'visitante', is_anonymous: true } }, error: null }) },
    rpc: async () => ({ data: true, error: null })
  })), false);
});

test('com o piloto desligado, nem atalho nem página consultam a sessão', async () => {
  let chamadas = 0;
  for (const valor of [undefined, '', 'true', 'nao']) {
    assert.equal(await permiteAutos(valor, async () => { chamadas++; return null; }), false);
  }
  assert.equal(chamadas, 0);
});

test('somente conta autenticada e ativa recebe acesso, mesmo se houver sessão local', async () => {
  const consultas: string[] = [];
  const sessao = (usuario: boolean, ativa: boolean, erro: string | null = null) => async () => ({
    auth: { getUser: async () => ({ data: { user: usuario ? { id: 'teste' } : null }, error: null }) },
    rpc: async (nome: string) => {
      consultas.push(nome);
      return { data: ativa, error: erro };
    }
  });
  assert.equal(await permiteAutos('sim', sessao(false, true)), false);
  assert.deepEqual(consultas, []);
  assert.equal(await permiteAutos('sim', sessao(true, true)), true);
  assert.deepEqual(consultas, ['conta_tem_acesso']);
  assert.equal(await permiteAutos('sim', sessao(true, false)), false);
  assert.equal(await permiteAutos('sim', sessao(true, true, 'falha')), false);
  assert.equal(await identidadeDoPiloto('sim', sessao(true, true)), 'teste');
  assert.equal(await identidadeDoPiloto('sim', sessao(true, false)), null);
  assert.equal(await identidadeDoPiloto(undefined, sessao(true, true)), null);
  assert.equal(await permiteAutos('sim', async () => null), false);
  assert.equal(await permiteAutos('sim', async () => { throw new Error('indisponível'); }), false);
});
