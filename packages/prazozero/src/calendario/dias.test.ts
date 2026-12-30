import { describe, it } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { TRIBUNAIS_BRASIL } from '@ratione/core';
import { diaDaSemanaIso } from '../datas/civil';
import { obterFeriadosAno, type FeriadoLegal } from './feriados';

type Tipo = 'semExpediente' | 'parcial' | 'facultativo' | 'prazoSuspenso' | 'alerta' | 'alertaParcial';

/** Gravado por `cenarios/oraculo.py`, que transcreve os atos por conta própria (menos os TRTs, que partem do mesmo JSON). */
const oraculo: Record<string, Record<Tipo, string[]>> = JSON.parse(readFileSync(join(__dirname, '../../cenarios/dias-2027.json'), 'utf-8'));

const TIPO: Record<FeriadoLegal['efeito'], Tipo> = {
  nao_util: 'semExpediente',
  expediente_parcial: 'parcial',
  ponto_facultativo: 'facultativo',
  prazo_suspenso: 'prazoSuspenso'
};

describe('PrazoZero: calendário de 2027 do motor e do oráculo, dia a dia', () => {
  it('cobre todos os tribunais do sistema', () => {
    assert.deepStrictEqual(Object.keys(oraculo).sort(), Object.keys(TRIBUNAIS_BRASIL).sort());
  });

  for (const [tribunal, esperado] of Object.entries(oraculo)) {
    it(tribunal, () => {
      const dias: Record<Tipo, string[]> = { semExpediente: [], parcial: [], facultativo: [], prazoSuspenso: [], alerta: [], alertaParcial: [] };
      for (const f of obterFeriadosAno(2027, TRIBUNAIS_BRASIL[tribunal].uf, tribunal).values()) {
        if ([0, 6].includes(diaDaSemanaIso(f.data))) continue;
        const pendente = f.verificacao === 'pendente';
        dias[pendente ? (f.efeito === 'expediente_parcial' ? 'alertaParcial' : 'alerta') : TIPO[f.efeito]].push(f.data.slice(5));
      }
      for (const lista of Object.values(dias)) lista.sort();
      assert.deepStrictEqual(dias, esperado);
    });
  }
});
