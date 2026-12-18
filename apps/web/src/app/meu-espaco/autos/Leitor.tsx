'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Paineis from '@/components/Paineis';
import {
  ArrowLeft, Bookmark, BookOpen, CalendarDays, ChevronRight, CircleHelp, FileText, Files, GitFork,
  GitCompareArrows, Landmark, ListChecks, NotebookPen, Printer, Scale, Search, Users, Wallet
} from 'lucide-react';
import type { CasoAutosV1 } from '@ratione/autos';
import { apresentar, buscar, type Registro } from '@/lib/autos/apresentacao';
import { useSessao } from '@/lib/useSessao';
import type { ConfrontoLido } from '@/lib/autos/autoridades';
import type { Rascunhos } from '@/lib/autos/revisaoTeses';
import { Confrontos } from './Confrontos';
import { Button } from '@/components/ui/button';
import { Input, campoClasses } from '@/components/ui/input';
import { NativeSelect } from '@/components/ui/native-select';
import { Comparacao } from './Decisoes';
import { Fonte } from './Painel';
import { Lista, Secoes, secoes } from './Secoes';
import Ilustracao from './Ilustracao';
import Impressao from './Impressao';
import PreviaGuarda from './PreviaGuarda';
import './autos.css';

const icones = {
  Panorama: BookOpen, 'Mapa dos feitos': GitFork, Participantes: Users, Pedidos: ListChecks,
  Decisões: Landmark, Cronologia: CalendarDays, 'Teses e provas': Scale, Patrimônio: Wallet,
  Lacunas: CircleHelp, Salvos: Bookmark, Notas: NotebookPen, Busca: Search
};
type Aba = keyof typeof icones;

function alternar(ids: string[], id: string) {
  return ids.includes(id) ? ids.filter(i => i !== id) : [...ids, id];
}

interface DadosDoLeitor { caso: CasoAutosV1; confrontos: ConfrontoLido[] }

export default function Leitor({ usuarioId, ...dados }: DadosDoLeitor & { usuarioId: string }) {
  const { usuario, carregando } = useSessao();
  if (carregando) return <p role="status">Verificando sessão…</p>;
  if (!usuario || usuario.is_anonymous || usuario.id !== usuarioId) {
    return <Link href="/meu-espaco" className="text-brand-text underline">Sessão alterada. Voltar a Meu espaço</Link>;
  }
  // A troca de titular desmonta todo o estado local, inclusive diálogos, rascunhos e impressão.
  return <LeituraDaSessao key={usuarioId} {...dados}/>;
}

