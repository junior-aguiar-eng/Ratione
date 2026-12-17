import { isDeepStrictEqual } from 'node:util';
import { paragrafosValidos, temDadoPessoal } from '@ratione/argumenta';
import { CATALOGO, ESQUEMAS_SIMULADOS } from './catalogo';
import { executarTarefa, type DependenciasExecucao, type Situacao } from './executar';
import { custoUsd } from './politica';
import type { Uso } from './contrato';

type EtapaDecisao = 'argumenta-estrutura' | 'argumenta-questoes' | 'argumenta-fundamentos';
export type EtapaSimulada = EtapaDecisao | 'autos-manifestacao';
type Responder = (etapa: EtapaSimulada, mensagem: string) => unknown;
export interface MedicaoSimulada {
  tarefa: EtapaSimulada;
  situacao: Situacao;
  uso: Uso;
  custoUsd: number;
  tetoUsd: number | null;
}
type Medir = (medicao: MedicaoSimulada) => void;

/** Aproximação sintética por tamanho de cada mensagem e saída. Não é contagem do provedor. */
function estimarUso(entrada: string, json: string): Uso {
  return { input_tokens: Math.ceil(entrada.length / 3), output_tokens: Math.ceil(json.length / 3) };
}

// Apenas o executor em memória recebe este identificador, sem registro no banco.
const analiseId = '00000000-0000-4000-8000-000000000000';
const indisponivel = async (): Promise<never> => { throw new Error('Operação fora da simulação.'); };
const registrar = async () => {};

async function etapa(id: EtapaDecisao, entrada: unknown, responder: Responder, medir: Medir) {
  let original: unknown;
  let tetoUsd = 0;
  const dep: DependenciasExecucao = {
    ligada: true,
    fontes: { lerDispositivo: indisponivel, lerNoTeseMap: indisponivel },
    usuarioAtual: async () => ({ id: 'simulado' }),
    lerCache: indisponivel, gravarCache: indisponivel, registrarCache: indisponivel,
    iniciarAnalise: indisponivel, cancelarAnalise: indisponivel,
    consumirAnalise: registrar, concluirAnalise: registrar, falhaAnalise: registrar,
    reservar: async p => {
      tetoUsd = p.custoMaximoUsd;
      return { ok: true, id: 1 };
    },
    finalizar: async (_, situacao, uso, custo) => {
      medir({ tarefa: id, situacao, uso: uso ?? { input_tokens: 0, output_tokens: 0 }, custoUsd: custo, tetoUsd });
    },
    chamarModelo: async pedido => {
      original = responder(id, pedido.mensagem);
      const json = JSON.stringify(original);
      return { tipo: 'ok', json, uso: estimarUso(pedido.instrucoes + pedido.mensagem, json) };
    }
  };
  const r = await executarTarefa(id, entrada, dep);
  if (r.status !== 200) throw new Error('Resposta recusada em ' + id);
  // Os esquemas normais podem limitar listas e renumerar questões. Aqui não se aceita perda de vínculos.
  if (!isDeepStrictEqual(original, r.corpo.resposta)) throw new Error('Resposta alterada pelo esquema de ' + id);
  return r.corpo.resposta;
}

/** Só recebe parágrafos já pseudonimizados. Nenhum cliente de modelo, credencial ou serviço externo. */
export function simularLeitura(responder: Responder, medir: Medir = () => {}) {
  return async (tipo: 'manifestacao' | 'decisao', paragrafos: string[]) => {
    if (!paragrafosValidos(paragrafos) || temDadoPessoal(paragrafos.join('\n\n'))) {
      throw new Error('Parágrafos recusados na simulação.');
    }
    if (tipo === 'manifestacao') {
      const mensagem = paragrafos.map((p, i) => '§' + (i + 1) + '. ' + p).join('\n');
      const tarefa = 'autos-manifestacao';
      let resposta: unknown;
      try {
        resposta = responder(tarefa, mensagem);
      } catch (erro) {
        medir({ tarefa, situacao: 'falhou', uso: { input_tokens: 0, output_tokens: 0 }, custoUsd: 0, tetoUsd: null });
        throw erro;
      }
      const saida = ESQUEMAS_SIMULADOS[tarefa].safeParse(resposta);
      // Sem tarefa comercial. Só para o ensaio, usa a mesma tarifa de referência da estrutura.
      const uso = estimarUso(mensagem, JSON.stringify(resposta) ?? '');
      medir({ tarefa, uso, situacao: saida.success ? 'gerada' : 'invalida', tetoUsd: null,
        custoUsd: custoUsd(CATALOGO['argumenta-estrutura'].modelo, uso) });
      if (!saida.success) throw new Error('Resposta de manifestação fora do contrato.');
      return { tipo, ...saida.data };
    }
    const entrada = { analiseId, paragrafos };
    const estrutura = CATALOGO['argumenta-estrutura'].saida.parse(await etapa('argumenta-estrutura', entrada, responder, medir));
    const { questoes } = CATALOGO['argumenta-questoes'].saida.parse(await etapa('argumenta-questoes', entrada, responder, medir));
    const contexto = { ...entrada, questoes: questoes.map(({ id, enunciado, conclusao }) => ({ id, enunciado, conclusao })) };
    const { fundamentos } = CATALOGO['argumenta-fundamentos'].saida.parse(await etapa('argumenta-fundamentos', contexto, responder, medir));
    return { tipo, estrutura, questoes, fundamentos };
  };
}

export type SimuladorPeca = ReturnType<typeof simularLeitura>;
