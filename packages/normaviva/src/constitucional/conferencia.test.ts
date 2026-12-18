import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { linhasDoCorpus } from '../busca/carga';
import { assinaturaPlanalto, compararFontes, fontesAlteradas, indexar, referencia, validarProtegidos, verificarLeitura } from './conferencia';
import { completar195, preservados } from './edicao';

const inicio = ['Art. 195. Exemplo.', '§ 16. Anterior.'];
const fim = ['§ 19. Seguinte.', 'Art. 196. Outro.'];
const completa = [...inicio, ...preservados, ...fim];
const sem = [...inicio, ...fim];
const montar = (linhas: string[]) => indexar(linhas.map(l => '<p>' + l + '</p>').join(''));

describe('Constituição em três fontes (F3-10)', () => {
  it('preserva os dois parágrafos só no art. 195, na ordem e sem duplicar a fonte recomposta', () => {
    assert.deepEqual(completar195(sem), completa);
    assert.deepEqual(completar195([...inicio, preservados[1], ...fim]), completa);
    assert.deepEqual(completar195(completa), completa);
    assert.throws(() => completar195(['Art. 194. Outro.', ...sem.slice(1)]));
    assert.throws(() => completar195([...inicio, '§ 17. Outra redação.', ...fim]));
    assert.throws(() => completar195([...inicio, ...preservados, preservados[1], ...fim]));
    assert.throws(() => completar195(inicio));
  });

  it('exige concordância das duas fontes externas e recusa emenda conflitante ou revogação', () => {
    const camara = montar(completa.map(l => l.replace('Incluído pela', 'Parágrafo acrescido pela')));
    const senado = montar(completa.map(l => l.split(' (Incluído')[0]));
    assert.doesNotThrow(() => validarProtegidos(montar(sem), camara, senado));
    for (const alterada of [sem, [...inicio, '§ 17. (Revogado)', preservados[1], ...fim],
      completa.map(l => l.replace('não integrará', 'integrará')), [...inicio, preservados[0], ...preservados, ...fim]]) {
      assert.throws(() => validarProtegidos(montar(sem), montar(alterada), senado));
      assert.throws(() => validarProtegidos(montar(sem), camara, montar(alterada)));
    }
    assert.throws(() => validarProtegidos(montar(completa.map(l => l.replace('devolução', 'retenção'))), camara, senado));
  });

  it('compara o conjunto dos três índices, distingue corpo e ADCT e preserva números e negações', () => {
    const a = montar(['Art. 1º Valor de 32.', 'ATO DAS DISPOSIÇÕES CONSTITUCIONAIS TRANSITÓRIAS', 'Art. 1º Não pode.']);
    const b = montar(['Art. 1º Valor de 33.', 'ATO DAS DISPOSIÇÕES CONSTITUCIONAIS TRANSITÓRIAS', 'Art. 1º Pode.']);
    const c = montar(['Art. 1º Valor de 32.', 'Art. 2º Novo.']);
    const dif = compararFontes(a, b, c);
    assert.equal(dif.length, 3);
    assert.ok(dif.some(x => x.chave === 'ADCT|art. 1º' && x.ausentes.includes('senado')));
    assert.ok(dif.some(x => x.chave === 'corpo|art. 2º' && x.ausentes.length === 2));
    assert.deepEqual(compararFontes(a, a, a), []);
  });

  it('não trata indisponibilidade, página truncada ou fonte ambígua como atualização', async () => {
    await assert.rejects(verificarLeitura(async () => { throw Error('HTTP 503'); }), /503/);
    await assert.rejects(verificarLeitura(async () => '<p>Art. 1º Incompleto.</p>'), /incompleta/);
  });

  it('sinaliza edições defasadas ou modificadas, sem eleger uma maioria', () => {
    const ato = '<p>Art. 1º Exemplo. (Redação dada pela Emenda Constitucional nº 142, de 2026)</p>';
    assert.notEqual(assinaturaPlanalto(ato), assinaturaPlanalto(ato.replace('142', '143')));
    assert.deepEqual(fontesAlteradas(referencia), []);
    assert.deepEqual(fontesAlteradas({ ...referencia, senado: 'outra' }), ['senado']);
    assert.deepEqual(fontesAlteradas({ ...referencia, planalto: 'outra', camara: 'outra' }), ['planalto', 'camara']);
  });
});

it('a edição de dezembro mantém o art. 195, as seis versões históricas e os escopos da CF e do ADCT', () => {
  const [cf] = linhasDoCorpus(join(__dirname, '../../corpus'), ['CF-1988'], { comHistorico: true });
  const artigo = cf.dispositivos.filter(d => d.pai_id === 'CF-1988|corpo|art. 195' && d.tipo === 'paragrafo');
  const parte = artigo.filter(d => Number(d.numero) >= 16);
  assert.deepEqual(parte.map(d => d.numero), ['16', '17', '18', '19', '20', '21', '22', '23', '24', '25']);
  for (const d of parte) {
    assert.ok(d.texto && !d.revogado);
    const v = cf.versoes.find(x => x.dispositivo_id === d.id && !x.vigente_ate)!;
    assert.equal(v.ato_chave, Number(d.numero) < 20 ? 'emenda-constitucional:132:2023' : 'emenda-constitucional:143:2026');
    assert.equal(v.texto, d.texto);
  }
  assert.equal(cf.versoes.filter(v => v.vigente_ate && v.conferida_em).length, 6);
  assert.ok(cf.versoes.filter(v => v.vigente_ate).every(v => v.conhecido_em === '2026-10-19'));
  const descanso = cf.versoes.find(v => v.dispositivo_id === 'CF-1988|corpo|art. 7º, XV')!;
  assert.equal(descanso.ato_publicacao, '2026-10-16');
  assert.equal(descanso.vigente_de, '2026-12-16');
  assert.ok(descanso.vigencia_confirmada);
  for (const rotulo of ['corpo|art. 144, III', 'corpo|art. 144, § 3º', 'ADCT|art. 126, I, a)', 'ADCT|art. 126, I, b)']) {
    const id = 'CF-1988|' + rotulo;
    assert.ok(cf.dispositivos.find(d => d.id === id)?.revogado);
    assert.equal(cf.versoes.find(v => v.dispositivo_id === id)?.origem, 'revogado');
    assert.ok(cf.relacoes.some(r => r.origem_id === id && r.tipo === 'revogado_por'));
  }
  assert.ok(cf.dispositivos.some(d => d.id === 'CF-1988|corpo|art. 130-A, § 2º, II'));
  assert.ok(cf.dispositivos.some(d => d.id === 'CF-1988|ADCT|art. 140, § 2º' && !d.continuacao));
});
