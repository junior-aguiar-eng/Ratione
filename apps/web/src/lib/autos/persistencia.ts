import { z } from 'zod';
import { cifrar, decifrar } from '../documentos/cifra';
import { LIMITES_DE_DOCUMENTO } from '../documentos/validar';
import { enviarDocumento, type DependenciasDeDocumentos } from '../documentos/servico';
import { usuarioDosAutos, type Sessao } from './acesso';
import { restaurarAutos, serializarAutos, validarConteudoAutos } from './conteudo';

/** Apenas o ensaio injeta banco local e chave aleatória. A opção da tela não habilita gravação. */
export interface DependenciasAutos {
  sessao: () => Promise<Sessao | null>;
  sql: (consulta: string, argumentos: unknown[]) => Promise<unknown[]>;
  simulacao?: { chave: Buffer; documentos?: DependenciasDeDocumentos };
}

const dias = z.int().min(1).max(LIMITES_DE_DOCUMENTO.retencaoDias);
const identidade = { autosId: z.uuid().toLowerCase(), versao: z.int().positive(), dias };
const aviso = 'Guardar o caso, textos extraídos, nomes, pedidos, notas e leituras em uma versão cifrada. ' +
  'O prazo pode diminuir se uma fonte expirar ou for excluída. Exclua os autos para remover todas as versões. ' +
  'Não use autos reais neste ensaio. A pseudonimização pode falhar. Não envie material sigiloso, ' +
  'dados sensíveis ou de crianças sem autorização e base adequada.';

function textoDaVersao(prazo: number) {
  return aviso + ' O limite escolhido é de ' + prazo + (prazo === 1 ? ' dia.' : ' dias.');
}

export function avisoAutos(autosId: string, versao: number, prazo: number) {
  const dados = z.strictObject(identidade).parse({ autosId, versao, dias: prazo });
  return { ...dados, texto: textoDaVersao(dados.dias) };
}

export function avisoOriginalAutos(prazo: number) {
  return {
    dias: dias.parse(prazo),
    texto: 'Guardar somente o arquivo sintético cifrado por até ' + prazo + (prazo === 1 ? ' dia.' : ' dias.') +
      ' Excluir o original também remove as versões dependentes. Não use documentos reais, sigilosos, de crianças' +
      ' ou com dados sensíveis neste ensaio. O detector de nomes pode falhar. Salvar o caso exige outra confirmação.'
  };
}

const pedido = z.strictObject({
  ...identidade,
  pastaId: z.uuid().nullable().default(null),
  itens: z.array(z.uuid()).default([]),
  confirmacao: z.strictObject({ ...identidade, texto: z.string(), aceito: z.literal(true) }),
  conteudo: z.unknown()
}).refine(p => p.confirmacao.autosId === p.autosId && p.confirmacao.versao === p.versao &&
  p.confirmacao.dias === p.dias && p.confirmacao.texto === textoDaVersao(p.dias));

const contexto = (usuario: string, id: string, versao: number) =>
  ['autos', 1, usuario.toLowerCase(), id.toLowerCase(), versao].join('/');
const indisponivel = { ok: false, motivo: 'indisponivel' } as const;
const invalido = { ok: false, motivo: 'entrada_invalida' } as const;
const ausente = { ok: false, motivo: 'nao_encontrado' } as const;

export function persistenciaAutos(dep: DependenciasAutos) {
  const chave = dep.simulacao?.chave;
  return {
    async guardarOriginal(bytes: Uint8Array, confirmacao: unknown) {
      const documentos = dep.simulacao?.documentos;
      if (!documentos || !dias.safeParse(documentos.retencaoDias).success || documentos.chave.length !== 32) {
        return indisponivel;
      }
      const dono = await usuarioDosAutos(dep.sessao);
      if (!dono) return indisponivel;
      const esperado = avisoOriginalAutos(documentos.retencaoDias);
      const aceite = z.strictObject({
        dias: z.literal(esperado.dias), texto: z.literal(esperado.texto), aceito: z.literal(true)
      });
      if (!aceite.safeParse(confirmacao).success) return invalido;
      try {
        return await enviarDocumento(dono.id, bytes, documentos);
      } catch {
        return indisponivel;
      }
    },

    async salvar(entrada: unknown) {
      if (!chave || chave.length !== 32) return indisponivel;
      const dono = await usuarioDosAutos(dep.sessao);
      if (!dono) return indisponivel;
      const r = pedido.safeParse(entrada);
      if (!r.success) return invalido;
      const p = r.data;
      let conteudo;
      try {
        conteudo = validarConteudoAutos(p.conteudo);
      } catch {
        return invalido;
      }
      try {
        const bytes = serializarAutos(conteudo);
        const cifra = cifrar(bytes, chave, contexto(dono.id, p.autosId, p.versao));
        const [linha] = await dep.sql(
          'select public.gravar_versao_autos($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) as expira',
          [dono.id, p.autosId, p.versao, p.pastaId, p.dias, p.confirmacao.aceito, cifra,
            [...new Set(conteudo.origens.map(o => o.originalId))],
            [...new Set(conteudo.analises.map(a => a.analiseId))], [...new Set(p.itens)]]
        );
        const { expira } = z.object({ expira: z.date() }).parse(linha);
        return { ok: true, autosId: p.autosId, versao: p.versao, expiraEm: expira.toISOString() } as const;
      } catch {
        // Não propagar mensagens do banco, dados da validação ou conteúdo para logs e respostas.
        return indisponivel;
      }
    },

    async abrir(autosId: string, versao: number) {
      if (!chave || chave.length !== 32) return indisponivel;
      const dono = await usuarioDosAutos(dep.sessao);
      if (!dono) return indisponivel;
      if (!z.uuid().safeParse(autosId).success || !Number.isSafeInteger(versao) || versao < 1) return invalido;
      try {
        const [linha] = await dep.sql('select public.abrir_versao_autos($1,$2,$3) as conteudo', [dono.id, autosId, versao]);
        const { conteudo } = z.object({ conteudo: z.instanceof(Uint8Array).nullable() }).parse(linha);
        if (!conteudo) return ausente;
        const dados = decifrar(conteudo, chave, contexto(dono.id, autosId, versao));
        return dados ? { ok: true, conteudo: restaurarAutos(dados) } as const : indisponivel;
      } catch {
        return indisponivel;
      }
    },

    async apagar(autosId: string) {
      const dono = await usuarioDosAutos(dep.sessao);
      if (!dono) return indisponivel;
      if (!z.uuid().safeParse(autosId).success) return invalido;
      try {
        const [linha] = await dep.sql('select public.apagar_autos($1,$2) as total', [dono.id, autosId]);
        const { total } = z.object({ total: z.int().nonnegative() }).parse(linha);
        return total ? { ok: true, total } as const : ausente;
      } catch {
        return indisponivel;
      }
    }
  };
}
