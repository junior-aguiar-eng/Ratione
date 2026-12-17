import { createHash } from 'node:crypto';
import { z } from 'zod';
import { validarDocumento, type TipoDeDocumento } from './validar';
import { lerLocalmente } from './leitorLocal';

const numero = z.int().positive();
const avisos = z.array(z.string().min(1));
const cabecalho = z.object({
  total: numero, marcadores: z.array(z.object({ titulo: z.string().min(1), pagina: numero })), avisos
});
const pagina = z.object({
  numero, texto: z.string(), avisos,
  metodo: z.enum(['nativo', 'docling', 'ocr', 'branco', 'imagem', 'erro']),
  // Início de cada fragmento PDF em pontos, com origem no canto inferior esquerdo.
  posicoes: z.array(z.object({ texto: z.string(), x: z.number(), y: z.number() }))
}).refine(p => ['erro', 'imagem'].includes(p.metodo) ? p.avisos.length > 0 :
  p.metodo === 'branco' ? !p.texto.trim() : !!p.texto.trim(), 'Página sem texto ou diagnóstico');

type Cabecalho = z.infer<typeof cabecalho>;
export type PaginaExtraida = z.infer<typeof pagina>;
export interface ResultadoExtracao extends Cabecalho {
  tipo: TipoDeDocumento;
  versao: number;
  paginacao: 'fisica' | 'logica';
  paginas: PaginaExtraida[];
}

export type Leitor = (entrada: {
  bytes: Uint8Array; tipo: TipoDeDocumento; prontas: number[]; sinal: AbortSignal;
}) => AsyncIterable<Cabecalho | PaginaExtraida>;

interface Trabalho {
  paginas: Map<number, PaginaExtraida>;
  cabecalho?: Cabecalho;
  pendente?: Promise<ResultadoExtracao>;
  controle: AbortController;
  interessados: number;
}

class ErroDeProtocolo extends Error {}

export function criarSessaoExtracao(leitor: Leitor = lerLocalmente()) {
  const trabalhos = new Map<string, Trabalho>();
  return {
    leitor, trabalhos,
    limpar() {
      for (const trabalho of trabalhos.values()) trabalho.controle.abort();
      trabalhos.clear();
    }
  };
}

export interface EntradaExtracao {
  bytes: Uint8Array;
  versao: number;
  sessao?: ReturnType<typeof criarSessaoExtracao>;
  sinal?: AbortSignal;
}

async function* lerTexto(bytes: Uint8Array, prontas: number[]) {
  const partes = new TextDecoder('utf-8', { fatal: true }).decode(bytes).split('\f');
  yield { total: partes.length, marcadores: [], avisos: [] };
  const anteriores = new Set(prontas);
  for (const [i, texto] of partes.entries()) {
    if (anteriores.has(i + 1)) continue;
    yield { numero: i + 1, texto, metodo: texto.trim() ? 'nativo' as const : 'branco' as const, avisos: [], posicoes: [] };
  }
}

async function executar(
  t: Trabalho, leitor: Leitor, tipo: TipoDeDocumento, bytes: Uint8Array, versao: number, sinal: AbortSignal
): Promise<ResultadoExtracao> {
  const prontas = [...t.paginas.keys()];
  const paginas = new Map(t.paginas);
  if (!t.cabecalho || prontas.length < t.cabecalho.total) {
    const fluxo = tipo === 'txt' ? lerTexto(bytes, prontas) : leitor({ bytes, tipo, prontas, sinal });
    let iniciado = false;
    for await (const item of fluxo) {
      sinal.throwIfAborted();
      if (!iniciado) {
        const meta = cabecalho.parse(item);
        if (meta.marcadores.some(m => m.pagina > meta.total) || (t.cabecalho && t.cabecalho.total !== meta.total)) {
          throw new ErroDeProtocolo('Contagem de páginas ou marcadores incompatíveis.');
        }
        t.cabecalho = meta;
        iniciado = true;
        continue;
      }
      const p = pagina.parse(item);
      if (p.numero > t.cabecalho!.total || paginas.has(p.numero)) {
        throw new ErroDeProtocolo('Página repetida ou fora do intervalo: ' + p.numero);
      }
      paginas.set(p.numero, p);
      if (p.metodo !== 'erro') t.paginas.set(p.numero, p);
    }
    sinal.throwIfAborted();
    if (!iniciado) throw new Error('Leitura interrompida antes da contagem de páginas.');
  }
  const meta = t.cabecalho!;
  const avisos = [...meta.avisos];
  if (tipo === 'pdf' && !meta.marcadores.length) avisos.push('PDF sem marcadores. Confira os limites das peças.');
  if (tipo !== 'pdf') avisos.push('Divisões lógicas. A paginação física não foi determinada.');
  return {
    ...meta, tipo, versao, avisos, paginacao: tipo === 'pdf' ? 'fisica' : 'logica',
    paginas: Array.from({ length: meta.total }, (_, i) => paginas.get(i + 1) ?? {
      numero: i + 1, texto: '', metodo: 'erro', avisos: ['Página ausente na resposta do leitor.'], posicoes: []
    })
  };
}

/** O cache pertence a uma única sessão e configuração de leitura. Não há cache global nem escrita em disco. */
export async function extrairDocumento({
  bytes, versao, sessao = criarSessaoExtracao(), sinal
}: EntradaExtracao): Promise<ResultadoExtracao> {
  sinal?.throwIfAborted();
  const validacao = validarDocumento(bytes);
  if (!validacao.ok) throw new Error(validacao.mensagem);
  if (!numero.safeParse(versao).success) throw new Error('Número de versão inválido.');
  const chave = versao + ':' + createHash('sha256').update(bytes).digest('hex');
  const anterior = sessao.trabalhos.get(chave);
  const t: Trabalho = anterior && !anterior.controle.signal.aborted ? anterior : {
    paginas: new Map(anterior?.paginas), cabecalho: anterior?.cabecalho,
    controle: new AbortController(), interessados: 0
  };
  sessao.trabalhos.set(chave, t);
  t.interessados++;
  if (!t.pendente) {
    t.pendente = executar(t, sessao.leitor, validacao.tipo, Buffer.from(bytes), versao, t.controle.signal)
      .catch(erro => {
        // Uma resposta contraditória ou rejeitada após a última página não é um cache válido.
        if (t.paginas.size === t.cabecalho?.total || erro instanceof z.ZodError ||
            erro instanceof ErroDeProtocolo || erro instanceof SyntaxError) {
          t.paginas.clear();
          t.cabecalho = undefined;
        }
        throw erro;
      })
      .finally(() => { t.pendente = undefined; });
  }
  const pendente = t.pendente;
  return new Promise<ResultadoExtracao>((resolve, reject) => {
    const cancelar = () => {
      reject(sinal!.reason);
      if (--t.interessados === 0) t.controle.abort();
    };
    sinal?.addEventListener('abort', cancelar, { once: true });
    pendente.then(resolve, reject).finally(() => {
      sinal?.removeEventListener('abort', cancelar);
      if (!sinal?.aborted) t.interessados--;
    });
  }).then(resultado => structuredClone(resultado));
}
