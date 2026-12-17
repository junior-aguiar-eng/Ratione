import { isDeepStrictEqual } from 'node:util';
import { paragrafosValidos, temDadoPessoal } from '@ratione/argumenta';
import { CATALOGO, ESQUEMAS_SIMULADOS } from './catalogo';
import { executarTarefa, type DependenciasExecucao } from './executar';

type EtapaDecisao = 'argumenta-estrutura' | 'argumenta-questoes' | 'argumenta-fundamentos';
type Responder = (etapa: EtapaDecisao | 'autos-manifestacao', mensagem: string) => unknown;

// Apenas o executor em memória recebe este identificador, sem registro no banco.
const analiseId = '00000000-0000-4000-8000-000000000000';
const indisponivel = async (): Promise<never> => { throw new Error('Operação fora da simulação.'); };
const registrar = async () => {};

async function etapa<T extends EtapaDecisao>(id: T, entrada: unknown, responder: Responder) {
  let original: unknown;
  const dep: DependenciasExecucao = {
    ligada: true,
    fontes: { lerDispositivo: indisponivel, lerNoTeseMap: indisponivel },
    usuarioAtual: async () => ({ id: 'simulado' }),
    lerCache: indisponivel, gravarCache: indisponivel, registrarCache: indisponivel,
    iniciarAnalise: indisponivel, cancelarAnalise: indisponivel,
    consumirAnalise: registrar, concluirAnalise: registrar, falhaAnalise: registrar,
    reservar: async () => ({ ok: true, id: 1 }), finalizar: registrar,
    chamarModelo: async pedido => {
      original = responder(id, pedido.mensagem);
      return { tipo: 'ok', json: JSON.stringify(original), uso: { input_tokens: 0, output_tokens: 0 } };
    }
  };
  const r = await executarTarefa(id, entrada, dep);
  if (r.status !== 200) throw new Error('Resposta recusada em ' + id);
  // Os esquemas normais podem limitar listas e renumerar questões. Aqui não se aceita perda de vínculos.
  if (!isDeepStrictEqual(original, r.corpo.resposta)) throw new Error('Resposta alterada pelo esquema de ' + id);
  return r.corpo.resposta;
}

/** Só recebe parágrafos já pseudonimizados. Nenhum cliente de modelo, credencial ou serviço externo. */
export function simularLeitura(responder: Responder) {
  return async (tipo: 'manifestacao' | 'decisao', paragrafos: string[]) => {
    if (!paragrafosValidos(paragrafos) || temDadoPessoal(paragrafos.join('\n\n'))) {
      throw new Error('Parágrafos recusados na simulação.');
    }
    if (tipo === 'manifestacao') {
      const mensagem = paragrafos.map((p, i) => '§' + (i + 1) + '. ' + p).join('\n');
      const saida = ESQUEMAS_SIMULADOS['autos-manifestacao'].safeParse(responder('autos-manifestacao', mensagem));
      if (!saida.success) throw new Error('Resposta de manifestação fora do contrato.');
      return { tipo, ...saida.data };
    }
    const entrada = { analiseId, paragrafos };
    const estrutura = CATALOGO['argumenta-estrutura'].saida.parse(await etapa('argumenta-estrutura', entrada, responder));
    const { questoes } = CATALOGO['argumenta-questoes'].saida.parse(await etapa('argumenta-questoes', entrada, responder));
    const contexto = { ...entrada, questoes: questoes.map(({ id, enunciado, conclusao }) => ({ id, enunciado, conclusao })) };
    const { fundamentos } = CATALOGO['argumenta-fundamentos'].saida.parse(await etapa('argumenta-fundamentos', contexto, responder));
    return { tipo, estrutura, questoes, fundamentos };
  };
}

export type SimuladorPeca = ReturnType<typeof simularLeitura>;
