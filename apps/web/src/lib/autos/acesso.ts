import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

interface Sessao {
  auth: { getUser(): Promise<{ data: { user: { id: string } | null }; error: unknown }> };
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

/** O mesmo critério rege o atalho e a entrada direta, inclusive sem Supabase configurado. */
export async function permiteAutos(
  flag: string | undefined, obterSessao: () => Promise<Sessao | null> = criarSessao
): Promise<boolean> {
  if (flag !== 'sim') return false;
  try {
    const sessao = await obterSessao();
    if (!sessao) return false;
    const usuario = await sessao.auth.getUser();
    if (usuario.error || !usuario.data.user) return false;
    const acesso = await sessao.rpc('conta_tem_acesso');
    return !acesso.error && acesso.data === true;
  } catch {
    return false;
  }
}
