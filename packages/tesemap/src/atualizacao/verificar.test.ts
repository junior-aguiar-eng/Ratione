import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { compararPrecedentes, fontesManuaisVencidas, montarRelatorio, PRAZO_FONTE_MANUAL_DIAS, relatorioEmMarkdown, verificarAtualizacao } from './verificar';
import { hojeEmBrasilia, selecionarRecurso } from '../stj/coletar';
import { carregarPrecedentesStj, manifestoStj } from '../stj/corpus';
import { lerCsv } from '../stj/csv';
import { entraNoGrafo, montarPrecedentes, sumiramDaQuarentena, type LinhaCsv, type PrecedenteStj } from '../stj/precedentes';
import { manifestoSumulasStj } from '../stj/sumulas-corpus';
import { manifestoStf } from '../stf/corpus';

const real = carregarPrecedentesStj();
const tema1076 = real.find(p => p.id === 'STJ-TEMA-1076')!;
const semTese = real.find(p => p.tipo === 'Tema' && !p.tese && !p.cancelado)!;
const com = (p: PrecedenteStj, sobre: Partial<PrecedenteStj>): PrecedenteStj => ({ ...p, ...sobre });
// Data em que nenhuma fonte manual está vencida: o código 0 não pode depender de quando o STF foi renovado
const hoje = [...manifestoStf().arquivos.map(a => a.lidoEm), manifestoSumulasStj().lidoEm].sort()[0];
const semQuarentena = { linhas: 0, novos: [], mantidos: [], sumiram: [] };

describe('Atualização periódica do TeseMap: o que mudou nos precedentes do STJ', () => {
  it('distingue conjunto íntegro, diferença para revisão e falha HTTP sem fila de exclusões', async () => {
    const atual = manifestoStj();
    const novo = { ...atual, arquivos: atual.arquivos.map(a => ({ ...a, sha256: '0'.repeat(64) })) };
    assert.equal((await verificarAtualizacao(hoje, async () => ({ manifesto: atual, precedentes: real, quarentena: [] }))).codigo, 0);
    assert.equal((await verificarAtualizacao(hoje, async () => ({ manifesto: novo, precedentes: real, quarentena: [] }))).codigo, 2);
    const falha = await verificarAtualizacao(hoje, async () => { throw Error('Temas.csv: HTTP 503'); });
    assert.equal(falha.codigo, 1);
    assert.equal(falha.ultimoCorpus, atual.lidoEm);
    assert.match(falha.erro, /Temas.csv: HTTP 503/);
    assert.ok(!('relatorio' in falha));
  });
  it('mesmo arquivo: nada muda', () => {
    assert.deepEqual(compararPrecedentes(real, real), { entram: [], saem: [], teseAlterada: [], situacaoAlterada: [] });
  });

  it('rejeita uma leitura incompleta em vez de indicar exclusão de precedente ausente', async () => {
    const atual = manifestoStj();
    const manifesto = { ...atual, arquivos: atual.arquivos.map(a => ({ ...a, sha256: '0'.repeat(64) })) };
    const incompleto = real.filter(p => p !== tema1076);
    assert.throws(() => compararPrecedentes(real, incompleto), /ausente.*STJ-TEMA-1076/);
    const resultado = await verificarAtualizacao(hoje, async () => ({ manifesto, precedentes: incompleto, quarentena: [] }));
    assert.equal(resultado.codigo, 1);
    assert.ok(!('relatorio' in resultado));
  });

  it('entra o tema que firmou tese; sai o cancelado; tese e situação alteradas', () => {
    const outro = real.find(p => p.id !== 'STJ-TEMA-1076' && p.tipo === 'Tema' && p.tese && !p.cancelado)!;
    const quarto = real.find(p => ![tema1076.id, outro.id].includes(p.id) && p.tipo === 'Tema' && p.tese && !p.cancelado)!;
    const depois = real.map(p => {
      if (p.id === semTese.id) return com(p, { tese: 'Tese firmada agora.' });
      if (p.id === tema1076.id) return com(p, { cancelado: true });
      if (p.id === outro.id) return com(p, { tese: `${p.tese} (redação nova)` });
      if (p.id === quarto.id) return com(p, { situacao: 'Situação nova' });
      return p;
    });
    const m = compararPrecedentes(real, depois);
    assert.deepEqual(m.entram, [semTese.id]);
    assert.deepEqual(m.saem, [tema1076.id]);
    assert.deepEqual(m.teseAlterada, [outro.id]);
    assert.deepEqual(m.situacaoAlterada, [quarto.id]);
  });

  it('espaços a mais na tese não contam como tese alterada', () => {
    const depois = real.map(p => (p.id === tema1076.id ? com(p, { tese: `  ${p.tese!.replace(/ /g, '   ')}\n` }) : p));
    assert.deepEqual(compararPrecedentes(real, depois).teseAlterada, []);
  });
});

