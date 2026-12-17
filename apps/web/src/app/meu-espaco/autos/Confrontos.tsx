import { useState } from 'react';
import { BookOpenCheck, Files } from 'lucide-react';
import type { Apreciacao } from '@ratione/autos';
import { Button } from '@/components/ui/button';
import { campoClasses } from '@/components/ui/input';
import { NativeSelect } from '@/components/ui/native-select';
import type { Leitura } from '@/lib/autos/apresentacao';
import type { ConfrontoLido, TeseLida } from '@/lib/autos/autoridades';
import {
  avaliarTese, novoRascunho, podeRegistrar, registrarApreciacao, type Rascunho, type Rascunhos
} from '@/lib/autos/revisaoTeses';
import { dataCurta } from '@/lib/datas';
import { Painel } from './Painel';

const assuntos: Record<string, string> = {
  q1: 'Escolha do veículo', q2: 'Alcance da extinção', q4: 'Divisão dos depósitos'
};
const estados = {
  encontrada: 'Encontrada', nao_localizada: 'Não localizada',
  fora_do_corpus: 'Fora do acervo', indisponivel: 'Consulta indisponível'
};
const rotulos = {
  conferida: 'Conferida', incompleta: 'Incompleta', sem_revisao: 'Sem revisão', superada: 'Superada',
  cancelada: 'Cancelada', pendente: 'Pendente', confere: 'Confere', diverge: 'Diverge',
  sim: 'Sim', nao: 'Não', fora_do_intervalo: 'Fora do intervalo'
};
const criterios = { pertinencia: 'Pertinência', temporal: 'Aplicabilidade temporal' };
const campos = ['pertinencia', 'temporal'] as const;

interface Dados {
  pares: ConfrontoLido[];
  l: Leitura;
  rascunhos: Rascunhos;
}
interface Avaliacao {
  t: TeseLida;
  data: string;
  r?: Rascunho;
}

function Verificacoes({ t, data, r }: Avaliacao) {
  const v = avaliarTese(t, data, r);
  const itens = [
    ['Origem', v.origem], ['Correspondência do trecho', v.correspondencia],
    [criterios.pertinencia, v.pertinencia], [criterios.temporal, v.temporal]
  ] as const;
  return <div className="mt-3 border-t pt-3">
    <div className="flex flex-wrap justify-between gap-1 text-sm font-semibold">
      <span>{t.autoridade.citacao} · fictício</span>
      <span className="text-ink-soft">{estados[t.consulta.estado]}</span>
    </div>
    <dl className="mt-2 space-y-1 text-sm">
      {itens.map(([nome, valor]) => <div key={nome} className="flex flex-wrap justify-between gap-x-2">
        <dt className="text-ink-soft">{nome}</dt>
        <dd className={['sim', 'confere', 'conferida'].includes(valor) ? 'text-brand-text' :
          valor === 'pendente' ? 'text-ink-mute' : 'text-warn-text'}>{rotulos[valor]}</dd>
      </div>)}
    </dl>
    {r && <p role="status" className="mt-2 text-sm font-medium text-brand-text">
      {v.suporteSimulado ? 'Suporte na simulação' : v.registrada ? 'Apreciação registrada · sem suporte' : 'Rascunho nesta sessão'}
    </p>}
  </div>;
}

function Argumento({ t, l }: { t: TeseLida; l: Leitura }) {
  return <>
    <p className="eyebrow">{l.autor(t.parteId)}</p>
    <h4 className="mt-2 font-serif text-xl font-semibold leading-snug">{t.tese}</h4>
    <dl className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
      <div><dt className="font-semibold text-ink">Argumento contrário</dt><dd>{t.argumentoContrario}</dd></div>
      <div><dt className="font-semibold text-ink">Distinção</dt><dd>{t.distincao}</dd></div>
    </dl>
  </>;
}

function Provas({ t, l }: { t: TeseLida; l: Leitura }) {
  return <ol className="divide-y">
    {t.provas.map(p => {
      const e = l.excerto(p.excertoId);
      const marco = l.marcos.find(m => 'excertos' in m.apoio && m.apoio.excertos.includes(e.id));
      return <li key={e.id} className="py-4">
        <p className="text-sm font-semibold text-brand-text">{marco && l.feito(marco.feitoId).externo} · {marco?.texto}</p>
        <p className="mt-1 text-xs text-ink-mute">{e.id} · {e.documentoId} · versão {e.versao} · página {e.pagina}</p>
        <blockquote className="my-2 font-serif text-lg">{e.trecho}</blockquote>
        <p className="text-sm text-ink-soft"><strong>Fragilidade</strong> · {p.fragilidade}</p>
      </li>;
    })}
  </ol>;
}

function Passagem({ t, data }: Avaliacao) {
  const f = t.consulta.fonte;
  return <div className="space-y-3 text-sm">
    <p><strong>Trecho proposto pela IA simulada</strong><br/>{t.autoridade.trecho}</p>
    {f ? <div className="border-l-2 border-brand pl-3">
      <p className="font-medium">Acervo fictício · {f.id} · versão {f.versao}</p>
      <blockquote className="mt-1 font-serif text-lg">{f.texto}</blockquote>
      <p className="text-ink-soft">Desde {dataCurta(f.inicio)}{f.fim && ' até ' + dataCurta(f.fim)}</p>
    </div> : <p className="rounded-md bg-warn-tint p-3 text-warn-text">
      Sem passagem verificável neste acervo. Isso não prova que a autoridade inexista.
    </p>}
    <p>Data da questão · {dataCurta(data)}</p>
    {t.autoridade.fragilidade && <p><strong>Fragilidade</strong> · {t.autoridade.fragilidade}</p>}
  </div>;
}

