import { restaurar } from '@ratione/argumenta';
import { aplicarLote, consolidar, type Consolidacao, type FontePeca, type PecaNormalizada } from '@ratione/autos';
import type { ResultadoExtracao } from '../documentos/extrair';
import type { SimuladorPeca } from '../ia/simularPeca';
import { prepararTrechoDaPeca } from '../argumenta/extracao';
import { documentoDosAutos } from './documento';

/** Metadados conferidos localmente. A ordem dos pedidos corresponde à das questões da peça. */
export type Recorte = Pick<PecaNormalizada, 'id' | 'feitoId' | 'autorId' | 'datas'> & {
  inicio: number;
  pedidos: string[];
} & (
  | { tipo: 'manifestacao' }
  | { tipo: 'decisao'; dispositivo: { inicio: number; fim: number } }
);
export interface DocumentoParaLeitura {
  documentoId: string;
  extracao: ResultadoExtracao;
  recortes: Recorte[];
  nomesExtras?: readonly string[];
}

async function lerRecorte(
  casoId: string, entrada: DocumentoParaLeitura, r: Recorte, fim: number, simular: SimuladorPeca
): Promise<PecaNormalizada> {
  const { documentoId, extracao, nomesExtras } = entrada;
  const { id, inicio, feitoId, autorId, datas } = r;
  const base = {
    casoId, id, feitoId, autorId, datas, documentoId, versao: extracao.versao, inicio, fim,
    origem: 'sugerido_ia' as const
  };
  const { paragrafos, ancoras, substituicoes } = prepararTrechoDaPeca(extracao, inicio, fim, nomesExtras);
  const saida = await simular(r.tipo, [...paragrafos]);

  // No ensaio o contrato é extrativo. Não transformar paráfrase, fragmento ou parágrafo vizinho em citação.
  function fonte({ paragrafo, trecho }: { paragrafo: number; trecho: string }): FontePeca {
    const ancora = ancoras[paragrafo - 1];
    if (!ancora || paragrafos[paragrafo - 1] !== trecho) throw new Error('Parágrafo ou trecho incompatível em ' + id);
    const original = restaurar(trecho, substituicoes);
    if (!extracao.paginas[ancora.pagina - 1].texto.includes(original)) {
      throw new Error('Trecho sem correspondência literal na página ' + ancora.pagina);
    }
    return { pagina: ancora.pagina, paragrafo, trecho: original };
  }

  if (saida.tipo === 'manifestacao' && r.tipo === 'manifestacao') {
    if (saida.pedidos.length !== r.pedidos.length) throw new Error('Pedidos da manifestação sem correspondência.');
    return {
      ...base, tipo: 'manifestacao', autoria: fonte(saida.autoria),
      pedidos: saida.pedidos.map((ref, i) => ({ pedidoId: r.pedidos[i], fonte: fonte(ref) })),
      alegacoes: saida.alegacoes.map(fonte), provasIndicadas: saida.provasIndicadas.map(fonte)
    };
  }
  if (saida.tipo !== 'decisao' || r.tipo !== 'decisao') throw new Error('Tipo da peça incompatível.');
  const { estrutura, questoes, fundamentos } = saida;
  const secoes = estrutura.secoes.filter(s => s.tipo === 'dispositivo');
  const limite = r.dispositivo;
  if (secoes.length !== 1 || secoes[0].inicio !== limite.inicio || secoes[0].fim !== limite.fim) {
    throw new Error('O dispositivo indicado difere do intervalo conferido nesta peça.');
  }
  if (questoes.length !== r.pedidos.length || estrutura.resultado !== questoes.map(q => q.conclusao).join(' ')) {
    throw new Error('Resultado sem correspondência com os pedidos e o dispositivo.');
  }
  const comandos = questoes.map((q, i) => {
    const [n] = q.paragrafosConclusao;
    if (q.resultado === 'pendente' || q.paragrafosConclusao.length !== 1 || n < limite.inicio || n > limite.fim) {
      throw new Error('Conclusão fora do dispositivo da própria decisão.');
    }
    const dispositivo = fonte({ paragrafo: n, trecho: q.conclusao });
    // O ensaio cobre ordens simples. Não extrapolar o sentido para fórmulas não calibradas.
    const sentido = /^Defiro (a|o) /i.test(q.conclusao) ? 'acolhida'
      : /^Indefiro (a|o) /i.test(q.conclusao) ? 'rejeitada' : null;
    if (q.resultado !== sentido) throw new Error('Classificação incompatível ou comando sem conferência.');
    if (q.paragrafos.length !== 1) throw new Error('Questão sem trecho único conferível.');
    const questao = fonte({ paragrafo: q.paragrafos[0], trecho: q.enunciado });
    const provas = fundamentos.filter(f => f.questao === q.id).map(f => {
      if (f.paragrafos.length !== 1 || (f.citacao && !f.descricao.includes(f.citacao))) {
        throw new Error('Fundamento sem trecho único conferível.');
      }
      return fonte({ paragrafo: f.paragrafos[0], trecho: f.descricao });
    });
    return { pedidoId: r.pedidos[i], resultado: q.resultado, dispositivo, questao, fundamentos: provas };
  });
  return { ...base, tipo: 'decisao', intervaloDispositivo: limite, comandos };
}

