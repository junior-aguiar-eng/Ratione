import { z } from 'zod';
import { LIMITES_DE_DOCUMENTO } from '../documentos/validar';
import type { PrazoDeAnalise } from '../analisesSalvas/validar';

export const diasDeGuarda = z.int().min(1).max(LIMITES_DE_DOCUMENTO.retencaoDias);
export const CABECALHO_CIENCIA = 'X-Ratione-Confirmacao';
export const VERSAO_AVISOS = '2026-12-17';
const duracao = (dias: number) => diasDeGuarda.parse(dias) + (dias === 1 ? ' dia' : ' dias');
const cuidado = 'Use apenas material autorizado. Não envie documentos em segredo de justiça ou com dados de crianças. ' +
  'Não envie dados sensíveis sem base adequada. A ocultação de nomes pode falhar.';

export function avisoArquivo(dias: number) {
  return {
    finalidade: 'arquivo' as const, dias, versaoAviso: VERSAO_AVISOS,
    texto: 'O arquivo original pode conter nomes reais. Ele será cifrado e guardado por até ' + duracao(dias) +
      '. Em Minha conta, você pode excluí-lo antes. Isso também apaga as versões dos Autos que dependem dele. ' +
      'O envio não inicia uma análise de IA. ' + cuidado
  };
}

export function avisoAutos(autosId: string, versao: number, dias: number) {
  return {
    finalidade: 'autos' as const, versaoAviso: VERSAO_AVISOS,
    autosId: z.uuid().toLowerCase().parse(autosId), versao: z.int().positive().parse(versao), dias,
    texto: 'Esta versão inclui textos extraídos, nomes, pedidos, notas e análises. Ela será cifrada e guardada por até ' +
      duracao(dias) + ', ou até a primeira fonte vencer ou ser excluída. Apagar a pasta mantém os autos. ' +
      'Em Minha conta, excluir os autos apaga todas as versões e preserva os originais. ' + cuidado
  };
}

export function avisoAnalise(prazo: PrazoDeAnalise) {
  const legenda = { '30d': 'por 30 dias', '6m': 'por 183 dias', '1a': 'por 365 dias', sempre: 'até você excluir' };
  return {
    finalidade: 'analise' as const, versaoAviso: VERSAO_AVISOS, prazo,
    texto: 'A decisão completa, os nomes reais e o resultado da análise ficarão cifrados ' + legenda[prazo] +
      '. Exclua em Minha conta. Isso também apaga versões dos Autos que dependem desta análise. ' + cuidado
  };
}

export type AvisoGuarda = ReturnType<typeof avisoArquivo | typeof avisoAnalise | typeof avisoAutos>;

/** Declaração expressa da interface, exigida novamente em cada pedido. Não é prova de identidade. */
export function reciboDeCiencia(aviso: AvisoGuarda): string {
  const escopo = aviso.finalidade === 'autos' ? [aviso.autosId, aviso.versao, aviso.dias] :
    [aviso.finalidade === 'analise' ? aviso.prazo : aviso.dias];
  return ['confirmo', aviso.versaoAviso, aviso.finalidade, ...escopo].join('/');
}

export function confirmacaoValida(valor: string | null, aviso: AvisoGuarda) {
  return valor === reciboDeCiencia(aviso);
}