function Conferir({ t, data, r = novoRascunho(), alterar }: Avaliacao & { alterar: (r: Rascunho) => void }) {
  function editar(campo: keyof typeof criterios, valor: Partial<Apreciacao>) {
    alterar({ ...r, registro: undefined, [campo]: { ...r[campo], ...valor } });
  }
  const registrada = avaliarTese(t, data, r).registrada;
  return <>
    <Passagem t={t} data={data}/>
    <Verificacoes t={t} data={data} r={r.registro || r.pertinencia.fundamento || r.temporal.fundamento ? r : undefined}/>
    <form className="mt-5 space-y-4" onSubmit={e => {
      e.preventDefault();
      if (podeRegistrar(t, r)) alterar(registrarApreciacao(t, data, r));
    }}>
      {campos.map(campo => <fieldset key={campo} className="min-w-0 space-y-2">
        <legend className="mb-1 font-semibold">{criterios[campo]}</legend>
        <NativeSelect aria-label={criterios[campo]} value={r[campo].decisao}
          onChange={e => editar(campo, { decisao: e.target.value as Apreciacao['decisao'] })}>
          <option value="pendente">Pendente</option><option value="sim">Sim</option><option value="nao">Não</option>
        </NativeSelect>
        <label className="block text-sm text-ink-soft">Fundamento da {criterios[campo].toLowerCase()}
          <textarea className={campoClasses + ' mt-1'} rows={2} value={r[campo].fundamento}
            onChange={e => editar(campo, { fundamento: e.target.value })}/>
        </label>
      </fieldset>)}
      <p className="text-sm text-ink-soft">O registro exige uma fonte e duas respostas fundamentadas. Os rascunhos entram na impressão e são descartados ao sair.</p>
      <Button type="submit" disabled={registrada || !podeRegistrar(t, r)}>Registrar apreciação</Button>
    </form>
  </>;
}

const aviso = 'Respostas de IA simuladas. As autoridades são fictícias e não representam legislação ou jurisprudência real.';

export function Confrontos({ pares, l, rascunhos, editar }: Dados & { editar: (id: string, r: Rascunho) => void }) {
  const [indice, selecionar] = useState(0);
  const [painel, abrir] = useState<{ tese: TeseLida; tipo: 'provas' | 'autoridade' } | null>(null);
  const par = pares[indice];
  const questao = l.registro(par.questaoId);
  const data = questao.data!;
  return <>
    <p className="text-sm leading-relaxed text-ink-soft">{aviso}</p>
    <div className="my-5 flex flex-wrap gap-1.5" role="group" aria-label="Confrontos">
      {pares.map((p, i) => <Button key={p.questaoId} variant={i === indice ? 'default' : 'secondary'}
        size="sm" aria-pressed={i === indice} onClick={() => selecionar(i)}>
        {assuntos[p.questaoId] ?? p.questaoId}
      </Button>)}
    </div>
    <h3 aria-live="polite" className="autos-sub mb-4">{questao.texto}</h3>
    <div className="autos-par">
      {par.teses.map(t => <article key={t.id} className="autos-decisao flex flex-col">
        <div className="grow"><Argumento t={t} l={l}/></div>
        <button className="autos-link mt-2 self-start text-sm" onClick={() => abrir({ tese: t, tipo: 'provas' })}>
          <Files size={16} aria-hidden/> Provas e fragilidades ({t.provas.length})<span className="sr-only"> da {l.autor(t.parteId)}</span>
        </button>
        <Verificacoes t={t} data={data} r={rascunhos[t.id]}/>
        <Button variant="secondary" className="mt-4" onClick={() => abrir({ tese: t, tipo: 'autoridade' })}>
          <BookOpenCheck size={17} aria-hidden/> Conferir autoridade<span className="sr-only"> da {l.autor(t.parteId)}</span>
        </Button>
      </article>)}
    </div>
    {painel && <Painel titulo={painel.tipo === 'provas' ? 'Provas e fragilidades' : 'Autoridade simulada'} fechar={() => abrir(null)}>
      <p className="eyebrow">{l.autor(painel.tese.parteId)}</p>
      <p className="mb-5 mt-2 font-medium">{painel.tese.tese}</p>
      {painel.tipo === 'provas' ? <Provas t={painel.tese} l={l}/> :
        <Conferir t={painel.tese} data={data} r={rascunhos[painel.tese.id]} alterar={r => editar(painel.tese.id, r)}/>}
    </Painel>}
  </>;
}

export function ConfrontosImpressos({ pares, l, rascunhos }: Dados) {
  return <>{pares.map(par => {
    const q = l.registro(par.questaoId);
    return <section className="autos-confronto" key={q.id}>
      <h2>{q.texto}</h2>
      <p>{aviso}</p>
      <div className="autos-par mt-4">{par.teses.map(t => {
        const r = rascunhos[t.id];
        return <div key={t.id}>
          <Argumento t={t} l={l}/>
          <Verificacoes t={t} data={q.data!} r={r}/>
          <Passagem t={t} data={q.data!}/>
          {r && campos.map(k => <p className="whitespace-pre-wrap" key={k}>
            <strong>{criterios[k]} · {rotulos[r[k].decisao]}</strong> {r[k].fundamento}
          </p>)}
        </div>;
      })}</div>
      {par.teses.map(t => <div className="autos-provas" key={t.id}>
        <h3>Provas e fragilidades · {l.autor(t.parteId)}</h3>
        <Provas t={t} l={l}/>
      </div>)}
    </section>;
  })}</>;
}
