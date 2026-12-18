import { useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import ParagrafosDaDecisao from '../../argumenta/ParagrafosDaDecisao';
import { X } from 'lucide-react';
import type { Leitura, Registro } from '@/lib/autos/apresentacao';
import { Button } from '@/components/ui/button';
import { Divisoria, useLarguraPainel } from '@/components/Paineis';
import { dataCurta } from '@/lib/datas';

export function Painel({ titulo, fechar, amplo, children }: {
  titulo: string; fechar: () => void; amplo?: boolean; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const ajuste = useLarguraPainel('fontes');
  // Fechar antes da remoção do nó devolve o foco ao botão que abriu o painel.
  useLayoutEffect(() => {
    const janela = ref.current!;
    janela.showModal();
    return () => janela.close();
  }, []);

  return (
    <dialog ref={ref} aria-label={titulo} onCancel={e => { e.preventDefault(); e.stopPropagation(); fechar(); }}
      className={'autos-painel ' + (amplo ? 'autos-amplo' : '')}
      style={!amplo && ajuste.largura ? { '--largura-fonte': ajuste.largura + 'px' } as CSSProperties : undefined}
      onClick={e => { if (e.target === ref.current) fechar(); }}>
      <div className="min-h-full">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b bg-surface px-5 py-4">
          <h2 className="font-serif text-2xl font-semibold">{titulo}</h2>
          <Button variant="ghost" size="icon" aria-label="Fechar e voltar" onClick={fechar}><X size={20} /></Button>
        </div>
        {!amplo && <div className="sticky top-1/3 z-10 hidden h-0 w-7 lg:block">
          <Divisoria nome={titulo} lado="fim" ajuste={ajuste} />
        </div>}
        <div className={amplo ? 'p-4 sm:p-6 xl:p-8' : 'p-4 sm:p-7 lg:pl-9'}>{children}</div>
      </div>
    </dialog>
  );
}

export function Fonte({ leitura: l, item, fechar }: { leitura: Leitura; item: Registro; fechar: () => void }) {
  const { apoio } = item;
  const [selecao, selecionar] = useState<ReturnType<Leitura['paraArgumenta']>>(null);
  const [erro, avisar] = useState(false);
  const codigo = useId();
  return (
    <Painel titulo={'excertos' in apoio ? 'Fontes do registro' : 'Lacuna documental'} fechar={fechar}>
      <p className="eyebrow">{item.categoria} {item.feitoId && ' · ' + l.feito(item.feitoId).externo}</p>
      <h3 className="mt-2 font-serif text-xl font-semibold">{item.texto}</h3>
      {l.decisoes.some(d => d.id === item.id) && 'excertos' in apoio && <>
        <Button variant="secondary" className="mt-4" aria-controls={codigo} aria-expanded={!!selecao}
          onClick={() => {
            try {
              const trecho = l.paraArgumenta(item.id);
              selecionar(trecho);
              avisar(!trecho);
            } catch { avisar(true); }
          }}>Ler trechos com o Argumenta</Button>
        {erro && <p role="status">Confira as fontes separadamente. Não foi possível montar uma decisão única.</p>}
        {selecao && <Painel titulo="Argumenta · Leitura local" fechar={() => selecionar(null)}>
          <div id={codigo} className="space-y-3">
            <p className="text-sm text-ink-soft">Trechos da decisão simulada. Nenhuma análise de IA será iniciada.</p>
            <ParagrafosDaDecisao decisao={selecao} ancoras={selecao.ancoras}/>
            <Button variant="secondary" onClick={() => selecionar(null)}>Voltar à fonte</Button>
          </div>
        </Painel>}
      </>}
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
