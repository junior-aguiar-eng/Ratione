import { LIMITE_CARACTERES_DECISAO, paragrafosValidos, prepararParagrafos, segmentar } from '@ratione/argumenta';
import type { PaginaExtraida, ResultadoExtracao } from '../documentos/extrair';
import { paginasParaLeitura } from '../documentos/paginas';

/** No PDF nativo, dois blocos separados por duas linhas de 12 pt podem vir com uma única quebra.
 * Usar a geometria apenas se os fragmentos recompõem a página inteira, na mesma ordem. */
function textoParaSegmentar({ metodo, texto, posicoes }: PaginaExtraida) {
  if (metodo !== 'nativo' || posicoes.length < 2 || posicoes.map(p => p.texto).join('') !== texto) return texto;
  return posicoes.map((p, i) => {
    const acima = posicoes[i - 1];
    return acima && acima.y - p.y >= 24 && acima.texto.endsWith('\n') ? '\n' + p.texto : p.texto;
  }).join('');
}

/** Segmentação comum. O chamador identifica o tipo e o intervalo da peça. */
export function prepararTrechoDaPeca(
  resultado: ResultadoExtracao, inicio: number, fim: number, nomesExtras: readonly string[] = []
) {
  const paginas = paginasParaLeitura(resultado, inicio, fim);
  const brutos: string[] = [];
  const ancoras: { pagina: number; ordem: number }[] = [];
  for (const p of paginas) {
    for (const paragrafo of segmentar(textoParaSegmentar(p))) {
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
