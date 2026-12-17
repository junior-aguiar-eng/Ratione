import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aplicarLote, validarCaso, type LoteAutos } from './index';

function minimo() {
  return {
    versao: 1, id: 'c', titulo: 'Teste',
    feitos: [
      { id: 'a', externo: 'SIM-A', titulo: 'Principal', tipo: 'principal' },
      { id: 'r', externo: 'SIM-R', titulo: 'Recurso', tipo: 'recurso' }
    ],
    relacoes: [{ id: 'ra', tipo: 'recurso', de: 'r', para: 'a' }],
    documentos: [{ id: 'd', versao: 1, feitos: ['a'], paginas: ['Orçamento juntado.'] }],
    excertos: [{ id: 'e', casoId: 'c', documentoId: 'd', versao: 1, pagina: 1, trecho: 'Orçamento' }],
    fatos: [{
      id: 'f', feitoId: 'a', data: '2026-01-10', tipo: 'ocorrencia',
      texto: 'Juntada do orçamento', origem: 'curado', apoio: { excertos: ['e'] }
    }]
  };
}

test('um caso pequeno é válido e a versão do contrato é obrigatória', () => {
  assert.equal(validarCaso(minimo()).feitos.length, 2);
  assert.throws(() => validarCaso({ ...minimo(), versao: 2 }), /versao/);
});

test('a colisão de identificador externo aponta os dois feitos', () => {
  const c = minimo();
  c.feitos[1].externo = ' SIM-A ';
  assert.throws(() => validarCaso(c), /SIM-A.*a.*r/);
});

test('remissão não substitui a filiação do recurso', () => {
  const c = minimo();
  c.relacoes[0].tipo = 'remissao';
  assert.throws(() => validarCaso(c), /recurso r.*origem/i);
});

test('rejeita ciclo de filiação, permite remissões recíprocas', () => {
  const c = minimo();
  c.relacoes.push({ id: 'ar', de: 'a', para: 'r', tipo: 'origem' });
  assert.throws(() => validarCaso(c), /ciclo.*a.*r/i);
  c.relacoes[1].tipo = 'remissao';
  c.relacoes.push({ id: 'volta', de: 'r', para: 'a', tipo: 'remissao' });
  assert.equal(validarCaso(c).relacoes.length, 3);
});

test('recusa destino inexistente e dupla filiação', () => {
  const c = minimo();
  c.relacoes[0].para = 'ausente';
  assert.throws(() => validarCaso(c), /ra.*ausente/);
  c.relacoes[0].para = 'a';
  c.relacoes.push({ ...c.relacoes[0], id: 'outra' });
  assert.throws(() => validarCaso(c), /outra.*r/);
});

for (const [campo, valor, erro] of [
  ['casoId', 'vizinho', /excerto e.*vizinho/],
  ['documentoId', 'perdido', /excerto e.*perdido/],
  ['versao', 2, /excerto e.*d.*2/],
  ['pagina', 2, /excerto e.*página 2/],
  ['trecho', 'Saque efetuado', /excerto e.*trecho/]
] as const) {
  test('rastreia erro de ' + campo + ' até o excerto', () => {
    const c = minimo();
    Object.assign(c.excertos[0], { [campo]: valor });
    assert.throws(() => validarCaso(c), erro);
  });
}

test('a afirmação exige excerto existente ou lacuna com impacto', () => {
  const c = minimo();
  c.fatos[0].apoio.excertos = ['nada'];
  assert.throws(() => validarCaso(c), /f.*nada/);
  const fatos = [{ ...c.fatos[0], apoio: { lacunaId: 'l' } }];
  assert.throws(() => validarCaso({ ...c, fatos }), /f.*lacuna.*l/);
  const lacunas = [{ id: 'l', feitoId: 'a', falta: 'Recibo', impacto: 'Entrega incerta' }];
  assert.equal(validarCaso({ ...c, fatos, lacunas }).lacunas.length, 1);
  lacunas[0].impacto = ' ';
  assert.throws(() => validarCaso({ ...c, fatos, lacunas }), /impacto/);
  assert.throws(() => validarCaso({ ...c, fatos: [{ ...fatos[0], apoio: {} }] }), /apoio/);
});

