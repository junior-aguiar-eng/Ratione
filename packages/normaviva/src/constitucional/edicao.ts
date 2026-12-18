import { paragrafosDoHtml, parsearDispositivos } from '../parser';

// Transcrição conservada do HTML de 19/10/2026 (SHA-256 d47d0cfd5d1d…).
// Confrontada com Câmara, Senado e EC 132. Ver VERIFICACAO_FONTES §32.
export const preservados = [
  "§ 17. A contribuição prevista no inciso V do caput não integrará sua própria base de cálculo nem a dos tributos previstos nos arts. 153, VIII, 156-A e 195, I, \"b\", e IV, e da contribuição para o Programa de Integração Social de que trata o art. 239. (Incluído pela Emenda Constitucional nº 132, de 2023)",
  "§ 18. Lei estabelecerá as hipóteses de devolução da contribuição prevista no inciso V do caput a pessoas físicas, inclusive em relação a limites e beneficiários, com o objetivo de reduzir as desigualdades de renda. (Incluído pela Emenda Constitucional nº 132, de 2023)"
];

export function completar195(linhas: string[]): string[] {
  const artigo = linhas.findIndex(p => /^Art\.\s*195\./.test(p));
  const fim = linhas.findIndex((p, i) => i > artigo && /^Art\.\s*\d/.test(p));
  if (artigo < 0 || fim < 0) throw Error('Art. 195 incompleto.');
  const bloco = linhas.slice(artigo, fim);
  const anterior = bloco.findIndex(p => /^§\s*16\./.test(p));
  const seguinte = bloco.findIndex(p => /^§\s*19\./.test(p));
  const trecho = bloco.slice(anterior + 1, seguinte);
  if (anterior < 0 || seguinte <= anterior || trecho.some((p, i) => !preservados.includes(p) ||
      (i && preservados.indexOf(p) <= preservados.indexOf(trecho[i - 1])))) {
    throw Error('Art. 195: mudança no intervalo dos §§ 16 a 19. Conferir as três fontes.');
  }
  return [...linhas.slice(0, artigo + anterior + 1), ...preservados, ...linhas.slice(artigo + seguinte)];
}

/** Normaliza somente marcas estruturais da CF. O HTML bruto nunca é regravado. */
export function estruturaConstitucional(linhas: string[]): string[] {
  const saida: string[] = [];
  let rodape = false;
  for (const [i, linha] of linhas.entries()) {
    if (linha === 'Brasília, 5 de outubro de 1988.') rodape = true;
    if (/^ATO DAS DISPOSIÇÕES CONSTITUCIONAIS TRANSITÓRIAS/i.test(linha)) rodape = false;
    if (rodape) continue;
    // A nota da seção não é anotação do dispositivo que a antecede.
    if (/^Seção (I|II|III)$/i.test(linhas[i - 1] ?? '') &&
        linha === '(Incluído pela Emenda Constitucional nº 142, de 2026)') continue;
    if (linha === '.' && linhas[i - 1]?.includes('Emenda Constitucional nº 142, de 2026')) continue;
    saida.push(linha.replace(/^II zelar pela observância do art\. 37 /, 'II - zelar pela observância do art. 37 '));
  }
  return saida;
}

export function paragrafosDaNorma(id: string, html: string) {
  const linhas = paragrafosDoHtml(html);
  if (id !== 'CF-1988') return linhas;
  const cf = completar195(estruturaConstitucional(linhas));
  const ds = parsearDispositivos(cf).dispositivos;
  for (const n of [17, 18]) {
    const alvos = ds.filter(d => d.escopo === 'corpo' && d.rotulo === `art. 195, § ${n}`);
    if (alvos.length !== 1 || alvos[0].revogado || !alvos[0].texto) throw Error(`Art. 195, § ${n} inválido.`);
  }
  return cf;
}
