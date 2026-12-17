import { LIMITE_CARACTERES_DECISAO, paragrafosValidos, prepararParagrafos, segmentar } from '@ratione/argumenta';
import type { ResultadoExtracao } from '../documentos/extrair';
import { paginasParaLeitura } from '../documentos/paginas';

/** O chamador seleciona uma decisão. Um marcador sozinho não determina o tipo da peça. */
export function prepararTrechoDaDecisao(
  resultado: ResultadoExtracao, inicio: number, fim: number, nomesExtras: readonly string[] = []
) {
  const paginas = paginasParaLeitura(resultado, inicio, fim);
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
