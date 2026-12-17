import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { revisarAlcance } from '@ratione/autos';
import { lerPecas } from '../../../src/lib/autos/pecas';
import { criarSessaoExtracao, extrairDocumento } from '../../../src/lib/documentos/extrair';
import { lerLocalmente } from '../../../src/lib/documentos/leitorLocal';
import { simularLeitura } from '../../../src/lib/ia/simularPeca';
import { iniciar, recurso, respostas, volume } from './cenario';

async function ensaiar() {
  const [python, pasta] = process.argv.slice(2);
  const sessao = criarSessaoExtracao(lerLocalmente({ python }));
  const chamadas: string[] = [];
  const simular = (segundo: boolean) => simularLeitura((id, mensagem) => {
    assert.doesNotMatch(mensagem, /Grupo Azul/);
    chamadas.push(id);
    return respostas(segundo)[id];
  });
  async function entrada(documentoId: 'volume' | 'recurso') {
    const bytes = readFileSync(join(pasta, documentoId + '.pdf'));
    const extracao = await extrairDocumento({ bytes, versao: 1, sessao });
    const recortes = documentoId === 'volume' ? volume : recurso;
    assert.equal(extracao.paginacao, 'fisica');
    assert.deepEqual(extracao.marcadores.map(m => m.pagina), recortes.map(r => r.inicio));
    return { documentoId, extracao, recortes, nomesExtras: ['Grupo Azul'] };
  }
  try {
    const primeiro = await entrada('volume');
    const inicial = await lerPecas(iniciar(), primeiro, simular(false));
    const revisto = revisarAlcance(inicial, 'p1', 'Somente a entrega.', { por: 'revisor', em: '2026-01-21' });
    assert.equal(await lerPecas(revisto, primeiro, simular(false)), revisto);
    assert.equal(chamadas.length, 4);
    const fim = await lerPecas(revisto, await entrada('recurso'), simular(true));
    assert.equal(chamadas.length, 7);
    const decisoes = fim.pecas.filter(p => p.tipo === 'decisao');
    const fontes = decisoes.map(d => [d.documentoId, d.comandos[0].dispositivo.pagina]);
    assert.deepEqual(fontes, [['volume', 3], ['recurso', 1]]);
    assert.ok(fim.vigentes.get('p1')?.conflito);
    assert.equal(fim.vigentes.get('p1')?.revisao, undefined);
    assert.equal(fim.historico[0].revisao?.alcance, 'Somente a entrega.');
    console.log(JSON.stringify({
      pecas: fim.pecas.length, eventos: fim.eventos.length, simulacoes: chamadas.length,
      fontes, conflito: fim.vigentes.get('p1')?.conflito, revisoesAnteriores: fim.historico.length
    }));
  } finally {
    sessao.limpar();
  }
}

void ensaiar();
