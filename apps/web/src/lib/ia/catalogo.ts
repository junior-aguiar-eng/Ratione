import type { QualquerTarefa } from './contrato';
import { z } from 'zod';
import { ConfrontosSchema } from '@ratione/autos';
import { explicarDispositivo } from './tarefas/explicarDispositivo';
import { argumentaEstrutura, argumentaFundamentos, argumentaQuestoes } from './tarefas/argumenta';
import { relacionarComOCaso } from './tarefas/relacionarComOCaso';
import { lerIntimacao } from './tarefas/lerIntimacao';
import { explicarPrecedente } from './tarefas/explicarPrecedente';

/**
 * Catálogo de tarefas de IA: o único lugar em que uma tarefa existe. A rota `/api/ia/<id>` só executa o que está aqui, e o teste
 * `catalogo.test.ts` confere o contrato de cada uma e falha se algum código chamar o modelo por fora do executor.
 * Para acrescentar uma tarefa: o contrato completo (`contrato.ts`), decisão do responsável e o registro em `docs/produto/IA_TAREFAS.md`.
 */
export const CATALOGO = {
  'explicar-dispositivo': explicarDispositivo,
  'argumenta-estrutura': argumentaEstrutura,
  'argumenta-questoes': argumentaQuestoes,
  'argumenta-fundamentos': argumentaFundamentos,
  'relacionar-com-o-caso': relacionarComOCaso,
  'ler-intimacao': lerIntimacao,
  'explicar-precedente': explicarPrecedente
} as const satisfies Record<string, QualquerTarefa>;

export type IdTarefa = keyof typeof CATALOGO;

// F9-04. Contrato local de demonstração, sem registro de tarefa executável em /api/ia.
const referencia = z.strictObject({ paragrafo: z.int().positive(), trecho: z.string().trim().min(1) });
export const ESQUEMAS_SIMULADOS = {
  'autos-confrontos': ConfrontosSchema,
  'autos-manifestacao': z.strictObject({
    autoria: referencia,
    pedidos: z.array(referencia),
    alegacoes: z.array(referencia),
    provasIndicadas: z.array(referencia)
  })
} as const;

export function tarefaDoCatalogo(id: unknown): QualquerTarefa | null {
  return typeof id === 'string' && Object.hasOwn(CATALOGO, id) ? CATALOGO[id as IdTarefa] : null;
}
