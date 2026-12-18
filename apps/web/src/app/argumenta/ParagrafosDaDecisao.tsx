import { restaurar, type DecisaoPreparada } from '@ratione/argumenta';

/** Leitura local compartilhada entre a análise do Argumenta e uma seleção de trechos dos Autos. */
export default function ParagrafosDaDecisao({ decisao, ativos = [], ancoras }: {
  decisao: DecisaoPreparada;
  ativos?: readonly number[];
  ancoras?: readonly { pagina: number }[];
}) {
  return decisao.paragrafos.map((p, i) => (
    <p key={i} data-paragrafo={i + 1}
      className={`leitura-corrida rounded-sm px-3 py-2 font-serif text-base leading-relaxed text-ink ${ativos.includes(i + 1) ? 'bg-brand-tint border-l-[3px] border-brand' : ''}`}>
      {ancoras && <span className="mb-1 block font-sans text-xs font-semibold text-brand-text">
        Página {ancoras[i].pagina} · Trecho {i + 1}
      </span>}
      {restaurar(p, decisao.substituicoes)}
    </p>
  ));
}
