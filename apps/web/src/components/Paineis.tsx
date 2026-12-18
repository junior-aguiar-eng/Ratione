'use client';

import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactElement } from 'react';
import { ChevronLeft, ChevronRight, GripVertical } from 'lucide-react';
import { Button } from './ui/button';
import { ajustar, porTecla, type Lado } from './larguraPainel';

const limites = {
  menu:       { minimo: 208, maximo: 352, inicial: .17, fracao: .29 },
  calculo:    { minimo: 352, maximo: 680, inicial: .36, fracao: .43 },
  decisao:    { minimo: 336, maximo: 1440, inicial: .42, fracao: .59 },
  historico:  { minimo: 304, maximo: 860, inicial: .33, fracao: .45 },
  resultados: { minimo: 256, maximo: 640, inicial: .24, fracao: .34 },
  contexto:   { minimo: 264, maximo: 624, inicial: .32, fracao: .40 },
  fontes:     { minimo: 384, maximo: 1280, inicial: .42, fracao: .88 }
};

export function useLarguraPainel(tipo: keyof typeof limites) {
  const area = useRef<HTMLDivElement>(null);
  const [espaco, medir] = useState(0);
  const [preferida, definir] = useState<number>();
  useLayoutEffect(() => {
    const alvo = tipo === 'fontes' ? document.documentElement : area.current!;
    medir(alvo.clientWidth);
    const observador = new ResizeObserver(([entrada]) => medir(entrada.contentRect.width));
    observador.observe(alvo);
    return () => observador.disconnect();
  }, [tipo]);
  const medidas = ajustar(espaco, limites[tipo], preferida);
  return { area, medidas, definir, largura: espaco ? medidas.largura : undefined };
}

type Ajuste = ReturnType<typeof useLarguraPainel>;

export function Divisoria({ nome, lado, ajuste }: { nome: string; lado: Lado; ajuste: Ajuste }) {
  const origem = useRef(0);
  const { medidas, definir } = ajuste;
  const sentido = lado === 'inicio' ? 1 : -1;
  return <div role="separator" tabIndex={0} aria-label={`Largura de ${nome}`} aria-orientation="vertical"
    aria-valuemin={medidas.min} aria-valuemax={medidas.max} aria-valuenow={medidas.largura}
    aria-valuetext={`${medidas.largura} pixels`} title="Arraste ou use as setas. Enter ou duplo clique restaura a largura."
    className="flex h-16 w-7 touch-none cursor-col-resize select-none items-center justify-center rounded-md text-ink-mute hover:bg-brand-tint hover:text-brand-text focus-visible:text-brand-text"
    onPointerDown={e => {
      if (e.button !== 0 || !e.isPrimary) return;
      origem.current = medidas.largura - sentido * e.clientX;
      e.currentTarget.setPointerCapture(e.pointerId);
    }}
    onPointerMove={e => {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) definir(origem.current + sentido * e.clientX);
    }}
    onDoubleClick={() => definir(undefined)}
    onKeyDown={e => {
      const valor = porTecla(e.key, medidas, lado);
      if (valor === null && e.key !== 'Enter') return;
      e.preventDefault();
      definir(valor ?? undefined);
    }}>
    <GripVertical size={17} aria-hidden />
  </div>;
}

interface Props {
  tipo: Exclude<keyof typeof limites, 'fontes'>;
  nome: string;
  lado?: Lado;
  children: [ReactElement, ReactElement];
  aberto?: boolean;
  aoAlternar?: (aberto: boolean) => void;
}

/** A ordem dos filhos também é a ordem de leitura quando as colunas são empilhadas. */
export default function Paineis({ tipo, nome, lado = 'inicio', children, aberto, aoAlternar }: Props) {
  const ajuste = useLarguraPainel(tipo);
  const [visivel, mostrar] = useState(true);
  const expandido = aberto ?? visivel;
  const Seta = (lado === 'inicio') === expandido ? ChevronLeft : ChevronRight;
  const rotulo = `${expandido ? 'Recolher' : 'Mostrar'} ${nome}`;
  const estilo = { '--lateral': ajuste.largura ? ajuste.largura + 'px' : limites[tipo].inicial * 100 + '%' } as CSSProperties;

  return <div className="area-paineis" ref={ajuste.area}>
    <div className="paineis" data-lado={lado} data-expandido={expandido} style={estilo}>
      {children[0]}
      <div className="controle-paineis no-print">
        <Button type="button" variant="ghost" size="icon" className="h-8 w-7 p-0" title={rotulo}
          aria-label={rotulo} aria-expanded={expandido} onClick={() => (aoAlternar ?? mostrar)(!expandido)}>
          <Seta size={18} aria-hidden />
        </Button>
        {expandido && <Divisoria nome={nome} lado={lado} ajuste={ajuste} />}
      </div>
      {children[1]}
    </div>
  </div>;
}
