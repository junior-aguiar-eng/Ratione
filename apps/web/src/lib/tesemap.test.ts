import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import manifestoStj from '@ratione/tesemap/manifesto-stj.json';
import { aplicacaoDoNo, avisoDeQuarentena, buscarNos, citacoesDoNo, coberturaPorExtenso, ESPECIES, especieDoNo, especiesDoTribunal, idsLigadosPeloProprioNo, numerosDeRepercussaoGeral, numerosEmFaixas, posicoesRadiais, resumoDoNo, tabelaAusente, textoDaPesquisa, textoDoTotalDeAplicacao, type NoTese } from './tesemap';

const dc = (iso: string) => iso.split('-').reverse().join('/');
const no = (detalhes: Record<string, unknown>): NoTese => ({
  id: 'STJ-TEMA-1076', tipo: 'precedente', rotulo: 'Tema 1076 do STJ', tribunal: 'STJ', numero_referencia: 'Tema 1076', descricao: 'tese', dispositivo_id: null, detalhes,
  origem_dado: 'curado', fontes: [], validado_por: null, validado_em: null, atualizado_em: '2026-10-22'
});

describe('Pesquisa do TeseMap (F4-04)', () => {
  it('limpa o texto: milhar sem ponto, pontuação solta fora, espaços juntos, tamanho limitado', () => {
    assert.equal(textoDaPesquisa('Tema 1.076'), 'Tema 1076');
    assert.equal(textoDaPesquisa('a,b)or(id.eq.x*"%'), 'a b or id eq x');
    assert.equal(textoDaPesquisa('  honorários   por equidade  '), 'honorários por equidade');
    assert.equal(textoDaPesquisa('x'.repeat(200)).length, 80);
    assert.equal(textoDaPesquisa('(),*'), '');
  });

  it('banco sem a tabela (migração por aplicar) é reconhecido; outro erro não', () => {
    assert.equal(tabelaAusente({ code: '42P01' }), true);
    assert.equal(tabelaAusente({ code: 'PGRST205', message: "Could not find the table 'public.tesemap_nos' in the schema cache" }), true);
    assert.equal(tabelaAusente({ code: '42501', message: 'permission denied' }), false);
    assert.equal(tabelaAusente(null), false);
  });

  it('resumo da lista só traz o que o nó tem', () => {
    assert.equal(resumoDoNo(no({ dataJulgamento: '2022-03-16', orgaoJulgador: 'CE' }), dc), 'julgado em 16/03/2022 · CE');
    assert.equal(resumoDoNo(no({ orgaoJulgador: 'CE' }), dc), 'CE');
    assert.equal(resumoDoNo(no({}), dc), '');
  });

  it('citações malformadas no JSON são ignoradas, não derrubam a tela', () => {
    const ok = { normaId: 'CF-1988', artigo: '109', detalhe: '§ 3º', dispositivoId: 'CF-1988|corpo|art. 109' };
    assert.deepEqual(citacoesDoNo(no({ citacoes: [ok, { normaId: 1 }, null, 'x'] })), [ok]);
    assert.deepEqual(citacoesDoNo(no({ citacoes: 'x' })), []);
    assert.deepEqual(citacoesDoNo(no({})), []);
  });
});