describe('Verificação semanal com registros do STJ sem tipo (F4-07)', () => {
  const atual = manifestoStj();
  const linhasDe = (nome: string) => lerCsv(gunzipSync(readFileSync(join(__dirname, '..', '..', 'corpus', 'stj', nome))).toString('utf-8'));
  const TEMAS = linhasDe('temas.csv.gz');
  const PROCESSOS = linhasDe('processos.csv.gz');
  const alvo = real.find(p => entraNoGrafo(p) && !p.mantidoDe)!;
  const linha = (sequencialPrecedente: string, tipoPrecedente: string, numeroPrecedente: string, teseFirmada = ''): LinhaCsv => ({
    ...Object.fromEntries(Object.keys(TEMAS[0]).map(c => [c, ''])), sequencialPrecedente, tipoPrecedente, numeroPrecedente, teseFirmada, situacao: 'Acórdão Publicado'
  });
  const verificar = (temas: LinhaCsv[], sha256?: string) =>
    verificarAtualizacao(hoje, async () => ({
      manifesto: { ...atual, arquivos: atual.arquivos.map(a => ({ ...a, sha256: sha256 ?? a.sha256 })) },
      ...montarPrecedentes(temas, PROCESSOS, 'https://origem/temas.csv')
    }));
  const OUTRO = '0'.repeat(64);

  it('0: nada mudou, mesmo com registros à espera; a quarentena conhecida continua no relatório', async () => {
    const r = await verificar(TEMAS);
    assert.ok(r.codigo === 0);
    const { origem, sumiram, ...quarentena } = r.relatorio.stj.quarentena;
    assert.deepEqual(quarentena, atual.quarentena);
    assert.deepEqual(sumiram, []);
    assert.equal(origem, atual.arquivos.find(a => a.nome === 'Temas.csv')!.url);
  });

  it('2: um registro sem tipo não esconde a tese nova, e quem perdeu o tipo não sai do grafo', async () => {
    const r = await verificar([...TEMAS.map(l => (l.sequencialPrecedente === alvo.sequencial ? { ...l, tipoPrecedente: '' } : l)), linha('999001', '', '9901', 'Tese sem tipo'), linha('999002', 'Tema', '9902', 'Tese nova')], OUTRO);
    assert.ok(r.codigo === 2);
    assert.deepEqual(r.relatorio.stj.mudancas, { entram: ['STJ-TEMA-9902'], saem: [], teseAlterada: [], situacaoAlterada: [] });
    const { quarentena } = r.relatorio.stj;
    assert.equal(quarentena.novos.length, atual.quarentena.novos.length + 1);
    assert.equal(quarentena.mantidos.length, atual.quarentena.mantidos.length + 1);

    const md = relatorioEmMarkdown(r.relatorio);
    assert.match(md, /- Entram: STJ-TEMA-9902$/m);
    assert.match(md, /### Registros do STJ em quarentena/);
    const sequenciais = quarentena.novos.length + quarentena.mantidos.length;
    assert.ok(md.includes(`vazio: **${quarentena.linhas}**. Sequenciais: **${sequenciais}**.`));
    for (const q of quarentena.novos) assert.ok(md.includes(`${q.sequencial} (nº ${q.numero})`), 'lista completa, sem amostra');
    assert.ok(md.includes(`${alvo.id} (sequencial ${alvo.sequencial}, versão de ${atual.lidoEm}, no site)`));
    assert.ok(md.includes(quarentena.origem));
  });

  it('quem esperava identificação e some do arquivo vai ao relatório; quem ganhou tipo ou continua à espera, não', () => {
    const registro = (sequencial: string) => ({ sequencial, numero: '9901', linhas: 1 });
    const sumiram = sumiramDaQuarentena(['999001', '999002', tema1076.sequencial].map(registro), { precedentes: [tema1076], quarentena: [registro('999002')] });
    assert.deepEqual(sumiram, [registro('999001')]);
    const md = relatorioEmMarkdown(montarRelatorio('2027-01-05', atual, atual, null, [], { ...semQuarentena, sumiram }));
    assert.match(md, /não constam mais do arquivo, conferir na fonte \(1\): 999001 \(nº 9901\)/);
  });

  it('1: tipo desconhecido, quarentena acima do limite e recurso ambíguo no catálogo não geram comparação', async () => {
    const muitos = Array.from({ length: 400 }, (_, i) => linha(String(990000 + i), '', String(9000 + i)));
    const [arquivo] = atual.arquivos;
    const recurso = { id: arquivo.url.split('/resource/')[1].split('/')[0], name: arquivo.nome, url: arquivo.url, last_modified: null };
    const casos: Array<[Promise<Awaited<ReturnType<typeof verificar>>>, RegExp]> = [
      [verificar([...TEMAS, linha('999001', 'Controvérsi', '1')], OUTRO), /desconhecido.*Controvérsi.*999001.*https:\/\/origem\/temas\.csv/],
      [verificar([...TEMAS, ...muitos], OUTRO), /acima do limite/],
      [verificarAtualizacao(hoje, async () => { selecionarRecurso([recurso, recurso], arquivo); throw Error('não deveria chegar aqui'); }), /ambígua/]
    ];
    for (const [resultado, mensagem] of casos) {
      const r = await resultado;
      assert.ok(r.codigo === 1);
      assert.match(r.erro, mensagem);
      assert.equal(r.ultimoCorpus, atual.lidoEm);
      assert.ok(!('relatorio' in r));
    }
  });

  it('a data da leitura é a de Brasília: à noite, em UTC, já seria o dia seguinte', () => {
    assert.equal(hojeEmBrasilia(new Date('2026-12-30T00:50:00Z')), '2026-12-29');
    assert.equal(hojeEmBrasilia(new Date('2026-12-28T09:30:00Z')), '2026-12-28');
  });
});

describe('Atualização periódica do TeseMap: fontes de entrada manual e relatório', () => {
  it(`fonte manual vence depois de ${PRAZO_FONTE_MANUAL_DIAS} dias`, () => {
    const stf = [{ fonte: 'STF: sumulas', lidoEm: '2026-10-22', comoRenovar: 'x' }];
    assert.deepEqual(fontesManuaisVencidas('2027-01-20', stf), [], '90 dias ainda está no prazo');
    assert.deepEqual(fontesManuaisVencidas('2027-01-21', stf).map(f => [f.fonte, f.dias]), [['STF: sumulas', 91]]);
    const duas = [...stf, { fonte: 'STJ: súmulas', lidoEm: '2026-07-01', comoRenovar: 'y' }];
    assert.deepEqual(fontesManuaisVencidas('2026-10-22', duas).map(f => [f.fonte, f.dias]), [['STJ: súmulas', 113]]);
  });

  it('relatório: há o que fazer quando o STJ mudou ou alguma fonte manual venceu; sem isso, nada', () => {
    const atual = manifestoStj();
    const igual = montarRelatorio('2026-10-23', atual, atual, null, [], semQuarentena);
    assert.equal(igual.stj.mudou, false);
    assert.equal(igual.haOQueFazer, false);
    const novo = { ...atual, arquivos: atual.arquivos.map(a => (a.nome === 'Temas.csv' ? { ...a, sha256: 'f'.repeat(64), modificadoEm: '2026-10-30' } : a)) };
    const mudancas = { entram: ['STJ-TEMA-9999'], saem: [], teseAlterada: [], situacaoAlterada: [] };
    const mudou = montarRelatorio('2026-10-30', atual, novo, mudancas, [], semQuarentena);
    assert.equal(mudou.stj.mudou, true);
    assert.deepEqual(mudou.stj.mudancas, mudancas);
    assert.equal(mudou.haOQueFazer, true);
    assert.equal(montarRelatorio('2027-03-01', atual, atual, null, [{ fonte: 'STF: sumulas', lidoEm: '2026-10-22', dias: 130, comoRenovar: 'x' }], semQuarentena).haOQueFazer, true);
  });

  it('texto da issue: o que mudou no STJ, a amostra limitada a 30 e as fontes manuais vencidas', () => {
    const atual = manifestoStj();
    const novo = { ...atual, arquivos: atual.arquivos.map(a => (a.nome === 'Temas.csv' ? { ...a, sha256: 'f'.repeat(64), modificadoEm: '2026-10-30' } : a)) };
    const entram = Array.from({ length: 35 }, (_, i) => `STJ-TEMA-${2000 + i}`);
    const md = relatorioEmMarkdown(
      montarRelatorio('2026-10-30', atual, novo, { entram, saem: [], teseAlterada: ['STJ-TEMA-1076'], situacaoAlterada: [] }, [{ fonte: 'STF: sumulas', lidoEm: '2026-07-01', dias: 121, comoRenovar: 'baixar de novo' }], semQuarentena)
    );
    assert.match(md, /^Verificação do TeseMap \(2026-10-30\)\. Nada foi alterado/);
    assert.match(md, /- Temas\.csv: modificado em 2026-10-30/);
    assert.doesNotMatch(md, /Processos\.csv/, 'arquivo que não mudou não aparece');
    assert.match(md, /\*\*35\*\* entram, \*\*0\*\* saem, \*\*1\*\* com tese alterada/);
    assert.match(md, /STJ-TEMA-2029 e mais 5/);
    assert.match(md, /- Tese alterada: STJ-TEMA-1076/);
    assert.match(md, /\*\*STF: sumulas\*\*: lida em 2026-07-01, há 121 dias/);
    assert.doesNotMatch(relatorioEmMarkdown(montarRelatorio('2026-10-23', atual, atual, null, [], semQuarentena)), /###/);
  });
});
