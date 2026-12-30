import { describe, it } from 'node:test';
import assert from 'node:assert';
import { calcularPrazoMaterial } from './materiais';

describe('Prazos materiais (F2-14)', () => {
  it('mandado de segurança: 120 dias corridos, sem o dia da ciência', () => {
    const r = calcularPrazoMaterial({ tipo: 'mandado_seguranca', dataInicio: '2026-03-02' });
    assert.strictEqual(r.dataLimite, '2026-06-30');
    assert.strictEqual(r.dataAlternativa, undefined);
    assert.strictEqual(r.prorrogado, false);
  });

  it('mandado de segurança: o recesso não suspende (CC 207): ciência em 05/01 vence em 05/05', () => {
    assert.strictEqual(calcularPrazoMaterial({ tipo: 'mandado_seguranca', dataInicio: '2026-01-05' }).dataLimite, '2026-05-05');
    // atravessa 20/12 a 20/01 sem contar a mais
    assert.strictEqual(calcularPrazoMaterial({ tipo: 'mandado_seguranca', dataInicio: '2025-12-10' }).dataLimite, '2026-04-09');
  });

  it('mandado de segurança: vencimento em domingo fica no 120º dia, com a prorrogação só como alternativa', () => {
    const r = calcularPrazoMaterial({ tipo: 'mandado_seguranca', dataInicio: '2026-03-07' });
    assert.strictEqual(r.dataLimite, '2026-07-05');
    assert.strictEqual(r.dataAlternativa, '2026-07-06');
    assert.match(r.descricaoAlternativa!, /jurisprudência/);
  });

  it('mandado de segurança: vencimento em feriado (7/9) também fica no 120º dia', () => {
    const r = calcularPrazoMaterial({ tipo: 'mandado_seguranca', dataInicio: '2026-05-10', tribunalId: 'TJSP', uf: 'SP' });
    assert.strictEqual(r.dataLimite, '2026-09-07');
    assert.strictEqual(r.dataAlternativa, '2026-09-08');
  });

  it('ação rescisória: mesmo dia e mês, 2 anos depois, sem prorrogação em dia útil', () => {
    const r = calcularPrazoMaterial({ tipo: 'acao_rescisoria', dataInicio: '2024-08-12' });
    assert.strictEqual(r.dataLimite, '2026-08-12');
    assert.strictEqual(r.prorrogado, false);
  });

  it('ação rescisória: vencimento em recesso prorroga ao primeiro dia útil (art. 975, § 1º)', () => {
    const r = calcularPrazoMaterial({ tipo: 'acao_rescisoria', dataInicio: '2024-12-20' });
    assert.strictEqual(r.dataLimite, '2027-01-21');
    assert.strictEqual(r.prorrogado, true);
  });

  it('ação rescisória: férias forenses do STJ em julho prorrogam o vencimento', () => {
    const r = calcularPrazoMaterial({ tipo: 'acao_rescisoria', dataInicio: '2024-07-10', tribunalId: 'STJ' });
    assert.strictEqual(r.dataLimite, '2026-08-03');
    assert.strictEqual(r.prorrogado, true);
  });

  it('ação rescisória: Corpus Christi conferido no TJSP (04 e 05/06/2026) prorroga para 08/06', () => {
    const r = calcularPrazoMaterial({ tipo: 'acao_rescisoria', dataInicio: '2024-06-04', tribunalId: 'TJSP', uf: 'SP' });
    assert.strictEqual(r.dataLimite, '2026-06-08');
    assert.strictEqual(r.dataAlternativa, undefined);
  });

  it('ação rescisória: dia pendente (Corpus Christi sem ato) aparece só como alternativa', () => {
    const r = calcularPrazoMaterial({ tipo: 'acao_rescisoria', dataInicio: '2024-06-04' });
    assert.strictEqual(r.dataLimite, '2026-06-04');
    assert.strictEqual(r.dataAlternativa, '2026-06-05');
  });

  it('ação rescisória: 29/02 sem correspondência adota o dia mais cedo e avisa', () => {
    const r = calcularPrazoMaterial({ tipo: 'acao_rescisoria', dataInicio: '2024-02-29' });
    assert.strictEqual(r.memoriaCalculo[1].data, '2026-02-28');
    assert.strictEqual(r.dataLimite, '2026-03-02'); // 28/02 é sábado; 01/03 é domingo
    assert.ok(r.avisos.some(a => a.includes('não existe dois anos depois')));
  });

  it('rejeita data inválida', () => {
    assert.throws(() => calcularPrazoMaterial({ tipo: 'mandado_seguranca', dataInicio: '2026-02-30' }), /dataInicio inválida/);
  });
});

