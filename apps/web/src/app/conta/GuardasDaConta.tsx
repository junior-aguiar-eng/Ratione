'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { obterSupabase } from '../../lib/supabase/client';
import { inventario } from '../../lib/privacidade/inventario';
import type { Guarda } from '../../lib/privacidade/guarda';

const rotulo = { documentos: 'Arquivo', 'analises-salvas': 'Análise salva', autos: 'Autos' };
const formato = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' });

export default function GuardasDaConta({ titular }: { titular: string }) {
  const [itens, definir] = useState<Guarda[] | null>(null);
  const [alvo, confirmar] = useState<Guarda | null>(null);
  const [ocupado, aguardar] = useState(false);
  const [mensagem, avisar] = useState('');

  async function atualizar(remover?: Guarda) {
    const sb = obterSupabase();
    if (!sb || ocupado) return;
    aguardar(true);
    avisar('');
    confirmar(null);
    let excluido = false;
    try {
      if (remover) {
        const { data, error } = await sb.auth.getUser();
        if (error || data.user?.id !== titular) throw new Error();
        const r = await fetch('/api/' + remover.tipo + '/' + encodeURIComponent(remover.id), {
          method: 'DELETE', cache: 'no-store'
        });
        if (!r.ok || (await r.json()).ok !== true) throw new Error();
        excluido = true;
      }
      definir(await inventario(sb, titular));
      if (excluido) avisar('Exclusão confirmada. A lista foi atualizada.');
    } catch {
      definir(null);
      avisar(excluido ? 'Exclusão confirmada. Consulte a lista novamente.' : 'Não foi possível concluir. Atualize a lista e tente novamente.');
    } finally {
      aguardar(false);
    }
  }

  return <div className="border-t pt-4">
    <h3 className="font-semibold">Arquivos, análises e autos</h3>
    <p className="my-2 text-sm leading-relaxed text-ink-soft">
      Consulte os prazos e exclua o que estiver guardado na conta. Para proteger o conteúdo, a lista mostra apenas códigos e datas.
    </p>
    <Button type="button" variant="secondary" size="sm" disabled={ocupado} onClick={() => atualizar()}>
      {ocupado ? 'Aguarde…' : itens ? 'Atualizar lista' : 'Consultar dados guardados'}
    </Button>
    <p role="status" className="mt-2 text-sm text-ink-soft">{mensagem}</p>
    {itens?.length === 0 && <p className="text-sm">Nenhum arquivo, análise ou versão ativa.</p>}
    {itens && itens.length > 0 && <ul className="mt-3 divide-y">
      {itens.map(item => <li className="py-3 text-sm" key={item.tipo + item.id}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-medium">{rotulo[item.tipo]} {item.formato?.toUpperCase()} · {item.id.slice(0, 8)}
              {item.tipo === 'autos' && ' · ' + item.versoes + (item.versoes === 1 ? ' versão' : ' versões')}</p>
            <p className="mt-1 text-ink-soft">Gravação mais recente em {formato.format(new Date(item.criadoEm))}</p>
            <p className="text-ink-soft">{item.expiraEm ? 'Próximo vencimento em ' + formato.format(new Date(item.expiraEm)) : 'Até você excluir'}</p>
          </div>
          <Button variant="secondary" size="sm" type="button" disabled={ocupado}
            aria-label={'Excluir ' + rotulo[item.tipo] + ' ' + item.id.slice(0, 8)}
            onClick={() => confirmar(item)}>Excluir</Button>
        </div>
        {alvo === item && <div className="mt-3 rounded-lg bg-warn-tint p-4" role="group" aria-label="Confirmar exclusão">
          <p role="alert">{item.tipo === 'autos' ? 'Todas as versões destes autos serão excluídas. Os arquivos originais serão mantidos.'
            : 'A exclusão também remove as versões dos Autos que dependem deste registro.'} Esta ação não pode ser desfeita.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button type="button" variant="secondary" onClick={() => confirmar(null)}>Cancelar</Button>
            <Button type="button" onClick={() => atualizar(item)}>Confirmar exclusão</Button>
          </div>
        </div>}
      </li>)}
    </ul>}
  </div>;
}
