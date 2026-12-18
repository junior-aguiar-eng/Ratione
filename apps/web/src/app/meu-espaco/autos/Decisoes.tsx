import { useState } from 'react';
import { NativeSelect } from '@/components/ui/native-select';
import { dataCurta } from '@/lib/datas';
import type { Leitura } from '@/lib/autos/apresentacao';
import { Painel } from './Painel';
import type { ReactNode } from 'react';

type Decisao = Leitura['decisoes'][number];
export type Acoes = (id: string) => ReactNode;

export function Dispositivo({ leitura: l, d, acoes }: { leitura: Leitura; d: Decisao; acoes: Acoes }) {
  return <article className="autos-decisao min-w-0">
    <p className="text-xs font-semibold text-brand-text">{l.feito(d.feitoId).externo} · {dataCurta(d.data)}</p>
    <h3 className="mt-1.5 font-serif text-xl font-semibold">{l.feito(d.feitoId).titulo}</h3>
    <p className="mt-1 text-sm text-ink-mute">{l.autor(d.autorId)}</p>
    <p className="my-4 font-medium">{d.texto}</p>
    <dl className="space-y-3 text-sm text-ink-soft">
      <div><dt>Fundamento</dt><dd>{d.fundamento}</dd></div>
      <div><dt>Efeito</dt><dd>{d.efeito}</dd></div>
      <div><dt>Alcance por pedido</dt>{d.pedidos.map(p =>
        <dd key={p.pedidoId} className="mt-1">{p.pedidoId.toUpperCase()} · {p.alcance}</dd>)}</div>
    </dl>
    {acoes(d.id)}
  </article>;
}

export function Comparacao({ leitura: l, acoes, fechar, inicial }: {
  leitura: Leitura; acoes: Acoes; fechar: () => void; inicial: string;
}) {
  const [ids, definir] = useState([inicial, l.recursos.find(d => d.id !== inicial)!.id]);
  const par = ids.map(id => l.decisoes.find(d => d.id === id)!);
  const comuns = par[0].pedidos.filter(a => par[1].pedidos.some(b => a.pedidoId === b.pedidoId));
  return <Painel titulo="Comparar decisões" fechar={fechar} amplo>
    <div className="grid gap-6 md:grid-cols-2 xl:gap-8">
      {par.map((d, i) => <div key={i} className="min-w-0 flex flex-col [&>article]:flex-1">
        <NativeSelect aria-label={'Decisão ' + (i + 1)} value={d.id} className="mb-4"
          onChange={e => definir(ids.map((v, j) => j === i ? e.target.value : v))}>
          {l.decisoes.map(op => <option key={op.id} value={op.id} disabled={ids[1 - i] === op.id}>
            {l.feito(op.feitoId).externo} · {dataCurta(op.data)}
          </option>)}
        </NativeSelect>
        <Dispositivo leitura={l} d={d} acoes={acoes} />
      </div>)}
    </div>
    <div className="mt-6 rounded-lg bg-brand-tint p-4 text-sm">
      <p className="font-semibold">Pedidos em comum</p>
      {comuns.length === 0 && <p>Nenhum pedido compartilhado nos registros selecionados.</p>}
      {comuns.map(p => <p key={p.pedidoId} className="mt-1">{p.pedidoId.toUpperCase()} · {l.registro(p.pedidoId).texto}</p>)}
      <p className="mt-2 text-ink-soft">Confira o alcance de cada dispositivo. A comparação não define qual decisão prevalece.</p>
    </div>
  </Painel>;
}
