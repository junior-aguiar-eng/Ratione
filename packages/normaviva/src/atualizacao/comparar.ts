/**
 * Comparação de duas leituras de uma norma (F3-06): o que mudou, dispositivo a dispositivo.
 *
 * A atualização diária só decide por bytes (SHA-256). Quando eles diferem, este diff diz se a mudança é de TEXTO de lei
 * (dispositivo novo, removido, com texto ou anotação alterada) ou só de página (cabeçalho, menu, rodapé), para a fila
 * de revisão separar o que importa do ruído.
 */
import { paragrafosDoHtml, parsearDispositivos, type DispositivoParseado } from '../parser';

export interface MudancaDeDispositivo {
  rotulo: string;
  escopo: string;
  tipo: 'novo' | 'removido' | 'texto_alterado' | 'anotacao_alterada' | 'revogado';
  antes?: string;
  depois?: string;
  revogadoAntes?: boolean;
  revogadoDepois?: boolean;
}

export interface ResumoDaMudanca {
  /** `texto_de_lei` quando algum dispositivo mudou; `so_pagina` quando os bytes mudaram mas o texto parseado é o mesmo. */
  natureza: 'texto_de_lei' | 'so_pagina';
  novos: number;
  removidos: number;
  textoAlterado: number;
  anotacaoAlterada: number;
  revogados: number;
  /** Amostra para revisão, priorizando ausências e revogações. */
  amostra: MudancaDeDispositivo[];
}

const chave = (d: DispositivoParseado, n: number) => `${d.escopo}|${d.rotulo}#${n}`;

function indexar(ds: DispositivoParseado[]): Map<string, DispositivoParseado> {
  const vistos = new Map<string, number>();
  const mapa = new Map<string, DispositivoParseado>();
  for (const d of ds) {
    const base = `${d.escopo}|${d.rotulo}`;
    const n = (vistos.get(base) ?? 0) + 1;
    vistos.set(base, n);
    mapa.set(chave(d, n), d);
  }
  return mapa;
}

const textoDasAnotacoes = (d: DispositivoParseado) => d.anotacoes.map(a => a.texto).join(' | ');
const textoCompleto = (d: DispositivoParseado) => [d.texto, ...d.continuacao].join('\n');
const comAnotacoes = (d: DispositivoParseado) =>
  [textoCompleto(d), ...d.anotacoes.map(a => `(${a.texto})`)].filter(Boolean).join('\n');

export function diferencasDoHtml(htmlAntes: string, htmlDepois: string): MudancaDeDispositivo[] {
  const antes = indexar(parsearDispositivos(paragrafosDoHtml(htmlAntes)).dispositivos);
  const depois = indexar(parsearDispositivos(paragrafosDoHtml(htmlDepois)).dispositivos);
  const mudancas: MudancaDeDispositivo[] = [];

  for (const [k, d] of depois) {
    const a = antes.get(k);
    if (!a) {
      mudancas.push({ rotulo: d.rotulo, escopo: d.escopo, tipo: 'novo', depois: comAnotacoes(d), revogadoDepois: d.revogado });
      continue;
    }
    let tipo: MudancaDeDispositivo['tipo'];
    if (!a.revogado && d.revogado) tipo = 'revogado';
    else if (textoCompleto(a) !== textoCompleto(d)) tipo = 'texto_alterado';
    else if (a.revogado !== d.revogado || textoDasAnotacoes(a) !== textoDasAnotacoes(d)) tipo = 'anotacao_alterada';
    else continue;
    mudancas.push({
      rotulo: d.rotulo, escopo: d.escopo, tipo, antes: comAnotacoes(a), depois: comAnotacoes(d),
      revogadoAntes: a.revogado, revogadoDepois: d.revogado
    });
  }
  for (const [k, a] of antes) {
    if (!depois.has(k)) {
      mudancas.push({ rotulo: a.rotulo, escopo: a.escopo, tipo: 'removido', antes: comAnotacoes(a), revogadoAntes: a.revogado });
    }
  }
  return mudancas;
}

function previa(m: MudancaDeDispositivo): MudancaDeDispositivo {
  const { antes = '', depois = '' } = m;
  let i = 0;
  while (i < antes.length && antes[i] === depois[i]) i++;
  const inicio = Math.max(0, i - 50);
  const trecho = (s: string) => inicio ? '…' + s.slice(inicio, inicio + 199) : s.slice(0, 200);
  return { ...m, ...(antes && { antes: trecho(antes) }), ...(depois && { depois: trecho(depois) }) };
}

export function compararHtml(htmlAntes: string, htmlDepois: string, limiteAmostra = 40): ResumoDaMudanca {
  const mudancas = diferencasDoHtml(htmlAntes, htmlDepois);
  const grupo = (tipo: MudancaDeDispositivo['tipo']) => mudancas.filter(m => m.tipo === tipo);
  const ausentes = grupo('removido');
  const revogados = grupo('revogado');
  const demais = mudancas.filter(m => m.tipo !== 'removido' && m.tipo !== 'revogado');
  return {
    natureza: mudancas.length ? 'texto_de_lei' : 'so_pagina',
    novos: grupo('novo').length, removidos: ausentes.length, revogados: revogados.length,
    textoAlterado: grupo('texto_alterado').length, anotacaoAlterada: grupo('anotacao_alterada').length,
    amostra: [...ausentes, ...revogados, ...demais].slice(0, limiteAmostra).map(previa)
  };
}