describe('Prazos materiais: UF do tribunal', () => {
  it('rescisória que vence em feriado estadual ainda não conferido mostra a alternativa, como o prazo processual', () => {
    // 16/09/2027 (quinta-feira): Emancipação Política de Alagoas, pendente de conferência
    const r = calcularPrazoMaterial({ tipo: 'acao_rescisoria', dataInicio: '2025-09-16', tribunalId: 'TJAL' });
    assert.strictEqual(r.dataLimite, '2027-09-16');
    assert.strictEqual(r.dataAlternativa, '2027-09-17');
  });

  it('mandado de segurança no recesso de 2026 em TJ com ato lido (TJPE) mantém data-limite e sugere alternativa pós-recesso, sem inventar 2025', () => {
    const em2026 = calcularPrazoMaterial({ tipo: 'mandado_seguranca', dataInicio: '2026-08-24', tribunalId: 'TJPE' });
    assert.strictEqual(em2026.dataLimite, '2026-12-22');
    assert.strictEqual(em2026.dataAlternativa, '2027-01-07');

    const em2025 = calcularPrazoMaterial({ tipo: 'mandado_seguranca', dataInicio: '2025-08-24', tribunalId: 'TJPE' });
    assert.strictEqual(em2025.dataLimite, '2025-12-22');
    assert.strictEqual(em2025.dataAlternativa, undefined);
  });

  it('Justiça do Trabalho: a suspensão dos prazos em 21 e 22/01/2027 não prorroga a decadência, porque há expediente nesses dias', () => {
    for (const tribunalId of ['TST', 'TRT2', 'TRT14']) {
      const limite = (dataInicio: string) => {
        const r = calcularPrazoMaterial({ tipo: 'acao_rescisoria', dataInicio, tribunalId });
        return [r.dataLimite, r.prorrogado, r.dataAlternativa];
      };
      assert.deepStrictEqual(limite('2025-01-10'), ['2027-01-21', true, undefined], tribunalId); // vence no recesso
      assert.deepStrictEqual(limite('2025-01-21'), ['2027-01-21', false, undefined], tribunalId);
      assert.deepStrictEqual(limite('2025-01-22'), ['2027-01-22', false, undefined], tribunalId);
      const ms = calcularPrazoMaterial({ tipo: 'mandado_seguranca', dataInicio: '2026-09-23', tribunalId });
      assert.deepStrictEqual([ms.dataLimite, ms.dataAlternativa], ['2027-01-21', undefined], tribunalId);
    }
  });

  it('TJCE depois do último dia lido (31/01/2027): o Carnaval de 2027 volta a ser só alternativa', () => {
    const r = calcularPrazoMaterial({ tipo: 'acao_rescisoria', dataInicio: '2025-02-08', tribunalId: 'TJCE' });
    assert.strictEqual(r.dataLimite, '2027-02-08');
    assert.strictEqual(r.dataAlternativa, '2027-02-11');
  });

  it('tribunalId minúsculo ("tjal") resolve UF normalmente nos prazos materiais', () => {
    const r = calcularPrazoMaterial({ tipo: 'acao_rescisoria', dataInicio: '2025-09-16', tribunalId: 'tjal' });
    assert.strictEqual(r.dataLimite, '2027-09-16');
    assert.strictEqual(r.dataAlternativa, '2027-09-17');
  });
});
