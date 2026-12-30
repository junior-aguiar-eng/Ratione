import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { copyFileSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { nosDosPrecedentesStj } from '../banco/nos-stj';
import { lerCsv } from './csv';
import { gravarConjunto, selecionarRecurso } from './coletar';
import { conciliarLeitura, ehSituacaoCancelada, lerPrecedentes, LIMITE_SEM_TIPO, temTeseFirmada, type PrecedenteStj, type RegistroSemTipo } from './precedentes';
import { carregarPrecedentesStj, manifestoStj, paraPrecedenteDoNucleo } from './corpus';

const CORPUS_STJ = join(__dirname, '..', '..', 'corpus', 'stj');

const TEMAS_CAB =
  'sequencialPrecedente,tipoPrecedente,numeroPrecedente,dataPrimeiraAfetacao,dataJulgamento,dataPublicacaoAcordao,situacao,informacoesComplementares,questaoSubmetidaAJulgamento,teseFirmada,anotacoesNUGEPNAC,delimitacaoJulgado,entendimentoAnterior,referenciaLegislativa,referenciaSumular,sumulaOriginada,audienciaPublica,dataAudienciaPublica,orgaoJulgador,Assuntos,numeroRepercussaoGeralSTF,descricaoRepercussaoGeral';
const PROC_CAB =
  'sequencialPrecedente,tipoPrecedente,numeroPrecedente,Processo,numeroRegistro,ministroRelator,leadingCase,dataAfetacao,dataPublicacaoAfetacao,observacaoAfetacao,NOME_MINISTRO_AFETACAO,dataVistaMPF,dataJulgamento,dataPbulicacaoAcordao,processoSTF,dataRemessaSTF,situacaoProcessoSTF,tribunalOrigem,siglaTribunalOrigem,siglaRegiaoOrigem,origemUF,tipoJusticaOrigem,quantidadeProcessosSuspensoNaOrigem,dataPublicacaoEmbargosDeDeclaração,Desafetação,Embargos de Divergência';

const tema = (c: Record<string, string>) =>
  TEMAS_CAB.split(',').map(k => (k in c ? `"${c[k].replace(/"/g, '""')}"` : '')).join(',');

describe('Leitor de CSV (F4-01)', () => {
  it('campo entre aspas com vírgula, quebra de linha e aspas duplicadas; BOM e CRLF', () => {
    const r = lerCsv('﻿a,b,c\r\n1,"x, y","linha 1\nlinha 2 ""citada"""\r\n2,,\r\n');
    assert.deepEqual(r, [
      { a: '1', b: 'x, y', c: 'linha 1\nlinha 2 "citada"' },
      { a: '2', b: '', c: '' }
    ]);
  });

  it('linha com número de campos errado ou aspas sem fechamento: erro, não dado torto', () => {
    assert.throws(() => lerCsv('a,b\n1,2,3\n'), /linha 2 tem 3 campos/);
    assert.throws(() => lerCsv('a,b\n1,"2\n'), /aspas sem fechamento/);
  });
});

describe('Precedentes qualificados do STJ (F4-01)', () => {
  const base = { sequencialPrecedente: '3020', tipoPrecedente: 'Tema', numeroPrecedente: '1076', dataJulgamento: '2022-03-16', situacao: 'Acórdão Publicado - RE Pendente', teseFirmada: 'i) A fixação...' };
  const procs = `${PROC_CAB}\n3020,,1076,REsp 1906623,202003012345,"MIN. TESTE",S,2020-12-04,,,,,2022-03-16,2022-05-31,RE 1,,,Tribunal Regional Federal da 3ª Região,TRF3,SE,SP,Justiça Federal,0,,N,\n`;

  it('junta as linhas repetidas, somando os Temas de Repercussão Geral do STF, e liga os processos', () => {
    const csv = `${TEMAS_CAB}\n${tema({ ...base, numeroRepercussaoGeralSTF: '1255', descricaoRepercussaoGeral: 'Honorários' })}\n${tema({ ...base, numeroRepercussaoGeralSTF: '1256', descricaoRepercussaoGeral: 'Outro' })}\n${tema({ ...base, numeroRepercussaoGeralSTF: '1255', descricaoRepercussaoGeral: 'Honorários' })}\n`;
    const [p] = lerPrecedentes(csv, procs).precedentes;
    assert.equal(p.id, 'STJ-TEMA-1076');
    assert.deepEqual(p.repercussaoGeral.map(x => x.numero), ['1255', '1256']);
    assert.equal(p.processos.length, 1);
    assert.equal(p.processos[0].leadingCase, true);
    assert.equal(p.processos[0].siglaTribunalOrigem, 'TRF3');
    assert.equal(p.cancelado, false);
    assert.equal(p.dataPrimeiraAfetacao, null);
  });

  it('tipo não vazio desconhecido recusa a leitura e diz quantidade, valor, sequenciais e origem, com ou sem linhas em quarentena', () => {
    const vazia = tema({ ...base, sequencialPrecedente: '4781', tipoPrecedente: ' ', numeroPrecedente: '1475' });
    // Rótulo cortado, como na cópia que o STJ publicou em 13/11/2026
    const cortada = tema({ ...base, sequencialPrecedente: '1601', tipoPrecedente: 'Controvérsi', numeroPrecedente: '1' });
    for (const linhas of [[tema(base), cortada, cortada], [vazia, tema(base), cortada, cortada]]) {
      assert.throws(() => lerPrecedentes([TEMAS_CAB, ...linhas].join('\n'), procs, 'https://origem/temas.csv'), /Temas\.csv.*desconhecido em 2 linhas.*Controvérsi.*1601.*https:\/\/origem\/temas\.csv/s);
    }
    const conflito = tema({ ...base, numeroPrecedente: '12' });
    assert.throws(() => lerPrecedentes([TEMAS_CAB, tema(base), conflito].join('\n'), procs), /dois precedentes/);
  });

  it('tipo desconhecido, número inválido, data inexistente ou coluna que sumiu: a leitura falha', () => {
    assert.throws(() => lerPrecedentes(`${TEMAS_CAB}\n${tema({ ...base, tipoPrecedente: 'Súmula' })}\n`, procs), /tipoPrecedente.*Súmula/);
    assert.throws(() => lerPrecedentes(`${TEMAS_CAB}\n${tema({ ...base, numeroPrecedente: 'x' })}\n`, procs), /número inválido/);
    assert.throws(() => lerPrecedentes(`${TEMAS_CAB}\n${tema({ ...base, dataJulgamento: '2022-02-30' })}\n`, procs), /data inexistente/);
    const semTese = TEMAS_CAB.split(',').filter(c => c !== 'teseFirmada');
    const linha = semTese.map(() => '"1"').join(',');
    assert.throws(() => lerPrecedentes(`${semTese.join(',')}\n${linha}\n`, procs), /faltam colunas teseFirmada/);
  });

  it('não decide a tese ou a situação de um sequencial repetido pela ordem do CSV', () => {
    for (const alteracao of [{ teseFirmada: '' }, { teseFirmada: 'Outra' }, { situacao: 'Cancelado' }]) {
      const diferente = tema({ ...base, ...alteracao });
      for (const registros of [[tema(base), diferente], [diferente, tema(base)]]) {
        assert.throws(() => lerPrecedentes([TEMAS_CAB, ...registros].join('\n'), procs), /3020.*divergente/);
      }
    }
  });

  it('adaptador para o núcleo: só tema ou IAC com tese e não cancelado', () => {
    const csv = `${TEMAS_CAB}\n${tema(base)}\n${tema({ ...base, sequencialPrecedente: '1', numeroPrecedente: '5', teseFirmada: '' })}\n${tema({ ...base, sequencialPrecedente: '2', numeroPrecedente: '6', situacao: 'Cancelada' })}\n${tema({ ...base, sequencialPrecedente: '3', tipoPrecedente: 'Controvérsia', numeroPrecedente: '7' })}\n`;
    const ps = lerPrecedentes(csv, procs).precedentes;
    const m = manifestoStj();
    assert.deepEqual(ps.map(p => [p.id, paraPrecedenteDoNucleo(p, m)?.id ?? null]), [
      ['STJ-CONTROVERSIA-7', null],
      ['STJ-TEMA-5', null],
      ['STJ-TEMA-6', null],
      ['STJ-TEMA-1076', 'STJ-TEMA-1076']
    ]);
  });

  it('o aviso "*Aguardando a publicação do acórdão" do STJ não é tese: não vira precedente nem nó (5 casos em 22/10/2026)', () => {
    const csv = `${TEMAS_CAB}\n${tema({ ...base, sequencialPrecedente: '9', numeroPrecedente: '50', situacao: 'Mérito Julgado', teseFirmada: '*Aguardando a publicação do acórdão do julgamento de mérito.' })}\n`;
    const [p] = lerPrecedentes(csv, procs).precedentes;
    assert.equal(p.tese, '*Aguardando a publicação do acórdão do julgamento de mérito.', 'o dado cru fica como o STJ publicou');
    assert.equal(temTeseFirmada(p), false);
    assert.equal(paraPrecedenteDoNucleo(p, manifestoStj()), null);
    assert.equal(temTeseFirmada({ tese: 'É legítima a cobrança.' }), true);
    assert.equal(temTeseFirmada({ tese: null }), false);
  });
  it('variantes de cancelado reconhecem qualificadores sem falso positivo em situações ativas', () => {
    assert.equal(ehSituacaoCancelada('Cancelada'), true);
    assert.equal(ehSituacaoCancelada('Cancelado (Parcial)'), true);
    assert.equal(ehSituacaoCancelada('Cancelada - revisão'), true);
    assert.equal(ehSituacaoCancelada('Acórdão Publicado'), false);
    const csv = `${TEMAS_CAB}\n${tema({ ...base, sequencialPrecedente: '11', numeroPrecedente: '70', situacao: 'Cancelado (Parcial)' })}\n`;
    const [p] = lerPrecedentes(csv, procs).precedentes;
    assert.equal(p.cancelado, true);
    assert.equal(paraPrecedenteDoNucleo(p, manifestoStj()), null);
  });
});

describe('Registros do STJ sem tipo: quarentena na leitura (F4-07)', () => {
  const linha = (sequencial: string, tipo: string, numero: string, sobre: Record<string, string> = {}) =>
    tema({ sequencialPrecedente: sequencial, tipoPrecedente: tipo, numeroPrecedente: numero, situacao: 'Relevância reconhecida', ...sobre });
  const ler = (...linhas: string[]) => lerPrecedentes([TEMAS_CAB, ...linhas].join('\n'), `${PROC_CAB}\n3020${','.repeat(25)}\n`);

  it('um registro sem tipo não derruba a leitura: as linhas válidas são lidas e ele fica em quarentena, contado e identificado', () => {
    const { precedentes, quarentena } = ler(
      linha('4781', '', '1475', { numeroRepercussaoGeralSTF: '852' }),
      linha('3020', 'Tema', '1076', { teseFirmada: 'i) A fixação...' }),
      linha('4781', ' ', '1475', { numeroRepercussaoGeralSTF: '1209' }),
      linha('4782', '', '1476')
    );
    assert.deepEqual(precedentes.map(p => p.id), ['STJ-TEMA-1076']);
    assert.deepEqual(quarentena, [{ sequencial: '4781', numero: '1475', linhas: 2 }, { sequencial: '4782', numero: '1476', linhas: 1 }]);
  });

  it('basta uma linha sem tipo para o sequencial inteiro esperar, em qualquer ordem: parte das linhas não é versão íntegra', () => {
    const comTipo = linha('3020', 'Tema', '1076', { numeroRepercussaoGeralSTF: '1255' });
    const semTipo = linha('3020', '', '1076', { numeroRepercussaoGeralSTF: '1256' });
    for (const linhas of [[comTipo, semTipo], [semTipo, comTipo]]) {
      assert.deepEqual(ler(...linhas), { precedentes: [], quarentena: [{ sequencial: '3020', numero: '1076', linhas: 2 }] });
    }
  });

  it('registro sem tipo que não se consegue acompanhar é erro: sem sequencial ou com dois números no mesmo sequencial', () => {
    assert.throws(() => ler(linha('3020', 'Tema', '1076'), linha(' ', '', '1475')), /sequencial ausente/);
    assert.throws(() => ler(linha('4781', '', '1475'), linha('4781', '', '1476')), /4781.*dois precedentes/);
    assert.throws(() => ler(linha('3020', 'Tema', '1076'), linha('3020', '', '1077')), /3020.*dois precedentes/);
  });
});

describe('Conciliação da leitura com o corpus: última versão íntegra e limites (F4-07)', () => {
  const real = carregarPrecedentesStj();
  const tema1076 = real.find(p => p.id === 'STJ-TEMA-1076')!;
  const semTipo = (p: PrecedenteStj): RegistroSemTipo => ({ sequencial: p.sequencial, numero: String(p.numero), linhas: 1 });
  const sem = (...fora: PrecedenteStj[]) => real.filter(p => !fora.includes(p));

  it('quem já estava no corpus e perdeu o tipo mantém a última versão; o novo fica de fora, sem tipo presumido', () => {
    const novo = { sequencial: '999001', numero: '9901', linhas: 3 };
    const r = conciliarLeitura(real, { precedentes: sem(tema1076), quarentena: [novo, semTipo(tema1076)] }, '2026-10-22');
    assert.deepEqual(r.precedentes, real);
    assert.deepEqual(r.quarentena, {
      linhas: 4,
      novos: [novo],
      mantidos: [{ sequencial: '3020', numero: '1076', linhas: 1, id: 'STJ-TEMA-1076', versaoDe: '2026-10-22' }]
    });
    // Mantida duas leituras seguidas: a data continua a da versão íntegra, não a da leitura anterior
    const jaMantido = { ...tema1076, mantidoDe: { lidoEm: '2026-10-22', modificadoEm: '2026-10-09' } };
    const segunda = conciliarLeitura([...sem(tema1076), jaMantido], { precedentes: sem(tema1076), quarentena: [semTipo(tema1076)] }, '2026-12-29');
    assert.equal(segunda.quarentena.mantidos[0].versaoDe, '2026-10-22');
  });

  it('ausência continua sendo erro: sumir do arquivo, trocar de número sem tipo ou voltar com outro sequencial não vira exclusão nem substituição', () => {
    const ler = (precedentes: PrecedenteStj[], quarentena: RegistroSemTipo[]) => () => conciliarLeitura(real, { precedentes, quarentena }, '2026-10-22');
    assert.throws(ler(sem(tema1076), []), /ausente.*STJ-TEMA-1076/);
    assert.throws(ler(sem(tema1076), [{ ...semTipo(tema1076), numero: '9999' }]), /ausente.*STJ-TEMA-1076/);
    assert.throws(ler([...sem(tema1076), { ...tema1076, sequencial: '999002' }], [semTipo(tema1076)]), /STJ-TEMA-1076 repetido/);
  });

  it('quarentena até o limite passa; um registro acima, no arquivo ou entre os já conhecidos, é erro com quantidade, sequenciais e origem', () => {
    const novos = (n: number) => Array.from({ length: n }, (_, i) => ({ sequencial: String(990000 + i), numero: String(9000 + i), linhas: 1 }));
    const ler = (perdem: number, novosSemTipo: number) => () =>
      conciliarLeitura(real, { precedentes: real.slice(perdem), quarentena: [...real.slice(0, perdem).map(semTipo), ...novos(novosSemTipo)] }, '2026-10-22', 'https://origem/temas.csv');
    // No limite do arquivo: n registros entre real.length + n
    const { doArquivo, doCorpus } = LIMITE_SEM_TIPO;
    const cabemNoArquivo = Math.floor((real.length * doArquivo) / (1 - doArquivo));
    const cabemNoCorpus = Math.floor(real.length * doCorpus);
    assert.doesNotThrow(ler(0, cabemNoArquivo));
    assert.throws(ler(0, cabemNoArquivo + 1), e => /acima do limite/.test(String(e)) && String(e).includes(String(cabemNoArquivo + 1)) && /990000/.test(String(e)) && /https:\/\/origem\/temas\.csv/.test(String(e)));
    assert.doesNotThrow(ler(cabemNoCorpus, 0));
    assert.throws(ler(cabemNoCorpus + 1, 0), /acima do limite/);
  });
});

describe('Coleta com registros sem tipo: o que fica gravado (F4-07)', () => {
  it('guarda as linhas originais da última versão íntegra, relê com a data dela e a larga quando o STJ devolve o tipo', () => {
    const pasta = mkdtempSync(join(tmpdir(), 'ratione-stj-'));
    try {
      for (const f of readdirSync(CORPUS_STJ)) copyFileSync(join(CORPUS_STJ, f), join(pasta, f));
      const inicial = manifestoStj();
      const antes = carregarPrecedentesStj().find(p => p.id === 'STJ-TEMA-1076')!;
      const original = (nome: string) => gunzipSync(readFileSync(join(CORPUS_STJ, nome))).toString('utf-8');
      const coletar = (lidoEm: string, temas: string) => {
        const bytes = { 'Temas.csv': Buffer.from(temas), 'Processos.csv': Buffer.from(original('processos.csv.gz')) };
        const arquivos = inicial.arquivos.map(a => ({ ...a, sha256: createHash('sha256').update(bytes[a.nome]).digest('hex') }));
        gravarConjunto({ manifesto: { ...inicial, lidoEm, arquivos }, bytes, ...lerPrecedentes(temas, original('processos.csv.gz')) }, pasta);
        return { gravado: carregarPrecedentesStj(pasta).find(p => p.id === 'STJ-TEMA-1076')!, manifesto: manifestoStj(pasta) };
      };
      const comTipo = original('temas.csv.gz');
      // O registro perde o tipo e, na mesma linha, o STJ troca a tese: a troca não pode entrar sem o tipo
      const semTipo = comTipo.replace(/^3020,Tema,/gm, '3020,,').replace(/^(3020,,.*?)i\) A fixação dos honorários/ms, '$1i) TESE TROCADA dos honorários');
      assert.notEqual(semTipo, comTipo);

      const primeira = coletar('2027-01-05', semTipo);
      const { mantidoDe, ...versao } = primeira.gravado;
      assert.deepEqual(versao, antes, 'tese, repercussão geral e processos como na última leitura íntegra');
      assert.equal(mantidoDe?.lidoEm, inicial.lidoEm);
      assert.equal(primeira.manifesto.lidoEm, '2027-01-05');
      assert.ok(primeira.manifesto.quarentena.mantidos.some(q => q.id === 'STJ-TEMA-1076' && q.versaoDe === inicial.lidoEm));

      const segunda = coletar('2027-01-12', semTipo);
      assert.equal(segunda.gravado.mantidoDe?.lidoEm, inicial.lidoEm, 'a versão continua datada da leitura em que o tipo existia');

      const mantidos = join(pasta, 'mantidos.json');
      const intacto = readFileSync(mantidos, 'utf-8');
      writeFileSync(mantidos, intacto.replace('apreciação equitativa', 'apreciação livre'));
      assert.throws(() => carregarPrecedentesStj(pasta), /mantidos\.json: SHA-256 não confere/);
      writeFileSync(mantidos, intacto);

      const terceira = coletar('2027-01-19', comTipo);
      assert.equal(terceira.gravado.mantidoDe, undefined);
      assert.ok(!terceira.manifesto.quarentena.mantidos.some(q => q.id === 'STJ-TEMA-1076'));
    } finally {
      rmSync(pasta, { recursive: true });
    }
  });

  it('a procedência de quem ficou na versão anterior traz a data dessa versão, não a da leitura nova', () => {
    const m = manifestoStj();
    const p = { ...carregarPrecedentesStj().find(x => x.id === 'STJ-TEMA-1076')!, mantidoDe: { lidoEm: '2026-10-22', modificadoEm: '2026-10-09' } };
    const nova = { ...m, lidoEm: '2027-01-05' };
    const [no] = nosDosPrecedentesStj([p], nova);
    assert.equal(no.atualizado_em, '2026-10-22');
    for (const fonte of [no.fontes[0], paraPrecedenteDoNucleo(p, nova)!.procedencia.fontes[0]]) {
      assert.equal(fonte.lidoEm, '2026-10-22');
      assert.match(fonte.lido, /modificado em 2026-10-09.*última versão com o tipo informado/);
    }
    const { mantidoDe: _, ...normal } = p;
    assert.equal(nosDosPrecedentesStj([normal], nova)[0].fontes[0].lidoEm, '2027-01-05');
  });
});

