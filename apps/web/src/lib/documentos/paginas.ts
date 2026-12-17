import type { ResultadoExtracao } from './extrair';

/** Os consumidores leem o resultado sem importar o processo de extração do Node. */
export function paginasParaLeitura(r: ResultadoExtracao, inicio: number, fim: number) {
  if (!Number.isInteger(inicio) || !Number.isInteger(fim) || inicio < 1 || fim < inicio || fim > r.total) {
    throw new Error('Intervalo de páginas inválido.');
  }
  const selecao = r.paginas.slice(inicio - 1, fim);
  if (selecao.length !== fim - inicio + 1 || selecao.some((p, i) => p.numero !== inicio + i)) {
    throw new Error('Página ausente ou fora de ordem no intervalo.');
  }
  const falha = selecao.find(p => p.metodo === 'imagem' || p.metodo === 'erro');
  if (falha) throw new Error('Página ' + falha.numero + ' pendente. ' + falha.avisos.join(' '));
  return selecao;
}