describe('Cobertura e desenho do grafo (F4-04)', () => {
  it('cobertura declarada em português, com singular e plural', () => {
    assert.equal(
      coberturaPorExtenso([
        { tribunal: 'STJ', tipo: 'precedente', total: 1155, atualizado_em: '2026-10-22' },
        { tribunal: 'STF', tipo: 'sumula', total: 1, atualizado_em: '2026-10-01' },
        { tribunal: 'STF', tipo: 'sumula', total: 3, atualizado_em: '2026-10-01' }
      ]),
      '1.155 precedentes do STJ, 1 súmula do STF, 3 súmulas do STF'
    );
    assert.equal(
      coberturaPorExtenso([
        { tribunal: '', tipo: 'dispositivo', total: 4, atualizado_em: '2026-10-19' },
        { tribunal: '', tipo: 'conceito', total: 1, atualizado_em: '2026-10-19' }
      ]),
      '4 dispositivos de lei, 1 conceito sem tribunal informado'
    );
  });

  it('registros do STJ sem tipo: a cobertura diz quantos esperam, quantos não aparecem e quantos podem estar desatualizados (F4-07)', () => {
    const aviso = (novos: number, semNo: number, comNo: number) =>
      avisoDeQuarentena(
        { novos: Array(novos).fill({ numero: '1475' }), mantidos: [...Array(semNo).fill({ numero: '1270', noGrafo: false }), ...Array(comNo).fill({ numero: '1076', noGrafo: true })] },
        '2026-12-29',
        dc
      );
    const varios = 'registros do STJ aguardam identificação: o tribunal os publicou sem informar o tipo do precedente (leitura de 29/12/2026). Até lá,';
    // O conhecido sem tese firmada também não aparece na pesquisa: conta com os novos
    assert.equal(aviso(39, 4, 0), `43 ${varios} ficam fora da pesquisa.`);
    assert.equal(aviso(39, 4, 2), `45 ${varios} 43 ficam fora da pesquisa e 2 aparecem em versão que pode estar desatualizada.`);
    assert.equal(aviso(1, 0, 1), `2 ${varios} 1 fica fora da pesquisa e 1 aparece em versão que pode estar desatualizada.`);
    assert.equal(aviso(1, 0, 0), '1 registro do STJ aguarda identificação: o tribunal o publicou sem informar o tipo do precedente (leitura de 29/12/2026). Até lá, fica fora da pesquisa.');
    assert.match(aviso(0, 0, 1)!, /Até lá, 1 aparece em versão que pode estar desatualizada\.$/);
    assert.equal(aviso(0, 0, 0), null);
  });

  it('números em faixas, em ordem, sem repetir e sem aceitar o que não é número', () => {
    assert.equal(numerosEmFaixas(['1476', '1475', '1270', '1477', '1477', '', 'x', '1500', '1501']), '1270, 1475 a 1477, 1500, 1501');
    assert.equal(numerosEmFaixas([]), '');
  });

  it('o manifesto do corpus tem o que o aviso usa', () => {
    const { novos, mantidos } = manifestoStj.quarentena;
    const total = novos.length + mantidos.length;
    const aviso = avisoDeQuarentena(manifestoStj.quarentena, manifestoStj.lidoEm, dc);
    assert.ok(total === 0 ? aviso === null : aviso!.startsWith(`${total.toLocaleString('pt-BR')} registro`) && aviso!.includes(dc(manifestoStj.lidoEm)));
  });

  it('vizinhos numa circunferência: o primeiro no alto, igualmente espaçados, nenhum sobre o centro', () => {
    const p = posicoesRadiais(4, 300);
    assert.deepEqual(p, [{ x: 0, y: -300 }, { x: 300, y: 0 }, { x: 0, y: 300 }, { x: -300, y: 0 }]);
    assert.deepEqual(posicoesRadiais(0), []);
    assert.ok(posicoesRadiais(12).every(q => Math.hypot(q.x, q.y) > 290));
  });
});

