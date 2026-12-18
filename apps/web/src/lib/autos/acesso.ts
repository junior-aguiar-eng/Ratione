import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { usuarioAutenticadoNaoAnonimo } from '../sessaoValidada';

export interface Sessao {
  auth: { getUser(): Promise<{ data: { user: { id: string; is_anonymous?: boolean } | null }; error: unknown }> };
  rpc(nome: 'conta_tem_acesso'): PromiseLike<{ data: unknown; error: unknown }>;
}

async function criarSessao(): Promise<Sessao | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const chave = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !chave) return null;
  const jar = await cookies();
  return createServerClient(url, chave, {
    cookies: { getAll: () => jar.getAll(), setAll: () => { /* O proxy renova a sessão. */ } }
  });
}

/** A identidade vem da sessão verificada no servidor, nunca do pedido de gravação. */
export async function usuarioDosAutos(obterSessao: () => Promise<Sessao | null> = criarSessao) {
  try {
    const sessao = await obterSessao();
    if (!sessao) return null;
    const { data, error } = await sessao.auth.getUser();
    const usuario = usuarioAutenticadoNaoAnonimo(data.user);
    if (error || !usuario) return null;
    const acesso = await sessao.rpc('conta_tem_acesso');
    return !acesso.error && acesso.data === true ? usuario : null;
  } catch {
    return null;
  }
}

/** O atalho e a entrada direta pertencem à mesma identidade validada no servidor. */
export async function identidadeDoPiloto(
  flag: string | undefined, obterSessao: () => Promise<Sessao | null> = criarSessao
) {
  if (flag !== 'sim') return null;
  return (await usuarioDosAutos(obterSessao))?.id ?? null;
}

export async function permiteAutos(flag: string | undefined, obterSessao = criarSessao) {
  return (await identidadeDoPiloto(flag, obterSessao)) !== null;
}
