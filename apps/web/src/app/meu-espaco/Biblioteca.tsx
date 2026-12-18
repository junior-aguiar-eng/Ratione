'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Files, Search, Trash2, Undo2 } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import EmptyState from '../../components/EmptyState';
import Notice from '../../components/Notice';
import { useSessao } from '../../lib/useSessao';
import {
  carregarHistorico,
  importarNavegadorParaConta,
  lerHistorico,
  removerDaConta,
  removerRegistro,
  RegistroHistorico,
  TipoHistorico
} from '../../lib/historico';
import { tempoRelativo } from '../../lib/datas';
import { apagarCaso, contarPorCaso, criarCaso, listarCasos, moverItemParaCaso, renomearCaso, type Caso } from '../../lib/casos';
import AgendaDePrazos from './AgendaDePrazos';
import PastasDeCasos, { type FiltroDeCaso } from './PastasDeCasos';
import AcessoAdministrativo from './AcessoAdministrativo';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { NativeSelect } from '@/components/ui/native-select';

const FILTROS: { id: 'todos' | TipoHistorico; rotulo: string }[] = [
  { id: 'todos', rotulo: 'Todos' },
  { id: 'decisao', rotulo: 'Decisões' },
  { id: 'norma', rotulo: 'Normas' },
  { id: 'tese', rotulo: 'Teses' },
  { id: 'prazo', rotulo: 'Prazos' }
];

/** Quanto tempo o "Desfazer" fica à mão antes de a remoção valer de fato. */
const MS_PARA_DESFAZER = 7000;

