import { LIMITE_CARACTERES_DECISAO, paragrafosValidos, prepararParagrafos, segmentar } from '@ratione/argumenta';
import type { PaginaExtraida, ResultadoExtracao } from '../documentos/extrair';
import { paginasParaLeitura } from '../documentos/paginas';

/** No PDF nativo, dois blocos separados por duas linhas de 12 pt podem vir com uma única quebra.
 * Usar a geometria apenas se os fragmentos recompõem a página inteira, na mesma ordem. */
export function quebrasDeBloco({ metodo, texto, posicoes }: PaginaExtraida): number[] {
  if (metodo !== 'nativo' || posicoes.length < 2 || posicoes.map(p => p.texto).join('') !== texto) return [];
  const quebras: number[] = [];
  let offset = 0;
  posicoes.forEach((p, i) => {
    const acima = posicoes[i - 1];
    if (acima && acima.y - p.y >= 24 && acima.texto.endsWith('\n')) quebras.push(offset);
    offset += p.texto.length;
  });
  return quebras;
}

export function textoComQuebras(texto: string, quebras: number[] = []) {
  let inicio = 0;
  let saida = '';
  for (const fim of quebras) {
    if (fim <= inicio || texto[fim - 1] !== '\n') throw new Error('Quebra fora da página.');
    saida += texto.slice(inicio, fim) + '\n';
    inicio = fim;
  }
  return saida + texto.slice(inicio);
}

/** Segmentação comum. O chamador identifica o tipo e o intervalo da peça. */
export function prepararTrechoDaPeca(
  resultado: ResultadoExtracao, inicio: number, fim: number, nomesExtras: readonly string[] = []
) {
  const paginas = paginasParaLeitura(resultado, inicio, fim);
  return prepararPaginas(paginas.map(p => ({
    numero: p.numero, texto: textoComQuebras(p.texto, quebrasDeBloco(p))
  })), nomesExtras);
}

export function prepararPaginas(paginas: readonly { numero: number; texto: string }[], nomesExtras: readonly string[] = []) {
  const brutos: string[] = [];
  const ancoras: { pagina: number; ordem: number }[] = [];
  for (const p of paginas) {
    for (const paragrafo of segmentar(p.texto)) {
      brutos.push(paragrafo);
      ancoras.push({ pagina: p.numero, ordem: brutos.length });
    }
  }
  if (!brutos.length) throw new Error('Nenhum parágrafo legível neste intervalo.');
  const limite = 'Decisão fora dos limites do Argumenta. Selecione um intervalo menor.';
  if (!paragrafosValidos(brutos)) throw new Error(limite);
  const decisao = prepararParagrafos(brutos, nomesExtras);
  if (decisao.caracteres > LIMITE_CARACTERES_DECISAO || !paragrafosValidos(decisao.paragrafos)) throw new Error(limite);
  if (ancoras.length !== decisao.paragrafos.length) throw new Error('Não foi possível preservar as âncoras.');
  return { ...decisao, ancoras };
}

export const prepararTrechoDaDecisao = prepararTrechoDaPeca;
