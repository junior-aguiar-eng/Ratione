import type { CasoAutosV1 } from '@ratione/autos';
import { GitCompareArrows } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { dataCurta } from '@/lib/datas';
import type { Leitura, Registro } from '@/lib/autos/apresentacao';
import { Dispositivo, type Acoes } from './Decisoes';

export const secoes = ['Panorama', 'Mapa dos feitos', 'Participantes', 'Pedidos', 'Decisões',
  'Cronologia', 'Teses e provas', 'Patrimônio', 'Lacunas'] as const;
export type Secao = typeof secoes[number];

export function Lista({ itens, l, acoes }: { itens: Registro[]; l: Leitura; acoes: Acoes }) {
  if (!itens.length) return <p className="py-5 text-ink-soft">Nenhum registro encontrado.</p>;
  return <ol className="divide-y">
    {itens.map(r => <li key={r.id} className="py-4">
      <p className="text-xs font-semibold text-brand-text">{[r.categoria, r.feitoId && l.feito(r.feitoId).externo,
        r.data && dataCurta(r.data)].filter(Boolean).join(' · ')}</p>
      <p className="mt-1 font-medium">{r.texto}</p>
      {acoes(r.id)}
    </li>)}
  </ol>;
}

const moeda = (centavos: number) => (centavos / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export function Secoes({ secao, c, l, acoes, comparar, detalhado = true, volume = '', revistos = [], revisar }: {
  secao: Secao; c: CasoAutosV1; l: Leitura; acoes: Acoes;
  comparar?: (id: string) => void; detalhado?: boolean; volume?: string;
  revistos?: string[]; revisar?: (id: string) => void;
}) {
  const lista = (ids: string[]) => <Lista itens={ids.map(l.registro)} l={l} acoes={acoes} />;
  switch (secao) {
    case 'Panorama':
      return <>
        <p className="leitura-corrida text-base leading-relaxed text-ink-soft">
          A consorciada pede a entrega de uma carta de crédito de <strong>R$ 50 mil</strong> e a reparação de
          <strong> R$ 3 mil</strong>. Dois recursos tratam de formas diferentes de cumprir a obrigação.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <h3 className="autos-sub">Dois recursos, dois resultados</h3>
          {comparar && <Button onClick={() => comparar(l.recursos[0].id)} size="sm">
            <GitCompareArrows size={17} /> Comparar decisões
          </Button>}
        </div>
        <div className="autos-par mt-4">
          {l.recursos.map(d => detalhado
            ? <Dispositivo key={d.id} leitura={l} d={d} acoes={acoes}/>
            : <article key={d.id} className="autos-decisao">
                <p className="text-xs font-semibold text-brand-text">{l.feito(d.feitoId).externo} · {dataCurta(d.data)}</p>
                <h4 className="mt-2 font-semibold">{l.feito(d.feitoId).titulo}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{d.texto}</p>
                {acoes(d.id)}
              </article>)}
        </div>
        <article className="mt-5 border-l-3 border-warn bg-warn-tint px-5 py-4 text-sm">
          <p className="font-semibold text-warn-text">Vista aberta · {l.feito(l.vista.ordem.feitoId).externo} · {dataCurta(l.vista.ordem.data)}</p>
          <p className="mt-1">{l.vista.ordem.pendencia}. {l.vista.lacuna.impacto}</p>
          {acoes(l.vista.ordem.id)}
        </article>
        {detalhado && <>
          <h3 className="autos-sub mt-7">Evolução do conflito</h3>
          {lista(l.evolucao.map(m => m.id))}
        </>}
      </>;
    case 'Mapa dos feitos':
      return <>
        <p className="mb-4 text-sm text-ink-soft">Último estado registrado em cada volume. As linhas indicam a origem do feito.</p>
        {l.mapa.map(({ feito, nivel, ultimo, pai }) =>
          <article key={feito.id} style={{ marginInlineStart: nivel + 'em' }} className="autos-ramo">
            <p className="text-xs font-semibold text-brand-text">{feito.externo}{pai && ' · de ' + l.feito(pai).externo}</p>
            <p className="font-medium">{feito.titulo}</p>
            <p className="text-sm text-ink-soft">{ultimo.estado} · {dataCurta(ultimo.data)}</p>
            {acoes(ultimo.id)}
          </article>)}
        {c.relacoes.filter(r => r.tipo === 'remissao').map(r => <p key={r.id} className="mt-4 text-sm">
          {l.feito(r.de).externo} faz referência a {l.feito(r.para).externo}.</p>)}
      </>;
    case 'Participantes':
      return <div className="autos-par">{c.participantes.map(p => <article className="autos-decisao" key={p.id}>
        <h3 className="font-semibold">{p.papel}</h3>
        <p className="mt-2 text-sm text-ink-soft">{[
          ...c.pedidos.filter(x => x.autorId === p.id).map(x => x.id.toUpperCase()),
          ...l.decisoes.filter(x => x.autorId === p.id).map(x => 'Decisão de ' + dataCurta(x.data)),
          ...c.fatos.filter(x => x.autorId === p.id).map(x => l.registro(x.id).texto)
        ].join(' · ')}</p>
        {acoes(p.id)}
      </article>)}</div>;
    case 'Pedidos':
      return <div className="divide-y">{c.pedidos.map(p => {
        const decisoes = l.decisoes.filter(d => d.pedidos.some(v => v.pedidoId === p.id));
        return <article key={p.id} className="py-5">
          <p className="text-sm text-brand-text">{p.id.toUpperCase()} · {l.autor(p.autorId)} · {dataCurta(p.data)}</p>
          <h3 className="mt-1 font-semibold">{l.registro(p.id).texto}</h3>
          {acoes(p.id)}
          {decisoes.length === 0 && <p className="mt-2 text-sm text-ink-soft">Sem pronunciamento vinculado.</p>}
          {decisoes.map(d => <div key={d.id} className="mt-3 border-l-2 pl-4 text-sm">
            <p>{l.feito(d.feitoId).externo} · {dataCurta(d.data)} · {d.pedidos.find(v => v.pedidoId === p.id)!.alcance}</p>
            <p className="mt-1 text-ink-soft">{d.texto}</p>
            {acoes(d.id)}
          </div>)}
          {revisar && <label className="mt-3 inline-flex items-center gap-2 text-sm">
            <input className="size-4 accent-brand" type="checkbox" checked={revistos.includes(p.id)}
              onChange={() => revisar(p.id)}/> Conferido nesta sessão
          </label>}
        </article>;
      })}</div>;
    case 'Decisões':
      return <div className="autos-par">{l.decisoes.map(d => <div key={d.id}>
        <Dispositivo leitura={l} d={d} acoes={acoes}/>
        {comparar && <Button size="sm" variant="ghost" className="mt-1" onClick={() => comparar(d.id)}>
          <GitCompareArrows size={16}/> Comparar com outra
        </Button>}
      </div>)}</div>;
    case 'Cronologia':
      return <ol className="autos-tempo">{l.marcos.filter(m => !volume || m.feitoId === volume).map(m =>
        <li key={m.id}>
          <p className="text-xs font-semibold text-brand-text">{dataCurta(m.data)} · {l.feito(m.feitoId).externo}</p>
          <h3 className="mt-1 font-medium">{m.texto}</h3>
          <p className="mt-1 text-sm text-ink-soft">{'excertos' in m.apoio && l.excerto(m.apoio.excertos[0]).trecho}</p>
          {m.estado && <p className="text-sm text-ink-mute">Estado registrado · {m.estado}</p>}
          {acoes(m.id)}
        </li>)}</ol>;
    case 'Teses e provas':
      return <>
        <h3 className="autos-sub">Escolha do veículo</h3>
        <p className="mt-1 text-sm text-ink-soft">A administradora contesta a escolha. A consorciada apresenta um orçamento.</p>
        {lista(['f5', 'f6', 'f7'])}
        <h3 className="autos-sub mt-5">Alcance da extinção</h3>
        {lista(['m30', 'm29', 'dec27', 'dec31'])}
        <h3 className="autos-sub mt-5">Presença em audiência e parecer</h3>
        {lista(['f8', 'f9'])}
        <h3 className="autos-sub mt-5">Questões em aberto</h3>
        {lista(c.questoes.map(q => q.id))}
      </>;
    case 'Patrimônio': {
      const { linhas, total, lacuna } = l.patrimonio;
      return <>
        <div className="autos-valores">
          {linhas.concat({ rubrica: 'Total', ...total }).map(r => <article key={r.rubrica}>
            <h3 className="font-semibold capitalize">{r.rubrica}</h3>
            <dl>{([['Título', r.titulo], ['Guia', r.guia], ['Diferença', r.diferenca]] as const).map(([nome, valor]) =>
              <div key={nome}><dt>{nome}</dt><dd>{valor > 0 && nome === 'Diferença' && '+'}{moeda(valor)}</dd></div>)}</dl>
          </article>)}
        </div>
        <p className="mt-5 font-medium">{lacuna.falta} pendente</p>
        <p className="text-sm text-ink-soft">{lacuna.impacto} Solicite o demonstrativo por rubrica.</p>
        {lista(c.fatos.filter(f => f.valor).map(f => f.id))}
        <h3 className="autos-sub mt-4">Levantamento</h3>
        <p className="mt-1 text-ink-soft">{l.levantamento.lacuna.impacto}</p>
        {lista([l.levantamento.ordem.id, 'f11'])}
      </>;
    }
    case 'Lacunas':
      return <div className="divide-y">{c.lacunas.map(lacuna => <article className="py-4" key={lacuna.id}>
        <p className="text-xs text-brand-text">{l.feito(lacuna.feitoId).externo}</p>
        <h3 className="font-semibold">{lacuna.falta}</h3>
        <p className="mt-1 text-sm text-ink-soft">{lacuna.impacto}</p>
        {acoes(lacuna.id)}
      </article>)}</div>;
  }
}