function mesmoRecorte(p: PecaNormalizada, r: Recorte, documentoId: string, fim: number) {
  const vinculos = p.tipo === 'decisao' ? p.comandos : p.pedidos;
  return p.documentoId === documentoId && p.inicio === r.inicio && p.fim === fim && p.tipo === r.tipo &&
    p.autorId === r.autorId && p.feitoId === r.feitoId &&
    p.datas.assinatura === r.datas.assinatura && p.datas.julgamento === r.datas.julgamento &&
    p.datas.publicacao === r.datas.publicacao && vinculos.length === r.pedidos.length &&
    vinculos.every((v, i) => v.pedidoId === r.pedidos[i]) &&
    (p.tipo !== 'decisao' || (r.tipo === 'decisao' && p.intervaloDispositivo.inicio === r.dispositivo.inicio &&
      p.intervaloDispositivo.fim === r.dispositivo.fim));
}

/** Cada início confirmado abre uma peça até a página anterior ao próximo início. */
export async function lerPecas(estado: Consolidacao, entrada: DocumentoParaLeitura, simular: SimuladorPeca) {
  const { extracao, recortes, documentoId } = entrada;
  if (recortes[0]?.inicio !== 1 || new Set(recortes.map(r => r.id)).size !== recortes.length ||
    recortes.some((r, i) => !Number.isInteger(r.inicio) || r.inicio > extracao.total ||
      (i > 0 && r.inicio <= recortes[i - 1].inicio))) {
    throw new Error('Recortes inválidos, sobrepostos ou sem início confirmado.');
  }
  const feitos = [...new Set(recortes.map(r => r.feitoId))];
  const documento = documentoDosAutos(extracao, documentoId, feitos);
  const caso = aplicarLote(estado.caso, { casoId: estado.caso.id, documentos: [documento] });
  const novas: PecaNormalizada[] = [];
  const atuais = new Map(estado.pecas.map(p => [p.id, p]));
  const conhecidas = new Map(estado.pecas.filter(p => p.versao === extracao.versao).map(p => [p.id, p]));
  for (const [i, recorte] of recortes.entries()) {
    const fim = (recortes[i + 1]?.inicio ?? extracao.total + 1) - 1;
    const conhecida = conhecidas.get(recorte.id);
    if (conhecida) {
      if (!mesmoRecorte(conhecida, recorte, documentoId, fim)) {
        throw new Error('Conflito de identificação ou recorte na mesma versão.');
      }
      continue;
    }
    // Uma nova versão do arquivo pode ter alterado somente a última peça. Conservar os
    // vínculos de página se o intervalo inteiro, o texto e os metadados continuarem iguais.
    const anterior = atuais.get(recorte.id);
    if (anterior && anterior.versao < extracao.versao && mesmoRecorte(anterior, recorte, documentoId, fim)) {
      const original = estado.caso.documentos.find(d => d.id === documentoId && d.versao === anterior.versao);
      if (original && documento.paginas.slice(recorte.inicio - 1, fim)
        .every((texto, i) => texto === original.paginas[recorte.inicio - 1 + i])) {
        novas.push({ ...anterior, versao: extracao.versao });
        continue;
      }
    }
    novas.push(await lerRecorte(caso.id, entrada, recorte, fim, simular));
  }
  return novas.length ? consolidar({ ...estado, caso }, novas) : estado;
}
