export { CasoAutosV1Schema, aplicarLote, validarCaso, type CasoAutosV1, type LoteAutos } from './caso';
export { exemploConsorcio } from './exemplos/consorcio';
export {
  consolidar, iniciarConsolidacao, revisarAlcance, pecasVigentes, PecaNormalizadaSchema,
  type Consolidacao, type PecaNormalizada, type FontePeca
} from './consolidar';
export {
  ConfrontosSchema, conferirConfrontos, verificarSuporte,
  type Tese, type FonteDeAutoridade, type Apreciacao, type ParecerDaTese
} from './confrontos';
