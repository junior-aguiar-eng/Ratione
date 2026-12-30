/**
 * Quantos cenários do PrazoZero o revisor jurídico validou, quantos ainda esperam por ele e quando foi a última validação.
 * São os números que a página de metodologia mostra (com pendentes, ela não diz que todos foram validados); `validacao.test.ts`
 * compara com `cenarios/cenarios.json` e falha se o arquivo mudar sem estas constantes acompanharem.
 */
export const CENARIOS_VALIDADOS = 408;
export const CENARIOS_PENDENTES = 115;
/** ISO: data da validação mais recente em `cenarios.json`. */
export const CENARIOS_VALIDADOS_EM = '2026-10-28';