describe('Ligação STJ e STF pela repercussão geral (F4-02)', () => {
  it('lê os números de tema do STF que o STJ liga, sem repetir e sem aceitar o que não é número', () => {
    const n = (rg: unknown): NoTese => ({ id: 'STJ-TEMA-1076', tipo: 'precedente', rotulo: 'x', tribunal: 'STJ', numero_referencia: null, descricao: '', dispositivo_id: null, detalhes: { repercussaoGeral: rg }, origem_dado: 'curado', fontes: [], validado_por: null, validado_em: null, atualizado_em: '2026-10-22' });
    assert.deepEqual(numerosDeRepercussaoGeral(n([{ numero: '1255' }, { numero: '1255' }, { numero: '12x' }, { numero: 3 }, null, 'x'])), ['1255']);
    assert.deepEqual(numerosDeRepercussaoGeral(n('x')), []);
    assert.deepEqual(numerosDeRepercussaoGeral(n(undefined)), []);
  });

  it('ids que o próprio nó liga: tema do STJ, tema e súmulas citados por uma súmula do STF; formato torto é ignorado', () => {
    const n = (detalhes: Record<string, unknown>): NoTese => ({ id: 'STF-SV-55', tipo: 'sumula', rotulo: 'x', tribunal: 'STF', numero_referencia: null, descricao: '', dispositivo_id: null, detalhes, origem_dado: 'curado', fontes: [], validado_por: null, validado_em: null, atualizado_em: '2026-10-22' });
    assert.deepEqual(
      idsLigadosPeloProprioNo(n({ repercussaoGeral: [{ numero: '1255' }], temasRg: [{ numero: '6' }, { numero: '1255' }], sumulasCorrelatas: [{ id: 'STF-SUMULA-680' }, { id: 'STF-SV-9' }, { id: 'qualquer-coisa' }, { id: 5 }, null] })),
      ['STF-RG-1255', 'STF-RG-6', 'STF-SUMULA-680', 'STF-SV-9']
    );
    assert.deepEqual(idsLigadosPeloProprioNo(n({})), []);
  });

  it('ids que o próprio nó liga no STJ: súmula originada ou citada por um tema; tema ligado a uma súmula', () => {
    assert.deepEqual(idsLigadosPeloProprioNo(no({ sumulaOriginada: '378', referenciaSumular: '444', repercussaoGeral: [] })), ['STJ-SUMULA-378', 'STJ-SUMULA-444']);
    const sumula: NoTese = { ...no({ temasStj: [{ numero: '14' }, { numero: 'x' }] }), id: 'STJ-SUMULA-378', tipo: 'sumula' };
    assert.deepEqual(idsLigadosPeloProprioNo(sumula), ['STJ-TEMA-14']);
    // Número de súmula em nó que não é precedente do STJ não vira ligação
    assert.deepEqual(idsLigadosPeloProprioNo({ ...no({ sumulaOriginada: '378' }), tribunal: 'STF' }), []);
  });

  it('a lista diz "aprovada em" para súmula e "julgado em" para precedente', () => {
    const base = { id: 'x', rotulo: 'x', tribunal: 'STF', numero_referencia: null, descricao: '', dispositivo_id: null, detalhes: { dataJulgamento: '2015-06-18', orgaoJulgador: 'Tribunal Pleno' }, origem_dado: 'curado' as const, fontes: [], validado_por: null, validado_em: null, atualizado_em: '2026-10-22' };
    assert.equal(resumoDoNo({ ...base, tipo: 'sumula' }, dc), 'aprovada em 18/06/2015 · Tribunal Pleno');
    assert.equal(resumoDoNo({ ...base, tipo: 'precedente' }, dc), 'julgado em 18/06/2015 · Tribunal Pleno');
  });
});

describe('Aplicação do tema na tela (F4-02)', () => {
  const n = (aplicacao: unknown): NoTese => ({ id: 'STF-RG-660', tipo: 'tema', rotulo: 'x', tribunal: 'STF', numero_referencia: null, descricao: '', dispositivo_id: null, detalhes: { aplicacao }, origem_dado: 'curado', fontes: [], validado_por: null, validado_em: null, atualizado_em: '2026-10-22' });

  it('lê a contagem com os anos em ordem e os anos possivelmente incompletos; formato torto vira nulo', () => {
    const a = aplicacaoDoNo(n({ total: 8890, porAno: { '2022': 5, '2020': 7, '2021': 'x' }, de: '2020-01-06', ate: '2026-10-21', anosPossivelmenteIncompletos: ['2024', 3] }))!;
    assert.deepEqual(a.porAno, [['2020', 7], ['2022', 5]]);
    assert.deepEqual(a.anosPossivelmenteIncompletos, ['2024']);
    assert.equal(aplicacaoDoNo(n(undefined)), null);
    assert.equal(aplicacaoDoNo(n({ total: '8890', porAno: {}, de: 'a', ate: 'b' })), null);
    assert.equal(aplicacaoDoNo(n({ total: 1, de: '2020-01-01', ate: '2026-01-01' })), null);
  });

  it('o total em português: milhar, singular, zero e o período', () => {
    const base = { porAno: [] as Array<[string, number]>, de: '2020-01-06', ate: '2026-10-21', anosPossivelmenteIncompletos: [] };
    assert.equal(textoDoTotalDeAplicacao({ ...base, total: 8890 }), '8.890 decisões entre 2020 e 2026');
    assert.equal(textoDoTotalDeAplicacao({ ...base, total: 1 }), '1 decisão entre 2020 e 2026');
    assert.equal(textoDoTotalDeAplicacao({ ...base, total: 0 }), 'nenhuma decisão registrada entre 2020 e 2026');
  });
});