export default function Biblioteca({ titularAutos }: { titularAutos: string | null }) {
  const [registros, setRegistros] = useState<RegistroHistorico[]>([]);
  // Removidos que ainda dá para desfazer: somem da lista na hora, mas só são apagados de verdade depois do prazo.
  const [removidos, setRemovidos] = useState<RegistroHistorico[]>([]);
  const prazos = useRef(new Map<string, { registro: RegistroHistorico; timer: ReturnType<typeof setTimeout> }>());
  const origemRef = useRef<'conta' | 'navegador'>('navegador');
  const [carregado, setCarregado] = useState(false);
  const { usuario, carregando } = useSessao();
  const [origem, setOrigem] = useState<'conta' | 'navegador'>('navegador');
  const [locais, setLocais] = useState(0);
  const [importando, setImportando] = useState(false);
  const [resultadoImportacao, setResultadoImportacao] = useState<string | null>(null);
  const [filtro, setFiltro] = useState<'todos' | TipoHistorico>('todos');
  const [busca, setBusca] = useState('');
  // Casos (pastas): só para quem tem conta; `null` enquanto carrega ou se a tabela não estiver disponível (a tela então esconde as pastas)
  const [casos, setCasos] = useState<Caso[] | null>(null);
  const [casoFiltro, setCasoFiltro] = useState<FiltroDeCaso>('todos');

  const recarregar = async () => {
    const h = await carregarHistorico();
    setRegistros(h.itens);
    setOrigem(h.origem);
    origemRef.current = h.origem;
    setLocais(lerHistorico().length);
    setCarregado(true);
  };

  useEffect(() => {
    if (carregando) return;
    void recarregar();
  }, [carregando, usuario]);

  useEffect(() => {
    if (!carregado || origem !== 'conta') {
      setCasos(null);
      return;
    }
    let ativo = true;
    void listarCasos().then(c => ativo && setCasos(c));
    return () => {
      ativo = false;
    };
  }, [carregado, origem, usuario]);

  const importar = async () => {
    setImportando(true);
    const { enviados, mantidos } = await importarNavegadorParaConta();
    setImportando(false);
    const enviou = `${enviados} ${enviados === 1 ? 'registro enviado' : 'registros enviados'} para a sua conta e removidos deste navegador.`;
    const ficou = `${mantidos} ${mantidos === 1 ? 'registro continua' : 'registros continuam'} neste navegador (a conta atingiu o limite de itens salvos ou o registro está danificado).`;
    setResultadoImportacao(
      enviados === 0 ? 'Não foi possível enviar agora. Seus registros continuam neste navegador.' : mantidos > 0 ? `${enviou} ${ficou}` : enviou
    );
    await recarregar();
  };

  /** Apaga de verdade: na conta, no banco; sem login, neste navegador. Se a conta não apagar, o registro volta para a lista. */
  const apagar = useCallback(async (r: RegistroHistorico) => {
    prazos.current.delete(r.id);
    if (origemRef.current === 'conta') {
      if (await removerDaConta(r.id)) setRegistros(atuais => atuais.filter(x => x.id !== r.id));
    } else {
      setRegistros(removerRegistro(r.id));
    }
    setRemovidos(atuais => atuais.filter(x => x.id !== r.id));
  }, []);

  const remover = (r: RegistroHistorico) => {
    setRemovidos(atuais => [...atuais, r]);
    prazos.current.set(r.id, { registro: r, timer: setTimeout(() => void apagar(r), MS_PARA_DESFAZER) });
  };

  const desfazer = (r: RegistroHistorico) => {
    const p = prazos.current.get(r.id);
    if (p) clearTimeout(p.timer);
    prazos.current.delete(r.id);
    setRemovidos(atuais => atuais.filter(x => x.id !== r.id));
  };

  // Quem sai da página com remoções à espera já decidiu: elas valem na hora, sem esperar o prazo.
  useEffect(() => {
    const pendentes = prazos.current;
    return () => {
      for (const { registro, timer } of pendentes.values()) {
        clearTimeout(timer);
        void apagar(registro);
      }
    };
  }, [apagar]);

  const restantes = useMemo(() => registros.filter(r => !removidos.some(x => x.id === r.id)), [registros, removidos]);
  const { porCaso, soltos } = useMemo(() => contarPorCaso(restantes), [restantes]);

  const criar = async (nome: string): Promise<string | null> => {
    const r = await criarCaso(nome);
    if (!r.ok) return r.mensagem;
    setCasos(atuais => [...(atuais ?? []), r.caso]);
    setCasoFiltro(r.caso.id);
    return null;
  };

  const renomear = async (id: string, nome: string): Promise<string | null> => {
    const r = await renomearCaso(id, nome);
    if (!r.ok) return r.mensagem;
    setCasos(atuais => (atuais ?? []).map(c => (c.id === id ? r.caso : c)));
    return null;
  };

  const apagarPasta = async (id: string) => {
    if (!(await apagarCaso(id))) return;
    setCasos(atuais => (atuais ?? []).filter(c => c.id !== id));
    setRegistros(atuais => atuais.map(r => (r.casoId === id ? { ...r, casoId: undefined } : r)));
    setCasoFiltro('todos');
  };

  const mover = async (r: RegistroHistorico, casoId: string) => {
    const destino = casoId === '' ? null : casoId;
    if (await moverItemParaCaso(r.id, destino)) setRegistros(atuais => atuais.map(x => (x.id === r.id ? { ...x, casoId: destino ?? undefined } : x)));
  };

  const visiveis = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return restantes.filter(
      r =>
        (filtro === 'todos' || r.tipo === filtro) &&
        (casoFiltro === 'todos' || (casoFiltro === 'soltos' ? !r.casoId : r.casoId === casoFiltro)) &&
        (q === '' || `${r.titulo} ${r.detalhe ?? ''} ${r.modulo}`.toLowerCase().includes(q))
    );
  }, [restantes, filtro, busca, casoFiltro]);

  return (
    <div>
      <PageHeader
        eyebrow="Biblioteca pessoal"
        title="Meu espaço"
        actions={
          usuario ? (
            <div className="flex flex-wrap gap-2">
            {titularAutos === usuario.id && (
              <Link href="/meu-espaco/autos" prefetch={false} className={buttonVariants()}>
                <Files size={17} aria-hidden /> Autos
              </Link>
            )}
            <Link href="/meu-espaco/uso" className={buttonVariants({ variant: 'secondary' })}>
              Meu uso de IA
            </Link>
            <AcessoAdministrativo key={usuario.id} usuarioId={usuario.id} />
            </div>
          ) : undefined
        }
        description={
          origem === 'conta'
            ? 'Os cálculos, normas, teses e análises que você salvou. Os registros ficam guardados na sua conta.'
            : 'Os cálculos, normas, teses e análises que você salvou. Nesta instalação, sem login configurado, os registros ficam neste navegador.'
        }
      />

      {usuario && locais > 0 && (
        <div className="mb-6">
          <Notice tom="info" titulo={`${locais} ${locais === 1 ? 'registro está salvo' : 'registros estão salvos'} só neste navegador`}>
            Deseja enviá-los para a sua conta? Eles passam a acompanhar você em outros dispositivos e são removidos deste navegador. Se preferir, deixe
            como está.
            <div className="mt-3">
              <Button variant="secondary" type="button" onClick={importar} disabled={importando}>
                {importando ? 'Enviando…' : 'Enviar para a minha conta'}
              </Button>
            </div>
          </Notice>
        </div>
      )}
      {resultadoImportacao && (
        <div className="mb-6" aria-live="polite">
          <Notice tom="info">{resultadoImportacao}</Notice>
        </div>
      )}

      <AgendaDePrazos />

      {origem === 'conta' && casos !== null && (
        <PastasDeCasos
          casos={casos}
          porCaso={porCaso}
          soltos={soltos}
          total={restantes.length}
          selecionado={casoFiltro}
          onSelecionar={setCasoFiltro}
          onCriar={criar}
          onRenomear={renomear}
          onApagar={apagarPasta}
        />
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
        <div className="flex flex-wrap gap-1" role="group" aria-label="Filtrar por tipo">
          {FILTROS.map(f => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filtro === f.id}
              onClick={() => setFiltro(f.id)}
              className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors ${
                filtro === f.id ? 'bg-brand-tint text-brand-text' : 'text-ink-soft hover:text-ink hover:bg-surface-2'
              }`}
            >
              {f.rotulo}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-ink-mute absolute left-3 top-1/2 -translate-y-1/2" aria-hidden />
          <Input
            type="search"
            value={busca}
            onChange={e => setBusca(e.target.value)}
            placeholder="Pesquisar nos registros"
            aria-label="Pesquisar nos registros"
            className="pl-9"
          />
        </div>
      </div>

      <div aria-live="polite">
        {removidos.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-surface-2 px-4 py-3 text-sm text-ink">
            <span className="min-w-0">
              {removidos.length === 1 ? (
                <>
                  <span className="font-medium">{removidos[0].titulo}</span> foi removido.
                </>
              ) : (
                `${removidos.length} registros foram removidos.`
              )}
            </span>
            <button
              type="button"
              onClick={() => desfazer(removidos[removidos.length - 1])}
              className="inline-flex items-center gap-1.5 font-medium text-brand-text hover:underline"
            >
              <Undo2 className="w-4 h-4" aria-hidden /> Desfazer
            </button>
          </div>
        )}
      </div>

      {!carregado ? null : restantes.length === 0 && removidos.length === 0 ? (
        <EmptyState
          titulo="Você ainda não salvou nada"
          acao={
            <Link href="/prazozero" className={buttonVariants()}>
              Calcular um prazo
            </Link>
          }
        >
          Use o botão &ldquo;Salvar em Meu espaço&rdquo; nas ferramentas para guardar cálculos, normas, teses e análises.
        </EmptyState>
      ) : visiveis.length === 0 ? (
        <EmptyState titulo="Nenhum registro encontrado">Altere o filtro ou a pesquisa.</EmptyState>
      ) : (
        <ul className="grid gap-x-8 grid-cols-[repeat(auto-fit,minmax(min(100%,34rem),1fr))] border-t border-line mt-4">
          {visiveis.map(r => (
            <li key={r.id} className="flex min-w-0 items-start justify-between gap-4 py-5 border-b border-line [overflow-wrap:anywhere]">
              <div className="min-w-0 flex flex-col gap-1">
                <Link href={r.url} className="self-start text-lg font-medium text-ink hover:text-brand-text">
                  {r.titulo}
                </Link>
                <p className="text-sm text-ink-mute">
                  {r.modulo} · {tempoRelativo(r.criadoEm)}
                </p>
                {r.detalhe && <p className="text-sm text-ink-soft">{r.detalhe}</p>}
                {origem === 'conta' && casos !== null && casos.length > 0 && (
                  <NativeSelect aria-label={`Caso de ${r.titulo}`} value={r.casoId ?? ''} onChange={e => void mover(r, e.target.value)} className="mt-1 w-auto max-w-full text-sm">
                    <option value="">Sem caso</option>
                    {casos.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.nome}
                      </option>
                    ))}
                  </NativeSelect>
                )}
              </div>
              <button
                type="button"
                onClick={() => remover(r)}
                aria-label={`Remover ${r.titulo}`}
                className="p-2 rounded-md text-ink-mute hover:text-danger-text hover:bg-danger-tint transition-colors shrink-0"
              >
                <Trash2 className="w-[18px] h-[18px]" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
