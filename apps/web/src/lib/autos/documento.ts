import type { CasoAutosV1 } from '@ratione/autos';
import type { ResultadoExtracao } from '../documentos/extrair';
import { paginasParaLeitura } from '../documentos/paginas';
import { quebrasDeBloco } from '../argumenta/extracao';

/** Dados para o lote em memória. A extração conserva posições e avisos fora do contrato do caso. */
export function documentoDosAutos(
  resultado: ResultadoExtracao, id: string, feitos: string[]
): CasoAutosV1['documentos'][number] {
  const paginas = paginasParaLeitura(resultado, 1, resultado.total);
  const quebras = paginas.map(quebrasDeBloco);
  return { id, feitos, versao: resultado.versao, paginas: paginas.map(p => p.texto),
    ...(quebras.some(q => q.length) ? { quebras } : {}) };
}
