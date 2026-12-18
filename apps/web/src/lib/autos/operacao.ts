import { createHash, randomUUID } from 'node:crypto';
import { serialize, deserialize } from 'node:v8';
import { isDeepStrictEqual } from 'node:util';
import type { Consolidacao } from '@ratione/autos';
import { cifrar, decifrar } from '../documentos/cifra';
import { simularLeitura, type EtapaSimulada, type MedicaoSimulada } from '../ia/simularPeca';
import { lerPecas, type DocumentoParaLeitura } from './pecas';

export type ResponderLocal = (documentoId: string, tarefa: EtapaSimulada, mensagem: string) => unknown;
export interface PedidoLocal {
  dono: string;
  versao: number;
  area: string;
  base: Consolidacao;
  documentos: DocumentoParaLeitura[];
}
type Ambiente = { NODE_ENV?: string; AUTOS_OPERACAO_SIMULADA?: string };
type Estado = 'aguardando' | 'em_analise' | 'devolvido' | 'disponivel';
type Motivo = 'paginas_sem_leitura' | 'falha_na_leitura' | 'operacao_desligada' | 'revisao_solicitada' | 'sem_cota';
type Movimento = 'reserva' | 'consumo' | 'estorno';

interface Trabalho {
  id: string;
  dono: string;
  caso: string;
  versao: number;
  area: string;
  assinatura: string;
  estado: Estado;
  motivo?: Motivo;
  vinculo?: string;
  movimentos: Movimento[];
  medicoes: MedicaoSimulada[];
  pendentes: DocumentoParaLeitura[];
  resultado?: Consolidacao;
  documentos: number;
  paginas: number;
  semLeitura: number;
}

function hash(valor: unknown) {
  return createHash('sha256').update(JSON.stringify(valor)).digest('hex');
}

export function chaveTrabalho(dono: string, documento: string, versao: number, tarefa: string) {
  return hash([dono, documento, versao, tarefa]);
}

function unicos(p: PedidoLocal) {
  const encontrados = new Map<string, DocumentoParaLeitura>();
  for (const d of p.documentos) {
    if (!d.documentoId.trim() || !Number.isSafeInteger(d.extracao.versao) || d.extracao.versao < 1) {
      throw new Error('Identidade de documento inválida.');
    }
    const chave = chaveTrabalho(p.dono, d.documentoId, d.extracao.versao, 'ler-pecas');
    const anterior = encontrados.get(chave);
    if (anterior && !isDeepStrictEqual(anterior, d)) throw new Error('Conflito no mesmo documento e versão.');
    encontrados.set(chave, d);
  }
  return [...encontrados.values()];
}

function devolver(t: Trabalho, motivo: Motivo) {
  if (t.movimentos.includes('reserva') && !t.movimentos.includes('estorno')) t.movimentos.push('estorno');
  t.estado = 'devolvido';
  t.motivo = motivo;
  t.pendentes = [];
  delete t.resultado;
  delete t.vinculo;
}

function resumo(t: Trabalho) {
  // Somar em milionésimos de dólar, a unidade de arredondamento da política de IA.
  const custo = t.medicoes.reduce((total, m) => total + Math.round(m.custoUsd * 1e6), 0);
  return {
    id: t.id, versao: t.versao, area: t.area, estado: t.estado, motivo: t.motivo, vinculo: t.vinculo,
    movimentos: [...t.movimentos], documentos: t.documentos, paginas: t.paginas, semLeitura: t.semLeitura,
    chamadas: t.medicoes.length, custoUsd: custo / 1e6,
    tokensEntrada: t.medicoes.reduce((n, m) => n + m.uso.input_tokens, 0),
    tokensSaida: t.medicoes.reduce((n, m) => n + m.uso.output_tokens, 0)
  };
}
export type ResumoOperacao = ReturnType<typeof resumo>;
const contexto = 'autos:simulacao:fila:v1';

/** Fila única do ensaio. Sem integração com cobrança, provedor, banco remoto ou variáveis reais. */
export class FilaAutos {
  private trabalhos = new Map<string, Trabalho>();
  private ligada = false;
  private ocupada = false;

  constructor(ambiente: Ambiente, private readonly limitePorConta = Infinity) {
    this.configurar(ambiente);
  }

  configurar(ambiente: Ambiente) {
    this.ligada = ['test', 'development'].includes(ambiente.NODE_ENV ?? '') && ambiente.AUTOS_OPERACAO_SIMULADA === 'sim';
    if (!this.ligada) {
      for (const t of this.trabalhos.values()) {
        if (t.estado === 'aguardando' || t.estado === 'em_analise') devolver(t, 'operacao_desligada');
      }
    }
  }

