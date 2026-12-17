import type { FonteDeAutoridade, Tese } from '@ratione/autos';
import { LIMITE_DE_CITACOES, verificarCitacoes, type BancoDeCitacoes, type EstadoCitacao } from '../argumenta/verificarCitacoes';
import { urlDoNormaViva, urlDoTeseMap } from '../parametrosSalvos';

export interface AcervoSimulado {
  banco: BancoDeCitacoes;
  normas: string[];
  fontes: (FonteDeAutoridade & { citacao: string; tipo: 'norma' | 'precedente' })[];
}
export interface Consulta {
  estado: EstadoCitacao | 'indisponivel';
  fonte?: FonteDeAutoridade;
}
export type TeseLida = Tese & { consulta: Consulta };
export interface ConfrontoLido {
  questaoId: string;
  teses: TeseLida[];
}

/** O índice local passa pelo mesmo reconhecimento de F5-04. Não expor seus links como autoridades reais. */
export async function verificarAutoridades(citacoes: string[], acervo: AcervoSimulado) {
  const resultado = new Map<string, Consulta>();
  const unicas = [...new Set(citacoes.map(c => c.trim()))];
  for (let i = 0; i < unicas.length; i += LIMITE_DE_CITACOES) {
    const lote = unicas.slice(i, i + LIMITE_DE_CITACOES);
    const verificadas = await verificarCitacoes(lote, acervo.normas, acervo.banco);
    for (const citacao of lote) {
      const v = verificadas.get(citacao);
      const consulta: Consulta = { estado: v?.estado ?? 'indisponivel' };
      // Um artigo pai, dois resultados possíveis ou uma versão sem identidade não confirmam a passagem.
      if (v?.estado === 'encontrada' && !v.aviso && v.links.length === 1) {
        const candidatas = acervo.fontes.filter(f => f.citacao === citacao && v.links[0].href ===
          (f.tipo === 'norma' ? urlDoNormaViva({ dispositivoId: f.id }) : urlDoTeseMap({ noId: f.id })));
        if (candidatas.length === 1) consulta.fonte = candidatas[0];
      }
      resultado.set(citacao, consulta);
    }
  }
  return resultado;
}