describe('Corpus do STJ no repositório (F4-01)', () => {
  const todos = carregarPrecedentesStj();
  const m = manifestoStj();

  it('seleciona os dois recursos pelo manifesto mesmo com nomes duplicados e ordem invertida', () => {
    for (const a of m.arquivos) {
      const id = a.url.split('/resource/')[1].split('/')[0];
      const certo = { id, name: a.nome, url: a.url, last_modified: null };
      const outro = { ...certo, id: 'outro', url: a.url.replace(id, 'outro') };
      for (const lista of [[certo, outro], [outro, certo]]) assert.equal(selecionarRecurso(lista, a), certo);
      for (const lista of [[outro], [certo, certo], [{ ...certo, url: outro.url }]]) {
        assert.throws(() => selecionarRecurso(lista, a), e => String(e).includes(id) && String(e).includes(a.nome));
      }
    }
  });

  it('os bytes conferem com o manifesto (SHA-256), que registra conjunto, licença, URLs e datas', () => {
    assert.match(m.licenca, /Creative Commons/);
    assert.equal(m.arquivos.length, 2);
    assert.ok(m.arquivos.every(a => /^[0-9a-f]{64}$/.test(a.sha256) && a.url.startsWith('https://dadosabertos.web.stj.jus.br/')));
    assert.match(m.lidoEm, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(todos.length > 2000);
  });

  it('invariantes: id único, tipo conhecido, tese só quando há texto, cancelado coerente com a situação', () => {
    assert.equal(new Set(todos.map(p => p.id)).size, todos.length);
    assert.ok(todos.every(p => /^STJ-(TEMA|CONTROVERSIA|IAC|SIRDR|PUIL)-\d+$/.test(p.id)));
    assert.ok(todos.every(p => p.tese === null || p.tese.length > 0));
    assert.ok(todos.every(p => p.cancelado === ehSituacaoCancelada(p.situacao)));
  });

  it('a quarentena do manifesto é a dos bytes: novos fora do corpus, conhecidos na última versão íntegra (F4-07)', () => {
    const linhas = lerCsv(gunzipSync(readFileSync(join(CORPUS_STJ, 'temas.csv.gz'))).toString('utf-8')).filter(l => !l.tipoPrecedente.trim());
    const { novos, mantidos, linhas: quantas } = m.quarentena;
    const sequenciais = (lista: RegistroSemTipo[]) => lista.map(q => q.sequencial);
    assert.equal(quantas, linhas.length);
    assert.deepEqual(new Set([...sequenciais(novos), ...sequenciais(mantidos)]), new Set(linhas.map(l => l.sequencialPrecedente)));
    const porSequencial = new Map(todos.map(p => [p.sequencial, p]));
    assert.ok(novos.every(q => !porSequencial.has(q.sequencial)));
    assert.ok(mantidos.every(q => porSequencial.get(q.sequencial)?.id === q.id && porSequencial.get(q.sequencial)?.mantidoDe?.lidoEm === q.versaoDe));
    assert.equal(todos.filter(p => p.mantidoDe).length, mantidos.length);
  });

  it('Tema 1076 (honorários por equidade): tese, órgão, repercussão geral 1255 e processos, como no grafo curado do TeseMap', () => {
    const p = todos.find(x => x.id === 'STJ-TEMA-1076')!;
    assert.match(p.tese!, /apreciação equitativa/);
    assert.equal(p.orgaoJulgador, 'CE');
    assert.equal(p.dataJulgamento, '2022-03-16');
    assert.ok(p.repercussaoGeral.some(r => r.numero === '1255'));
    assert.ok(p.processos.length >= 2);
    const nucleo = paraPrecedenteDoNucleo(p, m)!;
    assert.equal(nucleo.tipo, 'stj_repetitivo');
    assert.equal(nucleo.numeroOuTema, 'Tema 1076');
    assert.equal(nucleo.procedencia.fontes[0].lidoEm, m.lidoEm);
  });
});