  enfileirar(p: PedidoLocal) {
    if (!this.ligada) throw new Error('Operação local desligada.');
    if (!p.dono.trim() || !p.area.trim() || !p.base.caso.id.trim() || !p.documentos.length ||
        !Number.isSafeInteger(p.versao) || p.versao < 1) throw new Error('Pedido local inválido.');
    const caso = p.base.caso.id;
    const id = hash([p.dono, caso, p.versao]);
    const documentos = unicos(p);
    const assinatura = hash([p.area, p.base.caso, p.base.pecas, [...p.base.vigentes], p.base.historico, documentos]);
    const anterior = this.trabalhos.get(id);
    if (anterior) {
      if (assinatura !== anterior.assinatura) throw new Error('Pedido diferente para a mesma versão do caso.');
      return id;
    }
    let paginas = 0;
    let semLeitura = 0;
    for (const { extracao } of documentos) {
      paginas += extracao.total;
      semLeitura += extracao.total - extracao.paginas.filter(p => p.metodo !== 'imagem' && p.metodo !== 'erro').length;
    }
    this.trabalhos.set(id, {
      id, dono: p.dono, caso, versao: p.versao, area: p.area, assinatura, estado: 'aguardando',
      movimentos: [], medicoes: [], documentos: documentos.length, paginas, semLeitura,
      pendentes: structuredClone(documentos), resultado: structuredClone(p.base)
    });
    return id;
  }

  consultar(dono: string, id: string) {
    const t = this.trabalhos.get(id);
    return t?.dono === dono ? resumo(t) : null;
  }

  abrir(dono: string, vinculo: string) {
    const t = [...this.trabalhos.values()].find(t => t.dono === dono && t.estado === 'disponivel' && t.vinculo === vinculo);
    return t?.resultado && t.resultado.caso.id === t.caso ? structuredClone(t.resultado) : null;
  }

  consumo(dono: string) {
    return [...this.trabalhos.values()].filter(t => t.dono === dono && t.estado === 'disponivel').length;
  }

  devolver(dono: string, id: string, motivo: 'revisao_solicitada') {
    const t = this.trabalhos.get(id);
    if (!t || t.dono !== dono || t.estado === 'devolvido') return false;
    devolver(t, motivo);
    return true;
  }

  /** Um passo conclui no máximo um documento. A reserva pertence ao caso inteiro. */
  async passo(responder: ResponderLocal): Promise<boolean> {
    if (!this.ligada || this.ocupada) return false;
    const t = [...this.trabalhos.values()].find(t => t.estado === 'em_analise' || t.estado === 'aguardando');
    if (!t) return false;
    if (t.estado === 'aguardando') {
      if (this.consumo(t.dono) >= this.limitePorConta) {
        devolver(t, 'sem_cota');
        return true;
      }
      t.movimentos.push('reserva');
      t.estado = 'em_analise';
    }
    if (t.semLeitura) {
      devolver(t, 'paginas_sem_leitura');
      return true;
    }
    this.ocupada = true;
    try {
      const doc = t.pendentes[0];
      const simular = simularLeitura((etapa, mensagem) => {
        if (t.estado !== 'em_analise') throw new Error('Operação interrompida.');
        return responder(doc.documentoId, etapa, mensagem);
      }, m => t.medicoes.push(m));
      const resultado = await lerPecas(t.resultado!, doc, simular);
      if (t.estado !== 'em_analise') return true;
      t.resultado = resultado;
      t.pendentes.shift();
      if (!t.pendentes.length) {
        if (resultado.caso.id !== t.caso || !resultado.pecas.length) throw new Error('Sem vínculo.');
        t.vinculo = randomUUID();
        t.estado = 'disponivel';
        t.movimentos.push('consumo');
      }
    } catch {
      if (t.estado === 'em_analise') devolver(t, 'falha_na_leitura');
    } finally {
      this.ocupada = false;
    }
    return true;
  }

  async executar(responder: ResponderLocal) {
    while (await this.passo(responder)) { /* um trabalho por vez */ }
  }

  /** Fim do ensaio descartável, depois de colher os indicadores. Não equivale a um estorno. */
  encerrarSimulacao() {
    if (this.ocupada) throw new Error('Aguarde o fim do passo.');
    this.ligada = false;
    this.trabalhos.clear();
  }

  /** Imagem interna do ensaio entre documentos. Não aceitar arquivos do usuário. */
  exportar(chave: Buffer) {
    if (this.ocupada) throw new Error('Aguarde o fim do passo.');
    return cifrar(serialize([this.limitePorConta, this.trabalhos]), chave, contexto);
  }

  static retomar(ambiente: Ambiente, imagem: Uint8Array, chave: Buffer) {
    const dados = decifrar(imagem, chave, contexto);
    if (!dados) throw new Error('Imagem da fila inválida.');
    const [limite, trabalhos] = deserialize(dados);
    const fila = new FilaAutos(ambiente, limite);
    fila.trabalhos = trabalhos;
    fila.configurar(ambiente);
    return fila;
  }
}
