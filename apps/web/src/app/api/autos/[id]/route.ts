import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { veioDoSite } from '../../../../lib/origem';
import { usuarioDosAutos } from '../../../../lib/autos/acesso';

export const dynamic = 'force-dynamic';

/** O descarte continua disponível sem habilitar salvamento, descriptografia ou leitura de autos reais. */
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!veioDoSite(request)) return Response.json({ mensagem: 'Origem não permitida.' }, { status: 403 });
  const id = z.uuid().safeParse((await params).id);
  if (!id.success) return Response.json({ mensagem: 'Autos não encontrados.' }, { status: 404 });
  const usuario = await usuarioDosAutos();
  if (!usuario) return Response.json({ mensagem: 'Conta indisponível.' }, { status: 401 });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const chave = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !chave) return Response.json({ mensagem: 'Serviço indisponível.' }, { status: 503 });
  try {
    const sb = createClient(url, chave, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await sb.rpc('apagar_autos', { p_usuario: usuario.id, p_autos: id.data });
    if (error || !Number.isInteger(data)) throw new Error();
    if (data < 1) return Response.json({ mensagem: 'Autos não encontrados.' }, { status: 404 });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ mensagem: 'Não foi possível confirmar a exclusão.' }, { status: 503 });
  }
}