test('recusa data civil inexistente e fatos com o mesmo ID', () => {
  const c = minimo();
  assert.throws(() => validarCaso({ ...c, fatos: [...c.fatos, ...c.fatos] }), /fatos.*f/);
  c.fatos[0].data = '2026-02-30';
  assert.throws(() => validarCaso(c), /data/);
});

test('preserva a fonte antiga e a revisão humana ao reaplicar um lote', () => {
  const c = validarCaso(minimo());
  const lote: LoteAutos = {
    casoId: 'c',
    documentos: [{ id: 'd', versao: 2, feitos: ['a', 'r'], paginas: ['Orçamento atualizado.'] }],
    excertos: [{ id: 'e2', casoId: 'c', documentoId: 'd', versao: 2, pagina: 1, trecho: 'atualizado' }]
  };
  const atualizado = aplicarLote(c, lote);
  const revisado = aplicarLote(atualizado, {
    casoId: 'c',
    correcoes: [{
      id: 'rev', alvoId: 'f', texto: 'Orçamento atualizado', apoio: { excertos: ['e2'] },
      validacao: { por: 'revisor', em: '2026-02-01' }
    }]
  });
  const repetido = aplicarLote(revisado, lote);
  assert.deepEqual(repetido, revisado);
  assert.equal(repetido.correcoes[0].texto, 'Orçamento atualizado');
  assert.equal(repetido.fatos[0].texto, 'Juntada do orçamento');
  assert.deepEqual(repetido.documentos.map(d => d.versao), [1, 2]);
  assert.equal(c.documentos.length, 1);
  assert.equal(atualizado.correcoes.length, 0);
});

test('um lote inválido ou conflitante não altera o caso', () => {
  const c = validarCaso(minimo());
  const antes = structuredClone(c);
  assert.throws(() => aplicarLote(c, { casoId: 'vizinho' }), /vizinho/);
  assert.throws(() => aplicarLote(c, {
    casoId: 'c', documentos: [{ ...c.documentos[0], paginas: ['Outro texto.'] }]
  }), /documentos.*d/);
  assert.throws(() => aplicarLote(c, {
    casoId: 'c', fatos: [{ ...c.fatos[0], id: 'novo', feitoId: 'ausente' }]
  }), /novo.*ausente/);
  assert.deepEqual(c, antes);
});

test('a mesma versão juntada em outro volume ganha uma origem sem duplicar texto', () => {
  const c = validarCaso(minimo());
  const lote: LoteAutos = {
    casoId: 'c',
    documentos: [{ ...c.documentos[0], feitos: ['r'] }],
    participantes: [{ id: 'turma', papel: 'Turma', apoio: { excertos: ['e'] } }],
    pedidos: [{ id: 'p', autorId: 'turma', feitoId: 'r', data: '2026-01-11',
      texto: 'Conferir orçamento', origem: 'curado', apoio: { excertos: ['e'] } }],
    pronunciamentos: [{ id: 'nova', autorId: 'turma', feitoId: 'r', data: '2026-01-12',
      texto: 'Exibir orçamento atualizado', fundamento: 'Validade', efeito: 'Nova juntada',
      pedidos: [{ pedidoId: 'p', alcance: 'Atualização' }],
      origem: 'curado', apoio: { lacunaId: 'l' } }],
    lacunas: [{ id: 'l', feitoId: 'r', falta: 'Inteiro teor', impacto: 'Conferir o comando' }]
  };
  const junto = aplicarLote(c, lote);
  assert.equal(junto.documentos.length, 1);
  assert.deepEqual(junto.documentos[0].feitos, ['a', 'r']);
  assert.deepEqual(c.documentos[0].feitos, ['a']);
  assert.equal(junto.pronunciamentos[0].id, 'nova');
  assert.deepEqual(aplicarLote(junto, lote), junto);
  assert.deepEqual(aplicarLote(junto, { casoId: 'c', documentos: c.documentos }), junto);
});

test('a chave de salvos identifica sem ambiguidade pessoas, lacunas e afirmações', () => {
  const c = minimo();
  for (const extra of [
    { participantes: [{ id: 'f', papel: 'Parte', apoio: { excertos: ['e'] } }] },
    { lacunas: [{ id: 'f', feitoId: 'a', falta: 'Recibo', impacto: 'Incerto' }] }
  ]) assert.throws(() => validarCaso({ ...c, ...extra }), /ambíguo/);
});
