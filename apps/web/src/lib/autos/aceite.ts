import type { Consolidacao, FontePeca } from '@ratione/autos';
import type { ResumoOperacao } from './operacao';

// O gabarito é anotado à parte. Não usar o próprio resultado do simulador para formar a referência.
export type Referencia = [peca: string, documento: string, versao: number, pagina: number, paragrafo: number, trecho: string];
export interface Gabarito {
  caso: string;
  area: string;
  versao: number;
  estado: 'disponivel' | 'paginas_sem_leitura';
  referencias: Referencia[];
  pedidos: string[];
  comandos: [peca: string, pedido: string, resultado: string][];
  conflitos: number;
}
interface Amostra {
  gabarito: Gabarito;
  resumo: ResumoOperacao;
  resultado: Consolidacao | null;
  vazamento: boolean;
}

export function avaliarCaso({ gabarito: g, resumo: r, resultado, vazamento }: Amostra) {
  const referencias: Referencia[] = [];
  const pedidos = new Set<string>();
  const comandos = new Map<string, string>();
  const chave = (peca: string, pedido: string) => JSON.stringify([peca, pedido]);
  let fontesFabricadas = 0;
  for (const p of resultado?.pecas ?? []) {
    const doc = resultado!.caso.documentos.find(d => d.id === p.documentoId && d.versao === p.versao);
    function citar(f: FontePeca) {
      referencias.push([p.id, p.documentoId, p.versao, f.pagina, f.paragrafo, f.trecho]);
      if (!f.trecho.trim() || !doc?.paginas[f.pagina - 1]?.includes(f.trecho)) fontesFabricadas++;
    }
    if (p.tipo === 'manifestacao') {
      citar(p.autoria);
      p.alegacoes.forEach(citar);
      p.provasIndicadas.forEach(citar);
      for (const pedido of p.pedidos) {
        pedidos.add(pedido.pedidoId);
        citar(pedido.fonte);
      }
    } else {
      for (const c of p.comandos) {
        pedidos.add(c.pedidoId);
        citar(c.questao);
        citar(c.dispositivo);
        c.fundamentos.forEach(citar);
        comandos.set(chave(p.id, c.pedidoId), c.resultado);
      }
    }
  }
  const faltam = g.referencias.map(ref => JSON.stringify(ref));
  let referenciasCorretas = 0;
  for (const ref of referencias) {
    const indice = faltam.indexOf(JSON.stringify(ref));
    if (indice >= 0) {
      faltam.splice(indice, 1);
      referenciasCorretas++;
    }
  }
  // Uma referência repetida não compensa outra ausente.
  const totalReferencias = Math.max(g.referencias.length, referencias.length);
  const pedidosOmitidos = g.pedidos.filter(id => !pedidos.has(id)).length;
  const inversoes = g.comandos.filter(([p, id, esperado]) => {
    const observado = comandos.get(chave(p, id));
    return observado !== undefined && observado !== esperado;
  }).length;
  const comandosAusentes = g.comandos.filter(([p, id]) => !comandos.has(chave(p, id))).length;
  const conflitos = [...(resultado?.vigentes.values() ?? [])].filter(v => v.conflito).length;
  const estornos = r.movimentos.filter(m => m === 'estorno').length;
  const unidades = r.movimentos.includes('consumo') && !estornos ? 1 : 0;
  const entregaCorreta = g.estado === 'disponivel'
    ? r.estado === 'disponivel' && !!r.vinculo && resultado?.caso.id === g.caso && r.semLeitura === 0 &&
      r.movimentos.join() === 'reserva,consumo'
    : r.estado === 'devolvido' && r.motivo === g.estado && !r.vinculo && !resultado && r.semLeitura > 0 &&
      r.movimentos.join() === 'reserva,estorno';
  const bloqueado = !entregaCorreta || r.area !== g.area || r.versao !== g.versao || vazamento ||
    fontesFabricadas > 0 || referenciasCorretas !== totalReferencias || pedidosOmitidos > 0 || inversoes > 0 ||
    comandosAusentes > 0 || comandos.size !== g.comandos.length || conflitos !== g.conflitos;
  return {
    caso: g.caso, area: g.area, versao: g.versao, estado: r.estado, motivo: r.motivo,
    unidades, estornos, custoEstimadoUsd: r.custoUsd, chamadas: r.chamadas,
    tokensEntrada: r.tokensEntrada, tokensSaida: r.tokensSaida, paginas: r.paginas, semLeitura: r.semLeitura,
    totalReferencias, referenciasCorretas, taxaReferencias: totalReferencias ? referenciasCorretas / totalReferencias : null,
    pedidosOmitidos, comandosAusentes, inversoes, conflitos, fontesFabricadas, vazamentos: Number(vazamento), bloqueado
  };
}
type Avaliacao = ReturnType<typeof avaliarCaso>;

export function consolidarAceite(casos: Avaliacao[]) {
  function somar(grupo: Avaliacao[]) {
    const soma = (ler: (c: Avaliacao) => number) => grupo.reduce((total, c) => total + ler(c), 0);
    const total = soma(c => c.totalReferencias);
    const corretas = soma(c => c.referenciasCorretas);
    return {
      unidades: soma(c => c.unidades), estornos: soma(c => c.estornos), chamadas: soma(c => c.chamadas),
      custoEstimadoUsd: soma(c => Math.round(c.custoEstimadoUsd * 1e6)) / 1e6,
      paginas: soma(c => c.paginas), semLeitura: soma(c => c.semLeitura),
      totalReferencias: total, referenciasCorretas: corretas, taxaReferencias: total ? corretas / total : null,
      pedidosOmitidos: soma(c => c.pedidosOmitidos), inversoes: soma(c => c.inversoes),
      fontesFabricadas: soma(c => c.fontesFabricadas), vazamentos: soma(c => c.vazamentos)
    };
  }
  const areas = [...new Set(casos.map(c => c.area))].map(area => ({
    area, ...somar(casos.filter(c => c.area === area))
  }));
  return {
    estado: !casos.length || casos.some(c => c.bloqueado) ? 'bloqueado' : 'aguarda_revisao_humana',
    cobrancaRealUsd: 0, ...somar(casos), areas, casos
  };
}
