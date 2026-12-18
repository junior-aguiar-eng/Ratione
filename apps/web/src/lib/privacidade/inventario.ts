import type { SupabaseClient } from '@supabase/supabase-js';
import { resumirGuardas } from './guarda';

/** A RLS escolhe a conta. Não solicitar nome, caminho, CPF, rótulo, coluna cifrada ou texto. */
export async function inventario(sb: SupabaseClient, titular: string) {
  const [arquivos, analises, autos] = await Promise.all([
    sb.from('documentos').select('id,tipo,criado_em,expira_em').eq('usuario_id', titular),
    sb.from('analises_salvas').select('id,criado_em,expira_em').eq('usuario_id', titular),
    sb.from('autos_versoes').select('autos_id,versao,criado_em,expira_em')
  ]);
  if (arquivos.error || analises.error || autos.error) throw new Error('Inventário indisponível.');
  const { data, error } = await sb.auth.getUser();
  if (error || data.user?.id !== titular || data.user.is_anonymous) throw new Error('Sessão alterada.');
  return resumirGuardas(arquivos.data, analises.data, autos.data);
}
