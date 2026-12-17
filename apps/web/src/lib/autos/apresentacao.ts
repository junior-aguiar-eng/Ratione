import type { CasoAutosV1 as Caso } from '@ratione/autos';
import { dataCurta } from '../datas';
import { prepararPaginas } from '../argumenta/extracao';

export type Registro = {
  id: string;
  texto: string;
  categoria: string;
  apoio: Caso['fatos'][number]['apoio'];
  feitoId?: string;
  data?: string;
  indice: string;
  anterior?: { texto: string; apoio: Registro['apoio'] };
  revisao?: Caso['correcoes'][number]['validacao'];
};

function normalizar(texto: string) {
  return texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim().replace(/\s+/g, ' ');
}

export function buscar(registros: Registro[], busca: string) {
  const termo = normalizar(busca);
  return registros.filter(r => r.indice.includes(termo));
}

export function quadroPatrimonial(c: Caso) {
  const rubricas = new Map<string, { titulo: number; guia: number }>();
  for (const { valor } of c.fatos) {
    if (!valor) continue;
    const par = rubricas.get(valor.rubrica) ?? { titulo: 0, guia: 0 };
    par[valor.etapa] += valor.centavos;
    rubricas.set(valor.rubrica, par);
  }
  const total = { titulo: 0, guia: 0, diferenca: 0 };
  const linhas = Array.from(rubricas, ([rubrica, { titulo, guia }]) => {
    total.titulo += titulo;
    total.guia += guia;
    total.diferenca += guia - titulo;
    return { rubrica, titulo, guia, diferenca: guia - titulo };
  });
  return { linhas, total, lacuna: c.lacunas.find(l => l.id === 'l2')! };
}

const tipos = {
  ocorrencia: 'Ocorrência', alegacao: 'Alegação', inferencia: 'Inferência',
  decisao: 'Decisão', parecer: 'Parecer', cumprimento: 'Cumprimento'
};

/** Seleção editorial exclusiva da demonstração. IDs internos remetem às peças do exemplo.
 * Não se deduz resultado de menções em petições ou do último movimento do caso. */
export function apresentar(c: Caso) {
  const correcoes = new Map<string, Caso['correcoes'][number]>();
  for (const correcao of c.correcoes) {
    const anterior = correcoes.get(correcao.alvoId);
    if (!anterior || anterior.validacao.em <= correcao.validacao.em) correcoes.set(correcao.alvoId, correcao);
  }
  function corrigir<T extends Pick<Registro, 'id' | 'texto' | 'apoio'>>(r: T) {
    const correcao = correcoes.get(r.id);
    return correcao ? {
      ...r, anterior: { texto: r.texto, apoio: r.apoio }, revisao: correcao.validacao,
      texto: correcao.texto, apoio: correcao.apoio
    } : r;
  }
  const marcos = c.marcos.map(corrigir).sort((a, b) => a.data.localeCompare(b.data));
  const decisoes = c.pronunciamentos.map(corrigir).sort((a, b) => a.data.localeCompare(b.data));
  const decisao = (id: string) => decisoes.find(d => d.id === id)!;
  const marco = (id: string) => marcos.find(m => m.id === id)!;
  const lacuna = (id: string) => c.lacunas.find(l => l.id === id)!;
  const feito = (id: string) => c.feitos.find(f => f.id === id)!;
  const autor = (id: string) => c.participantes.find(p => p.id === id)!.papel;
  const excerto = (id: string) => c.excertos.find(e => e.id === id)!;
  const origens = (id: string) => {
    const e = excerto(id);
    const d = c.documentos.find(d => d.id === e.documentoId && d.versao === e.versao)!;
    return d.feitos.map(id => feito(id).externo ?? id);
  };
  const filiacoes = c.relacoes.filter(r => r.tipo !== 'remissao');
  const mapa: { feito: Caso['feitos'][number]; nivel: number; ultimo: Caso['marcos'][number]; pai?: string }[] = [];
  function listar(pai?: string, nivel = 0) {
    for (const f of c.feitos) {
      if (filiacoes.find(r => r.de === f.id)?.para !== pai) continue;
      mapa.push({ feito: f, nivel, pai, ultimo: marcos.filter(m => m.feitoId === f.id && m.estado).at(-1)! });
      listar(f.id, nivel + 1);
    }
  }
  listar();
  const registros: Registro[] = [];
  function incluir(categoria: string, r: Omit<Registro, 'categoria' | 'indice'>, mais = '') {
    const volume = r.feitoId ? feito(r.feitoId) : null;
    const fonte = 'excertos' in r.apoio
      ? r.apoio.excertos.map(id => [excerto(id).trecho, ...origens(id)].join(' ')).join(' ')
      : lacuna(r.apoio.lacunaId).impacto;
    const indice = normalizar([categoria, r.texto, volume?.externo, volume?.titulo, fonte, mais,
      r.data && dataCurta(r.data)].join(' '));
    registros.push({ ...r, categoria, indice });
  }
  for (const d of decisoes) incluir('Decisão', d, [autor(d.autorId), d.fundamento, d.efeito].join(' '));
  for (const p of c.pedidos) incluir('Pedido', corrigir(p), autor(p.autorId));
  for (const q of c.questoes) incluir('Questão', corrigir(q));
  for (const f of c.fatos) incluir(tipos[f.tipo], corrigir(f), f.autorId && autor(f.autorId));
  for (const m of marcos) incluir('Marco', m, m.estado);
  for (const l of c.lacunas) incluir('Lacuna', {
    id: l.id, texto: l.falta, feitoId: l.feitoId, apoio: { lacunaId: l.id }
  });
  for (const p of c.participantes) incluir('Participante', { ...p, texto: p.papel });
  const registro = (id: string) => registros.find(r => r.id === id)!;
  function paraArgumenta(id: string) {
    const d = decisoes.find(d => d.id === id);
    if (!d || !('excertos' in d.apoio)) return null;
    const trechos = d.apoio.excertos.map(excerto);
    const [origem] = trechos;
    if (!trechos.every(e => e.documentoId === origem.documentoId && e.versao === origem.versao)) return null;
    // Nunca enviar o volume inteiro ou o conteúdo de outros registros para o leitor.
    return prepararPaginas(trechos.sort((a, b) => a.pagina - b.pagina)
      .map(e => ({ numero: e.pagina, texto: e.trecho })));
  }
  const recursos = [decisao('dec27'), decisao('dec31')];
  return {
    registros, registro, marcos, decisoes, mapa, feito, autor, excerto, origens, lacuna, recursos, paraArgumenta,
    levantamento: { ordem: decisao('dec16'), lacuna: lacuna('l3') },
    vista: { ordem: marco('m45'), lacuna: lacuna('l4') },
    evolucao: ['m7', 'm12', 'm13', 'm17', 'm27', 'm31', 'm36', 'm45'].map(marco),
    patrimonio: quadroPatrimonial(c)
  };
}
export type Leitura = ReturnType<typeof apresentar>;