function LeituraDaSessao({ caso: c, confrontos }: DadosDoLeitor) {
  const l = useMemo(() => apresentar(c), [c]);
  const [aba, mudar] = useState<Aba>('Panorama');
  const [detalhado, detalhar] = useState(false);
  const [volume, filtrar] = useState('');
  const [busca, pesquisar] = useState('');
  const [fonte, abrir] = useState<Registro | null>(null);
  const [par, comparar] = useState('');
  const [salvos, salvar] = useState<string[]>([]);
  const [revistos, revisar] = useState<string[]>([]);
  const [notas, anotar] = useState('');
  const [pedido, redigir] = useState('');
  const campo = useRef<HTMLInputElement>(null);
  const titulo = useRef<HTMLHeadingElement>(null);
  const [rascunhos, escrever] = useState<Rascunhos>({});
  const temEdicao = Boolean(notas || pedido || salvos.length || revistos.length || Object.keys(rascunhos).length);

  useEffect(() => {
    if (!temEdicao) return;
    const avisar = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = true; };
    window.addEventListener('beforeunload', avisar);
    return () => window.removeEventListener('beforeunload', avisar);
  }, [temEdicao]);

  function ir(destino: Aba) {
    mudar(destino);
    requestAnimationFrame(() => {
      const alvo = destino === 'Busca' ? campo.current : titulo.current;
      alvo?.focus({ preventScroll: true });
      if (alvo && alvo.getBoundingClientRect().top < 80) alvo.scrollIntoView({ block: 'start' });
    });
  }

  function acoes(id: string) {
    const r = l.registro(id);
    const salvo = salvos.includes(id);
    const temFonte = 'excertos' in r.apoio;
    return <div className="mt-2 flex flex-wrap items-center gap-x-4 text-sm">
      <button className="autos-link" onClick={() => abrir(r)}>
        <FileText size={15} aria-hidden/>{temFonte ? 'Ver fonte' : 'Ver lacuna'}
        <span className="sr-only"> de {r.texto}</span>
      </button>
      <button className="autos-link text-ink-mute" aria-pressed={salvo} onClick={() => salvar(ids => alternar(ids, id))}>
        <Bookmark size={15} fill={salvo ? 'currentColor' : 'none'} aria-hidden/>{salvo ? 'Salvo' : 'Salvar'}
        <span className="sr-only"> {r.texto}</span>
      </button>
    </div>;
  }

  function acoesResultado(id: string) {
    return <div className="flex flex-wrap items-end gap-x-4">
      {acoes(id)}
      {l.decisoes.some(d => d.id === id) && <button className="autos-link text-sm" onClick={() => comparar(id)}>
        <GitCompareArrows size={16} aria-hidden/> Comparar
        <span className="sr-only"> {l.registro(id).texto}</span>
      </button>}
    </div>;
  }

  const resultados = aba === 'Busca' && busca.trim() ? buscar(l.registros, busca) : [];
  const atalhos = ['Busca', 'Salvos', 'Notas'] as const;
  return <div className="autos">
    <div className="no-print">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm">
          <Link href="/meu-espaco" className="autos-link"><ArrowLeft size={16}/>Meu espaço</Link>
          <ChevronRight size={15} className="text-ink-mute"/><span className="font-medium">Autos</span>
        </div>
        <Button variant="secondary" size="sm" onClick={() => window.print()}>
          <Printer size={16}/> Imprimir<span className="hidden sm:inline">tudo</span>
        </Button>
      </div>
      <div className="my-5 flex items-center gap-5">
        <Ilustracao/>
        <div className="min-w-0">
          <p className="eyebrow flex items-center gap-2"><Files size={15}/> Autos · Caso simulado</p>
          <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">{c.titulo.split(' · ')[0]}</h1>
          <p className="mt-1.5 text-sm text-ink-soft">{c.feitos.length} volumes · {c.pedidos.length} pedidos · {c.marcos.length} marcos</p>
        </div>
      </div>
      <Paineis tipo="menu" nome="seções do caso">
        <div className="autos-menu">
          <nav className="hidden lg:block" aria-label="Seções do caso">
            {secoes.map(s => {
              const Icone = icones[s];
              return <button key={s} aria-current={aba === s ? 'page' : undefined} onClick={() => ir(s)}>
                <Icone size={18} aria-hidden/>{s}
              </button>;
            })}
          </nav>
          <div className="lg:hidden">
            <NativeSelect aria-label="Seção do caso" value={aba} onChange={e => mudar(e.target.value as Aba)}>
              {[...secoes, ...atalhos].map(s => <option key={s}>{s}</option>)}
            </NativeSelect>
          </div>
          <nav className="flex justify-between gap-1 border-line lg:mt-3 lg:block lg:border-t lg:pt-3" aria-label="Nesta sessão">
            {atalhos.map(s => {
              const Icone = icones[s];
              return <button key={s} aria-current={aba === s ? 'page' : undefined} onClick={() => ir(s)}>
                <Icone size={17} aria-hidden/>{s}{s === 'Salvos' && salvos.length > 0 && ' (' + salvos.length + ')'}
              </button>;
            })}
          </nav>
          <p className="mt-2 text-xs leading-relaxed text-ink-soft lg:px-3">
            Use apenas dados fictícios. Busca, salvos, notas e marcações são descartados ao sair ou recarregar.
          </p>
        </div>
        <section aria-labelledby="autos-titulo" className="min-w-0 rounded-xl border bg-surface p-5 shadow-card sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b pb-4">
            <h2 ref={titulo} id="autos-titulo" tabIndex={-1} className="scroll-mt-28 font-serif text-2xl font-semibold outline-none sm:text-3xl">{aba}</h2>
            {aba === 'Panorama' && <div className="flex rounded-lg bg-surface-2 p-1" role="group" aria-label="Nível de detalhe">
              {['Breve', 'Detalhado'].map((s, i) => <button key={s} className="rounded-md px-3 py-1.5 text-sm font-medium text-ink-soft aria-pressed:bg-surface aria-pressed:text-brand-text aria-pressed:shadow-sm"
                aria-pressed={detalhado === !!i} onClick={() => detalhar(!!i)}>{s}</button>)}
            </div>}
            {aba === 'Cronologia' && <div className="min-w-0 max-w-full sm:w-72">
              <NativeSelect aria-label="Filtrar cronologia por volume" value={volume} onChange={e => filtrar(e.target.value)}>
                <option value="">Todos os volumes</option>
                {c.feitos.map(f => <option key={f.id} value={f.id}>{f.externo} · {f.titulo}</option>)}
              </NativeSelect>
            </div>}
          </div>
          {aba === 'Teses e provas' ? <>
            <Confrontos pares={confrontos} l={l} rascunhos={rascunhos}
              editar={(id, r) => escrever(atuais => ({ ...atuais, [id]: r }))}/>
            <details className="mt-6 border-t pt-4">
              <summary className="mb-4 cursor-pointer font-medium text-brand-text">Registros e questões do caso</summary>
              <Secoes secao={aba} c={c} l={l} acoes={acoes}/>
            </details>
          </> : aba === 'Busca' ? <>
            <Input ref={campo} className="scroll-mt-28" type="search" aria-label="Buscar nos autos" placeholder="Busque por trecho, decisão ou volume"
              value={busca} onChange={e => pesquisar(e.target.value)}/>
            {busca.trim() && <>
              <p className="mt-4 text-sm text-ink-mute" role="status">{resultados.length} registros</p>
              <Lista itens={resultados} l={l} acoes={acoesResultado}/>
            </>}
          </> : aba === 'Salvos' ? (salvos.length
            ? <Lista itens={salvos.map(l.registro)} l={l} acoes={acoesResultado}/>
            : <p className="text-ink-soft">Use “Salvar” junto a um registro para consultá-lo aqui durante a leitura.</p>)
          : aba === 'Notas' ? <>
            <label className="font-medium">Notas sobre o caso
              <textarea rows={7} className={campoClasses + ' mt-2 resize-y'} value={notas} onChange={e => anotar(e.target.value)}/>
            </label>
            <p className="mt-3 text-sm text-ink-soft">As notas ficam nesta tela até você sair. A impressão inclui suas anotações.</p>
          </> : <>
            {aba === 'Pedidos' && <div className="mb-3">
              <label className="text-sm font-medium">Rascunho de pedido
                <textarea rows={2} className={campoClasses + ' mt-2 resize-y'} value={pedido} onChange={e => redigir(e.target.value)}/>
              </label>
              <p className="text-xs text-ink-mute">{revistos.length} de {c.pedidos.length} conferidos. O rascunho sai na impressão e não é enviado.</p>
            </div>}
            <Secoes secao={aba} c={c} l={l} acoes={acoes} comparar={comparar} detalhado={detalhado}
              volume={volume} revistos={revistos} revisar={id => revisar(ids => alternar(ids, id))}/>
          </>}
        </section>
      </Paineis>
      {process.env.NODE_ENV === 'development' && <PreviaGuarda/>}
      {par && <Comparacao leitura={l} inicial={par} acoes={acoes} fechar={() => comparar('')}/>}
      {fonte && <Fonte leitura={l} item={fonte} fechar={() => abrir(null)}/>}
    </div>
    <Impressao c={c} l={l} notas={notas} pedido={pedido} revistos={revistos} salvos={salvos}
      confrontos={confrontos} rascunhos={rascunhos}/>
  </div>;
}