describe('Espécies do TeseMap: o STJ separado por espécie', () => {
  const de = (id: string, tipo: string) => ({ id, tipo });

  it('reconhece a espécie pelo começo do id, mesmo com o banco guardando tudo como precedente', () => {
    assert.equal(especieDoNo(de('STJ-TEMA-1076', 'precedente'))?.curto, 'Tema repetitivo');
    assert.equal(especieDoNo(de('STJ-IAC-5', 'precedente'))?.curto, 'IAC');
    assert.equal(especieDoNo(de('STF-RG-1255', 'precedente'))?.curto, 'Repercussão geral');
    assert.equal(especieDoNo(de('STF-RG-118', 'tema'))?.curto, 'Repercussão geral');
    for (const id of ['STF-ADI-5766', 'STF-ADC-43', 'STF-ADO-26', 'STF-ADPF-347']) assert.equal(especieDoNo(de(id, 'precedente'))?.curto, 'Controle concentrado');
  });

  it('súmula e dispositivo vêm do tipo; o que ninguém conhece fica sem espécie', () => {
    assert.equal(especieDoNo(de('STJ-SUMULA-479', 'sumula'))?.curto, 'Súmula');
    assert.equal(especieDoNo(de('STF-SV-13', 'sumula'))?.curto, 'Súmula');
    assert.equal(especieDoNo(de('NV|cpc-85', 'dispositivo'))?.curto, 'Dispositivo');
    assert.equal(especieDoNo(de('OUTRO-1', 'conceito')), null);
  });

  it('o filtro só oferece as espécies que cabem no tribunal escolhido', () => {
    assert.equal(especiesDoTribunal('').length, ESPECIES.length);
    const stj = especiesDoTribunal('STJ').map(e => e.id);
    assert.ok(stj.includes('tema-stj') && stj.includes('sumula'));
    assert.ok(!stj.includes('rg-stf') && !stj.includes('dispositivo'));
    const stf = especiesDoTribunal('STF').map(e => e.id);
    assert.ok(stf.includes('rg-stf') && stf.includes('controle-stf') && !stf.includes('tema-stj'));
  });

  it('as espécies têm id e prefixo únicos, e cada uma filtra por prefixo ou por tipo', () => {
    assert.equal(new Set(ESPECIES.map(e => e.id)).size, ESPECIES.length);
    for (const e of ESPECIES) assert.ok(!!e.prefixo !== !!e.tipo, e.id);
  });

  it('só envia o prefixo ao banco quando há filtro por espécie', async () => {
    const chamadas: Array<Record<string, unknown>> = [];
    const db = { rpc: async (_nome: string, args: Record<string, unknown>) => { chamadas.push(args); return { data: [], error: null }; } };
    await buscarNos(db as never, { texto: 'honorários', tribunal: '', tipo: '' });
    await buscarNos(db as never, { texto: '', tribunal: 'STJ', tipo: '', prefixo: 'STJ-TEMA-' });
    assert.ok(!('prefixo' in chamadas[0]));
    assert.equal(chamadas[1].prefixo, 'STJ-TEMA-');
    assert.equal(chamadas[1].tribunal, 'STJ');
    assert.equal(chamadas[1].tipo, null);
  });
});
