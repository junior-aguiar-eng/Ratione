import { DataIsoSchema, OrigemDadoSchema, ValidacaoHumanaSchema } from '@ratione/core';
import { z } from 'zod';

const texto = z.string().trim().min(1);
const id = texto;
const positivo = z.int().positive();
const apoio = z.union([
  z.strictObject({ excertos: z.array(id).min(1) }),
  z.strictObject({ lacunaId: id })
]);
const afirmacao = {
  id, feitoId: id, texto, apoio, origem: OrigemDadoSchema,
  validacao: ValidacaoHumanaSchema.optional()
};
const datada = { ...afirmacao, data: DataIsoSchema };

function lista<T extends z.ZodType>(item: T) {
  return z.array(item).default([]);
}

const colecoes = z.strictObject({
  feitos: lista(z.strictObject({
    id, externo: texto.optional(), titulo: texto, tipo: z.enum(['principal', 'incidente', 'recurso'])
  })),
  relacoes: lista(z.strictObject({
    id, de: id, para: id, tipo: z.enum(['origem', 'recurso', 'remissao'])
  })),
  participantes: lista(z.strictObject({ id, papel: texto, apoio })),
  // Uma versão tem um só texto, ainda que juntada a vários feitos.
  documentos: lista(z.strictObject({
    id, versao: positivo, feitos: z.array(id).min(1), paginas: z.array(z.string()).min(1),
    quebras: z.array(z.array(positivo)).optional()
  })),
  excertos: lista(z.strictObject({
    id, casoId: id, documentoId: id, versao: positivo, pagina: positivo, trecho: texto
  })),
  lacunas: lista(z.strictObject({ id, feitoId: id, falta: texto, impacto: texto })),
  pedidos: lista(z.strictObject({ ...datada, autorId: id })),
  pronunciamentos: lista(z.strictObject({
    ...datada, autorId: id, fundamento: texto, efeito: texto,
    pedidos: z.array(z.strictObject({ pedidoId: id, alcance: texto })).min(1)
  })),
  marcos: lista(z.strictObject({
    ...datada, estado: texto.optional(), pendencia: texto.optional()
  })),
  questoes: lista(z.strictObject(datada)),
  fatos: lista(z.strictObject({
    ...datada, autorId: id.optional(),
    tipo: z.enum(['ocorrencia', 'alegacao', 'parecer', 'inferencia', 'decisao', 'cumprimento']),
    valor: z.strictObject({
      rubrica: texto, etapa: z.enum(['titulo', 'guia']), centavos: z.int().nonnegative()
    }).optional()
  })),
  // A correção se sobrepõe ao texto na leitura, sem reescrever a fonte ou a afirmação original.
  correcoes: lista(z.strictObject({ id, alvoId: id, texto, apoio, validacao: ValidacaoHumanaSchema }))
});

const loteSchema = colecoes.partial().extend({ casoId: id });
export type LoteAutos = z.infer<typeof loteSchema>;

const estrutura = z.strictObject({
  versao: z.literal(1), id, titulo: texto,
  ...colecoes.shape
});
type Caso = z.infer<typeof estrutura>;
type Colecao = keyof z.infer<typeof colecoes>;
const nomes = colecoes.keyof().options;
type Registro = Caso[Colecao][number];

function chave(item: Registro): string {
  return 'paginas' in item ? JSON.stringify([item.id, item.versao]) : item.id;
}

function conferirFeitos(c: Caso, erro: (mensagem: string) => void) {
  const externos = new Map<string, string>();
  const feitos = new Map(c.feitos.map(f => [f.id, f]));
  const pais = new Map<string, string>();
  for (const f of c.feitos) {
    if (!f.externo) continue;
    const anterior = externos.get(f.externo);
    if (anterior) erro('Identificador ' + f.externo + ' repetido nos feitos ' + anterior + ' e ' + f.id);
    externos.set(f.externo, f.id);
  }
  for (const r of c.relacoes) {
    const de = feitos.get(r.de);
    const vinculo = 'Relação ' + r.id + ' (' + r.de + ' → ' + r.para + ')';
    if (!de || !feitos.has(r.para)) {
      erro(vinculo + ' aponta para feito inexistente');
      continue;
    }
    if (r.tipo === 'remissao') continue;
    if ((r.tipo === 'recurso') !== (de.tipo === 'recurso')) erro(vinculo + ' incompatível com o tipo do feito');
    if (pais.has(r.de)) erro(vinculo + ' repete a filiação de ' + r.de);
    pais.set(r.de, r.para);
  }
  // Percurso iterativo para não depender da profundidade da árvore.
  const visitados = new Set<string>();
  for (const f of c.feitos) {
    if (f.tipo === 'recurso' && !pais.has(f.id)) erro('Recurso ' + f.id + ' sem origem');
    const caminho = new Set<string>();
    let atual: string | undefined = f.id;
    while (atual && !visitados.has(atual)) {
      if (caminho.has(atual)) {
        erro('Ciclo de filiação ' + [...caminho, atual].join(' → '));
        break;
      }
      caminho.add(atual);
      atual = pais.get(atual);
    }
    for (const visitado of caminho) visitados.add(visitado);
  }
}

