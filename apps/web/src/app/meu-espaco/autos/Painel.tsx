import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import type { Leitura, Registro } from '@/lib/autos/apresentacao';
import { Button } from '@/components/ui/button';
import { dataCurta } from '@/lib/datas';

export function Painel({ titulo, fechar, amplo, children }: {
  titulo: string; fechar: () => void; amplo?: boolean; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  // Fechar antes da remoção do nó devolve o foco ao botão que abriu o painel.
  useLayoutEffect(() => {
    const janela = ref.current!;
    janela.showModal();
    return () => janela.close();
  }, []);

  return (
    <dialog ref={ref} aria-label={titulo} onCancel={e => { e.preventDefault(); fechar(); }}
      className={'autos-painel ' + (amplo ? 'autos-amplo' : '')}
      onClick={e => { if (e.target === ref.current) fechar(); }}>
      <div className="min-h-full">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b bg-surface px-5 py-4">
          <h2 className="font-serif text-2xl font-semibold">{titulo}</h2>
          <Button variant="ghost" size="icon" aria-label="Fechar e voltar" onClick={fechar}><X size={20} /></Button>
        </div>
        <div className="p-5 sm:p-7">{children}</div>
      </div>
    </dialog>
  );
}

export function Fonte({ leitura: l, item, fechar }: { leitura: Leitura; item: Registro; fechar: () => void }) {
  const { apoio } = item;
  return (
    <Painel titulo={'excertos' in apoio ? 'Fontes do registro' : 'Lacuna documental'} fechar={fechar}>
      <p className="eyebrow">{item.categoria} {item.feitoId && ' · ' + l.feito(item.feitoId).externo}</p>
      <h3 className="mt-2 font-serif text-xl font-semibold">{item.texto}</h3>
      {item.anterior && item.revisao && <details className="mt-3 text-sm text-ink-soft">
        <summary className="cursor-pointer">Revisado em {dataCurta(item.revisao.em)} · Ver original</summary>
        <p className="my-2">{item.anterior.texto}</p>
        {'excertos' in item.anterior.apoio ? item.anterior.apoio.excertos.map(id =>
          <p key={id}>{id} · {l.excerto(id).trecho}</p>) : l.lacuna(item.anterior.apoio.lacunaId).falta}
      </details>}
      {'excertos' in apoio ? apoio.excertos.map(id => {
        const e = l.excerto(id);
        return <div key={id} className="mt-6 border-t pt-5">
          <p className="text-sm font-medium">{l.marcos.find(m =>
            'excertos' in m.apoio && m.apoio.excertos.includes(id))?.texto}</p>
          <p className="mt-1 text-xs text-ink-mute">{l.origens(id).join(' e ')} · {e.documentoId} · versão {e.versao} · página {e.pagina}</p>
          <blockquote className="mt-3 border-l-2 border-brand pl-4 font-serif text-lg leading-relaxed">{e.trecho}</blockquote>
        </div>;
      }) : <div className="mt-5">
        <p className="font-medium">{l.lacuna(apoio.lacunaId).falta}</p>
        <p className="mt-2 text-ink-soft">{l.lacuna(apoio.lacunaId).impacto}</p>
      </div>}
      <p className="mt-8 text-xs text-ink-mute">Caso fictício{item.data && ' · ' + dataCurta(item.data)}</p>
    </Painel>
  );
}
