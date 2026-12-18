export type Lado = 'inicio' | 'fim';
interface Limites {
  minimo: number;
  maximo: number;
  fracao: number;
  inicial: number;
}

export function ajustar(espaco: number, limites: Limites, preferida?: number) {
  const max = Math.min(Math.floor(espaco * limites.fracao), limites.maximo);
  const min = Math.min(limites.minimo, max);
  const largura = Math.round(preferida ?? espaco * limites.inicial);
  return { min, max, largura: Math.max(min, Math.min(largura, max)) };
}

export function porTecla(tecla: string, medidas: ReturnType<typeof ajustar>, lado: Lado) {
  const passo = lado === 'inicio' ? 24 : -24;
  switch (tecla) {
    case 'ArrowLeft': return medidas.largura - passo;
    case 'ArrowRight': return medidas.largura + passo;
    case 'Home': return medidas.min;
    case 'End': return medidas.max;
    default: return null;
  }
}
