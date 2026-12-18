import assert from 'node:assert/strict';
import { homologarAutos } from './homologacao';
import { consolidarAceite } from '../../../src/lib/autos/aceite';

async function executar() {
  if (process.argv.length !== 2) throw new Error('Ensaio sem argumentos ou arquivos externos.');
  const casos = [];
  for (const paginas of [100, 500, 1000] as const) {
    const inicio = performance.now();
    const caso = await homologarAutos(paginas);
    assert.equal(caso.paginas, paginas);
    assert.equal(caso.ocr, 1);
    assert.equal(caso.mistas, 1);
    assert.equal(caso.estornoParcial, 1);
    assert.equal(caso.referenciasCorretas, 11 + 5 * Math.ceil((paginas - 4) / 50));
    assert.equal(caso.chamadas, 7 + Math.ceil((paginas - 4) / 50));
    assert.equal(caso.conflitos, 1);
    assert.equal(caso.unidades, 1);
    assert.ok(caso.custoEstimadoUsd > 0);
    casos.push({ ...caso, segundos: Math.round(performance.now() - inicio) / 1000 });
  }
  const aceite = consolidarAceite(casos);
  assert.equal(aceite.estado, 'aguarda_revisao_humana');
  assert.equal(aceite.cobrancaRealUsd, 0);
  const estornos = casos.reduce((total, c) => total + c.estornoParcial, 0);
  console.log(JSON.stringify({ entregas: aceite, ensaiosSemOcr: { estornos, casos: casos.length } }, null, 2));
}

void executar();
