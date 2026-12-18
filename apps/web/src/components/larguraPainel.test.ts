import assert from 'node:assert/strict';
import { it } from 'node:test';
import { ajustar, porTecla } from './larguraPainel';

it('preserva espaço para a leitura mesmo após arrastar num monitor maior', () => {
  const limites = { minimo: 300, maximo: 900, fracao: 0.4, inicial: 0.32 };
  assert.deepEqual(ajustar(1000, limites, 800), { min: 300, max: 400, largura: 400 });
  assert.equal(ajustar(1800, limites).largura, 576);
  assert.equal(ajustar(3440, limites).largura, 900);
  assert.equal(ajustar(1400, limites, 10).largura, 300);
  assert.ok(ajustar(260, limites).largura <= 260);
});

it('as setas movem a divisória na direção indicada, inclusive à direita', () => {
  const medidas = { min: 240, max: 640, largura: 400 };
  assert.equal(porTecla('ArrowLeft', medidas, 'inicio'), 376);
  assert.equal(porTecla('ArrowLeft', medidas, 'fim'), 424);
  assert.equal(porTecla('ArrowRight', medidas, 'fim'), 376);
  assert.equal(porTecla('Home', medidas, 'inicio'), 240);
  assert.equal(porTecla('End', medidas, 'fim'), 640);
  assert.equal(porTecla('Tab', medidas, 'inicio'), null);
});