function conferirVinculos(c: Caso, erro: (mensagem: string) => void) {
  const indices = new Map<Colecao, Set<string>>();
  for (const nome of nomes) {
    const ids = new Set<string>();
    for (const item of c[nome]) {
      const k = chave(item);
      if (ids.has(k)) erro(nome + ' com chave repetida ' + k);
      ids.add(k);
    }
    indices.set(nome, ids);
  }
  function exigir(de: string, nome: Colecao, destino: string) {
    if (!indices.get(nome)?.has(destino)) erro(de + ' aponta para um ID ausente em ' + nome + ' (' + destino + ')');
  }

  conferirFeitos(c, erro);
  const documentos = new Map(c.documentos.map(d => [chave(d), d]));
  for (const d of c.documentos) {
    for (const feito of d.feitos) exigir('documento ' + chave(d), 'feitos', feito);
    if (d.quebras && (d.quebras.length !== d.paginas.length || d.quebras.some((q, i) =>
      q.some((offset, j) => d.paginas[i][offset - 1] !== '\n' || (j > 0 && offset <= q[j - 1]))))) {
      erro('Quebras incompatíveis com as páginas de ' + chave(d));
    }
  }
  for (const e of c.excertos) {
    const ref = 'excerto ' + e.id + ' em ' + e.documentoId + ' v' + e.versao + ' página ' + e.pagina;
    if (e.casoId !== c.id) erro(ref + ' pertence ao caso ' + e.casoId);
    const d = documentos.get(JSON.stringify([e.documentoId, e.versao]));
    const pagina = d?.paginas[e.pagina - 1];
    if (!d) erro(ref + ' sem essa versão do documento');
    else if (pagina === undefined) erro(ref + ' inexistente');
    else if (!pagina.includes(e.trecho)) erro(ref + ' sem correspondência do trecho');
  }
  const alvos = new Set<string>();
  const navegaveis = new Set([...c.participantes, ...c.lacunas].map(r => r.id));
  if (navegaveis.size !== c.participantes.length + c.lacunas.length) erro('ID ambíguo nos registros salvos');
  for (const nome of ['pedidos', 'pronunciamentos', 'marcos', 'questoes', 'fatos'] as const) {
    for (const item of c[nome]) {
      if (navegaveis.has(item.id)) erro('ID ambíguo nos registros salvos ' + item.id);
      if (alvos.has(item.id)) erro('Alvo de correção ambíguo ' + item.id);
      alvos.add(item.id);
    }
  }
  for (const nome of nomes) {
    for (const item of c[nome]) {
      const ref = nome + ' ' + item.id;
      if ('feitoId' in item) exigir(ref, 'feitos', item.feitoId);
      if ('autorId' in item && item.autorId) exigir(ref, 'participantes', item.autorId);
      if ('alvoId' in item && !alvos.has(item.alvoId)) erro(ref + ' sem alvo ' + item.alvoId);
      if ('pedidos' in item) {
        for (const p of item.pedidos) exigir(ref, 'pedidos', p.pedidoId);
      }
      if ('apoio' in item) {
        if ('lacunaId' in item.apoio) exigir(ref, 'lacunas', item.apoio.lacunaId);
        else for (const e of item.apoio.excertos) exigir(ref, 'excertos', e);
      }
    }
  }
}

export const CasoAutosV1Schema = estrutura.superRefine((caso, ctx) => {
  conferirVinculos(caso, message => ctx.addIssue({ code: 'custom', message }));
});
export type CasoAutosV1 = z.infer<typeof CasoAutosV1Schema>;

export function validarCaso(entrada: unknown): CasoAutosV1 {
  return CasoAutosV1Schema.parse(entrada);
}

/** A identidade é a do registro (incluindo a versão documental), independente da divisão em lotes. */
export function aplicarLote(caso: CasoAutosV1, lote: LoteAutos): CasoAutosV1 {
  const novos = loteSchema.parse(lote);
  const resultado = validarCaso(caso);
  if (novos.casoId !== resultado.id) throw new Error('Lote de outro caso ' + novos.casoId);
  for (const nome of nomes) {
    if (!novos[nome]?.length) continue;
    const destino: Registro[] = resultado[nome];
    const existentes = new Map(destino.map(item => [chave(item), item]));
    for (const item of novos[nome]) {
      const k = chave(item);
      const anterior = existentes.get(k);
      if (!anterior) {
        destino.push(item);
        existentes.set(k, item);
      } else if ('paginas' in anterior && 'paginas' in item &&
        JSON.stringify(anterior.quebras) === JSON.stringify(item.quebras) &&
        anterior.paginas.length === item.paginas.length &&
        anterior.paginas.every((pagina, i) => pagina === item.paginas[i])) {
        // A nova juntada expande a procedência da versão sem alterar o seu conteúdo.
        anterior.feitos = [...new Set([...anterior.feitos, ...item.feitos])];
      } else if (JSON.stringify(anterior) !== JSON.stringify(item)) {
        throw new Error('Conflito em ' + nome + ' ' + k + '. Registre nova versão ou correção.');
      }
    }
  }
  return validarCaso(resultado);
}
