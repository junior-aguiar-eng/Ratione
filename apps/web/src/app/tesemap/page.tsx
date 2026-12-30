'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Paineis from '@/components/Paineis';
import { Bookmark, Check, ExternalLink, Search } from 'lucide-react';
import manifestoStj from '@ratione/tesemap/manifesto-stj.json';
import PageHeader from '../../components/PageHeader';
import Notice from '../../components/Notice';
import EmptyState from '../../components/EmptyState';
import { dataCurta } from '../../lib/datas';
import { useSalvar } from '../../lib/useSalvar';
import { rotuloSalvar } from '../../lib/rotuloSalvar';
import { lerBusca, lerTeseMap, urlDoNormaViva, urlDoTeseMap } from '../../lib/parametrosSalvos';
import { obterSupabase } from '../../lib/supabase/client';
import { abrirNo, aplicacaoDoNo, avisoDeQuarentena, buscarNos, citacoesDoNo, coberturaPorExtenso, ESPECIES, especieDoNo, especiesDoTribunal, lerCobertura, ligadosPelasFontes, numerosEmFaixas, resumoDoNo, textoDoTotalDeAplicacao, type Cobertura, type NoLigado, type NoTese, type QuarentenaDoStj, type Vizinhanca } from '../../lib/tesemap';
import FaixaDoCaso from '../../components/FaixaDoCaso';
import RelacaoComOCaso from '../../components/RelacaoComOCaso';
import ExplicacaoDoPrecedente from '../../components/ExplicacaoDoPrecedente';
import ReservaTeseMap from './ReservaTeseMap';
import GrafoDaVizinhanca from './GrafoDaVizinhanca';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { NativeSelect } from '@/components/ui/native-select';
import { Badge } from '@/components/ui/badge';
import { CartaoDeContexto, CartaoDeLeitura } from '@/components/Cartoes';
import { cn } from '@/lib/utils';

const ROTULO_TIPO: Record<string, string> = {
  tema: 'Tema', questao: 'Questão jurídica', tese: 'Tese', precedente: 'Precedente', sumula: 'Súmula', dispositivo: 'Dispositivo',
  conceito: 'Conceito', excecao: 'Exceção', distinguishing: 'Distinguishing', superacao: 'Superação'
};

const QUARENTENA: QuarentenaDoStj = manifestoStj.quarentena;
const AVISO_DE_QUARENTENA = avisoDeQuarentena(QUARENTENA, manifestoStj.lidoEm, dataCurta);
const NUMEROS_EM_QUARENTENA = numerosEmFaixas([...QUARENTENA.novos, ...QUARENTENA.mantidos].map(q => q.numero));

const texto = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v.trim() : null);

export default function TeseMapPage() {
  const db = useMemo(() => obterSupabase(), []);
  const [cobertura, setCobertura] = useState<{ itens: Cobertura[]; indisponivel: boolean } | null>(null);
  const [coberturaFalhou, setCoberturaFalhou] = useState(false);
  const [busca, setBusca] = useState('');
  const [tribunal, setTribunal] = useState('');
  const [especieId, setEspecieId] = useState('');
  const [lista, setLista] = useState<NoTese[]>([]);
  const [mostrarResultados, setMostrarResultados] = useState(true);
  const [buscando, setBuscando] = useState(false);
  const [noId, setNoId] = useState<string | null>(null);
  const [aberto, setAberto] = useState<Vizinhanca | null>(null);
  const [abrindo, setAbrindo] = useState(false);
  const [ligados, setLigados] = useState<NoLigado[]>([]);
  const [erro, setErro] = useState<string | null>(null);
  const { estado: estadoSalvo, salvar: salvarNaConta } = useSalvar();
  const salvo = estadoSalvo === 'salvo';
  const sequencia = useRef(0);

  useEffect(() => {
    const doLink = lerTeseMap(window.location.search);
    if (doLink.noId) setNoId(doLink.noId);
    // Vindo da busca única: a pesquisa já preenchida
    const q = lerBusca(window.location.search);
    if (q) setBusca(q);
  }, []);

  useEffect(() => {
    if (!db) return;
    let vivo = true;
    setCoberturaFalhou(false);
    lerCobertura(db)
      .then(c => {
        if (vivo) setCobertura(c);
      })
      .catch(() => {
        if (vivo) setCoberturaFalhou(true);
      });
    return () => {
      vivo = false;
    };
  }, [db]);

  const semDados = !db || coberturaFalhou || (cobertura !== null && (cobertura.indisponivel || cobertura.itens.length === 0));

  // Pesquisa com pequena espera depois da última tecla; só vale a resposta da pesquisa mais recente
  useEffect(() => {
    if (!db || !cobertura || semDados) return;
    const minha = ++sequencia.current;
    setMostrarResultados(true);
    setBuscando(true);
    const t = setTimeout(async () => {
      try {
        const esp = ESPECIES.find(e => e.id === especieId);
        const r = await buscarNos(db, { texto: busca, tribunal, tipo: esp?.tipo ?? '', prefixo: esp?.prefixo });
        if (minha === sequencia.current) {
          setLista(r);
          setErro(null);
        }
      } catch (e) {
        if (minha === sequencia.current) setErro(String((e as Error).message ?? e));
      } finally {
        if (minha === sequencia.current) setBuscando(false);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [db, cobertura, semDados, busca, tribunal, especieId]);

  useEffect(() => {
    if (!noId) {
      setAberto(null);
      setAbrindo(false);
      return;
    }
    if (!db || semDados) return;
    let vivo = true;
    setAberto(null);
    setErro(null);
    setAbrindo(true);
    abrirNo(db, noId)
      .then(v => {
        if (!vivo) return;
        setAberto(v);
        setErro(null);
      })
      .catch(e => {
        if (!vivo) return;
        setAberto(null);
        setErro(String((e as Error)?.message ?? e));
      })
      .finally(() => {
        if (vivo) setAbrindo(false);
      });
    return () => {
      vivo = false;
    };
  }, [db, noId, semDados]);

  // Ligações que as próprias fontes registram (STJ → tema do STF; súmula do STF → súmula ou tema), nos dois sentidos: só o que existe no grafo
  useEffect(() => {
    setLigados([]);
    if (!db || !aberto) return;
    let vivo = true;
    ligadosPelasFontes(db, aberto.no)
      .then(l => vivo && setLigados(l))
      .catch(() => vivo && setLigados([]));
    return () => {
      vivo = false;
    };
  }, [db, aberto]);

  // Sem Supabase, sem tabelas (migração por aplicar), sem nenhum dado ou falha de leitura: o grafo mínimo validado, que vem do repositório
  if (semDados) return <ReservaTeseMap />;
  if (db && !cobertura) {
    return (
      <div>
        <PageHeader
          eyebrow="TeseMap"
          title="Mapa da tese"
          description="Precedentes com a tese firmada, a fonte oficial e as relações conferidas entre eles."
        />
        <p className="text-sm text-ink-soft py-4">Carregando o TeseMap…</p>
      </div>
    );
  }

  const tribunais = [...new Set((cobertura?.itens ?? []).map(c => c.tribunal).filter(Boolean))].sort();
  const especies = especiesDoTribunal(tribunal);
  const total = (cobertura?.itens ?? []).reduce((s, c) => s + c.total, 0);
  const atualizado = (cobertura?.itens ?? []).map(c => c.atualizado_em).sort().pop();
  const declarada = coberturaPorExtenso(cobertura?.itens ?? []);

  const no = aberto?.no ?? null;
  const salvar = () => {
    if (!no) return;
    salvarNaConta({ modulo: 'TeseMap', tipo: 'tese', titulo: no.rotulo, detalhe: no.descricao.slice(0, 160), url: urlDoTeseMap({ noId: no.id }) });
  };

  return (
    <div>
      <PageHeader
        eyebrow="TeseMap"
        title="Mapa da tese"
        description="Precedentes com a tese firmada, a fonte oficial e as relações conferidas entre eles."
      />

      <FaixaDoCaso ferramenta="tesemap" destinoId={noId} className="mb-6" />

      <div className="mb-6 max-w-3xl text-sm text-ink-soft" data-testid="cobertura">
        <p>
          Reúne {declarada}. Atualizado em {atualizado ? dataCurta(atualizado) : '—'}.
        </p>
        {AVISO_DE_QUARENTENA && (
          <div className="mt-2" data-testid="quarentena">
            <p>{AVISO_DE_QUARENTENA}</p>
            <details className="mt-1">
              <summary className="cursor-pointer text-ink-mute hover:text-ink">Números que o STJ deu a esses registros</summary>
              <p className="mt-1">{NUMEROS_EM_QUARENTENA}. Consulte-os no site do STJ.</p>
            </details>
          </div>
        )}
        <details className="mt-1">
          <summary className="cursor-pointer text-ink-mute hover:text-ink">Fontes</summary>
          <p className="mt-1">STJ, Dados Abertos (licença CC BY); STF, Portal da Transparência e base de jurisprudência.</p>
        </details>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 mb-6">
        <div className="sm:col-span-6">
          <Label htmlFor="busca-tese">Pesquisar</Label>
          <div className="relative">
            <Search className="w-4 h-4 text-ink-mute absolute left-3 top-1/2 -translate-y-1/2" aria-hidden />
            <Input id="busca-tese" value={busca} onChange={e => setBusca(e.target.value)} placeholder="Tema 1076, honorários, equidade…" className="pl-9" autoComplete="off" />
          </div>
        </div>
        <div className="sm:col-span-3">
          <Label htmlFor="tribunal-tese">Tribunal</Label>
          <NativeSelect
            id="tribunal-tese"
            value={tribunal}
            onChange={e => {
              setTribunal(e.target.value);
              // Troca de tribunal que deixa a espécie escolhida sem sentido (IAC do STJ com STF): volta para "Todas"
              if (!especiesDoTribunal(e.target.value).some(x => x.id === especieId)) setEspecieId('');
            }}
          >
            <option value="">Todos</option>
            {tribunais.map(t => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </NativeSelect>
        </div>
        <div className="sm:col-span-3">
          <Label htmlFor="tipo-tese">Espécie</Label>
          <NativeSelect id="tipo-tese" value={especieId} onChange={e => setEspecieId(e.target.value)}>
            <option value="">Todas</option>
            {especies.map(e => (
              <option key={e.id} value={e.id}>
                {e.rotulo}
              </option>
            ))}
          </NativeSelect>
        </div>
      </div>

      {erro && <Notice tom="warn" titulo="Não consegui ler o TeseMap">{erro}</Notice>}

      <Paineis tipo="resultados" nome="resultados" aberto={mostrarResultados} aoAlternar={setMostrarResultados}>
        <section className="flex flex-col gap-2 lg:sticky lg:top-24" aria-label="Resultados" aria-live="polite">
          <p className="text-sm text-ink-mute">
            {buscando ? 'Pesquisando…' : `${lista.length}${lista.length === 40 ? '+' : ''} de ${total.toLocaleString('pt-BR')} · mais recentemente julgados primeiro`}
          </p>
          {!buscando && lista.length === 0 ? (
            <EmptyState titulo="Nada encontrado">Tente o número do tema (ex.: 1076) ou uma palavra da tese.</EmptyState>
          ) : (
            <ul className="flex flex-col gap-2 max-h-[42dvh] lg:max-h-[calc(100dvh-11rem)] overflow-y-auto pr-1 print:max-h-none print:overflow-visible">
              {lista.map(n => (
                <li key={n.id}>
                  <button
                    type="button"
                    aria-pressed={n.id === noId}
                    onClick={() => setNoId(n.id)}
                    className={cn('w-full text-left rounded-md border px-4 py-2.5 transition-colors', n.id === noId ? 'border-brand bg-brand-tint' : 'border-line-strong bg-surface hover:bg-surface-2')}
                  >
                    <span className="block text-sm font-semibold text-ink">{n.rotulo}</span>
                    <span className="block text-xs text-ink-mute">{resumoDoNo(n, dataCurta)}</span>
                    <span className="text-sm text-ink-soft line-clamp-2">{n.descricao}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="flex flex-col gap-6 min-w-0">
          {!noId && <EmptyState titulo="Escolha um precedente">Pesquise ou escolha um item da lista para ver a tese, a fonte e as relações validadas.</EmptyState>}
          {noId && abrindo && !no && <p className="text-sm text-ink-soft">Abrindo…</p>}
          {noId && !abrindo && !aberto && !erro && <Notice tom="info" titulo="Precedente não encontrado">Este precedente não está na base ou ainda não passou pela validação.</Notice>}

          {aberto && no && (
            <Paineis tipo="contexto" nome="contexto do precedente" lado="fim">
              <div className="flex flex-col gap-6 min-w-0">
                <CartaoDeLeitura aria-label="Precedente selecionado">
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="warn">{especieDoNo(no)?.curto ?? ROTULO_TIPO[no.tipo] ?? no.tipo}</Badge>
                      {no.detalhes.vinculante === true && <Badge variant="brand">Vinculante</Badge>}
                      {texto(no.detalhes.situacao) && <Badge variant="neutral">{texto(no.detalhes.situacao)}</Badge>}
                    </div>
                    <h2 className="font-serif text-2xl font-semibold text-ink leading-snug">{no.rotulo}</h2>
                    <p className="text-sm text-ink-mute">{[no.tribunal, resumoDoNo(no, dataCurta)].filter(Boolean).join(' · ')}</p>
                  </div>
    
                  {texto(no.detalhes.questao) && (
                    <div className="flex flex-col gap-1">
                      <h3 className="text-sm font-semibold text-ink">Questão submetida a julgamento</h3>
                      <p className="leitura-corrida text-base text-ink-soft leading-relaxed">{texto(no.detalhes.questao)}</p>
                    </div>
                  )}
    
                  {no.detalhes.teseFirmada === false ? (
                    <Notice tom="info" titulo="Sem tese firmada">
                      O STF não informou uma tese para este tema: o mérito está pendente, a repercussão geral foi negada ou a tese não foi informada. A questão acima é a que o tribunal registra. Consulte o processo no portal do STF.
                    </Notice>
                  ) : (
                    <div className="flex flex-col gap-1">
                      <h3 className="text-sm font-semibold text-ink">{no.tipo === 'sumula' ? 'Enunciado' : 'Tese firmada'}</h3>
                      <p className="leitura-corrida font-serif text-lg text-ink leading-[1.7] border-l-2 border-brand pl-5 whitespace-pre-line" data-testid="tese-firmada">
                        {no.descricao}
                      </p>
                    </div>
                  )}
    
                  <div className="border-t border-line pt-4 flex flex-col gap-3 text-sm text-ink-mute" data-testid="fonte">
                    {no.fontes.map(f => (
                      <p key={f.id} className="[overflow-wrap:anywhere]">
                        Fonte:{' '}
                        <a href={f.url} target="_blank" rel="noopener noreferrer" className="text-brand-text underline underline-offset-2">
                          {f.ato}
                        </a>
                        . Consultada em {dataCurta(f.lidoEm)}.
                      </p>
                    ))}
                    {no.validado_por && <p>Validado por {no.validado_por} em {dataCurta(no.validado_em ?? no.atualizado_em)}.</p>}
                    <p>Confira a tese na fonte oficial do tribunal antes de citá-la.</p>
                    <Button variant="secondary" type="button" onClick={salvar} className="w-full sm:w-auto sm:self-start">
                      {salvo ? <Check className="w-4 h-4 text-ok-text" /> : <Bookmark className="w-4 h-4" />}
                      {rotuloSalvar(estadoSalvo, 'Salvar em Meu espaço')}
                    </Button>
                  </div>
                </CartaoDeLeitura>
                <RelacaoComOCaso key={`relacao-${no.id}`} ferramenta="tesemap" destinoId={no.id} />
                {/* Sem tese firmada o tribunal só registra a questão: não há o que explicar */}
                {no.detalhes.teseFirmada !== false && <ExplicacaoDoPrecedente key={`explicacao-${no.id}`} noId={no.id} />}
              </div>
              <aside
                className="contexto-tese grid grid-cols-1 md:grid-cols-2 gap-4 items-start"
                aria-label="Contexto do precedente"
              >
                <LigacoesEntreTribunais ligados={ligados} onAbrir={setNoId} />
                <AplicacaoDoTema no={no} />
                <Atalhos no={no} />
                <DadosComplementares no={no} />
              </aside>
            </Paineis>
          )}

          {aberto && no && (
            <section aria-labelledby="relacoes-tese" className="flex flex-col gap-3">
              <h3 id="relacoes-tese" className="font-serif text-xl font-semibold text-ink">
                Relações validadas
              </h3>
              {aberto.arestas.length === 0 ? (
                <Notice tom="info" titulo="Sem relações registradas">
                  O mapa mostra as relações (interpreta, distingue, supera…) conferidas na fonte por uma pessoa. A tese e a fonte acima são o dado oficial deste precedente.
                </Notice>
              ) : (
                <GrafoDaVizinhanca vizinhanca={aberto} onAbrir={setNoId} />
              )}
            </section>
          )}
        </div>
      </Paineis>
    </div>
  );
}

function AplicacaoDoTema({ no }: { no: NoTese }) {
  const a = aplicacaoDoNo(no);
  if (!a) return null;
  return (
    <CartaoDeContexto titulo="Aplicação pelo STF (devoluções à origem)" data-testid="aplicacao-do-tema" className="text-sm">
      <p className="text-ink">{textoDoTotalDeAplicacao(a)}</p>
      {/* A divisão por ano só aparece quando os anos são comparáveis: com um ano claramente incompleto nos dados abertos, ela confunde mais do que informa */}
      {a.total > 0 && a.anosPossivelmenteIncompletos.length === 0 && (
        <p className="text-ink-soft">
          Por ano:{' '}
          {a.porAno.map(([ano, n]) => `${ano}: ${n.toLocaleString('pt-BR')}`).join(' · ')}
        </p>
      )}
      <p className="text-xs text-ink-mute">
        Conta as decisões dos dados abertos do STF que devolveram processos ao tribunal de origem pelo regime da repercussão geral citando este tema. Não é o total de citações do tema na jurisprudência.
      </p>
    </CartaoDeContexto>
  );
}

function LigacoesEntreTribunais({ ligados, onAbrir }: { ligados: NoLigado[]; onAbrir: (id: string) => void }) {
  if (ligados.length === 0) return null;
  return (
    <CartaoDeContexto titulo="Ligações registradas pelas fontes" data-testid="ligacoes-tribunais" className="text-sm">
      <ul className="flex flex-wrap gap-2">
        {ligados.map(l => (
          <li key={l.id}>
            <button type="button" onClick={() => onAbrir(l.id)} className="inline-flex items-center rounded-md border border-line-strong bg-surface px-3 py-1.5 text-ink hover:bg-surface-2">
              {l.rotulo}
            </button>
          </li>
        ))}
      </ul>
      <p className="text-xs text-ink-mute">São as ligações que o próprio tribunal registra: o STJ, no arquivo de precedentes qualificados; o STF, na observação da súmula. Não são relações validadas do mapa.</p>
    </CartaoDeContexto>
  );
}

function DadosComplementares({ no }: { no: NoTese }) {
  const rg = Array.isArray(no.detalhes.repercussaoGeral) ? (no.detalhes.repercussaoGeral as Array<{ numero: string; descricao: string | null }>) : [];
  const linhas: Array<[string, React.ReactNode]> = [];
  const add = (rotulo: string, v: unknown) => {
    const t = texto(v);
    if (t) linhas.push([rotulo, t]);
  };
  add('Órgão julgador', no.detalhes.orgaoJulgador);
  add('Processo paradigma', no.detalhes.processoParadigma);
  add('Relator', no.detalhes.relator);
  add('Ramos do direito', no.detalhes.ramosDoDireito);
  add('Ramo do direito', no.detalhes.ramoDoDireito);
  if (no.tribunal === 'STF') add('Suspensão nacional', no.detalhes.suspensaoNacional);
  if (texto(no.detalhes.dataPublicacaoAcordao)) linhas.push(['Acórdão publicado em', dataCurta(no.detalhes.dataPublicacaoAcordao as string)]);
  add('Referência legislativa', no.detalhes.referenciaLegislativa);
  add('Súmula originada', no.detalhes.sumulaOriginada);
  add('Assuntos', no.detalhes.assuntos);
  if (no.tribunal === 'STF' && no.tipo !== 'sumula' && texto(no.detalhes.dataJulgamento)) linhas.push(['Julgado em', dataCurta(no.detalhes.dataJulgamento as string)]);
  if (no.tipo === 'sumula' && texto(no.detalhes.dataAprovacao)) linhas.push(['Aprovada em', dataCurta(no.detalhes.dataAprovacao as string)]);
  add('Publicação', no.detalhes.fontePublicacao);
  add('Observação do STF', no.detalhes.observacao);
  add('Nota do STJ', no.detalhes.nota);
  if (Array.isArray(no.detalhes.processosLeadingCase) && no.detalhes.processosLeadingCase.length > 0) linhas.push(['Processos paradigma', (no.detalhes.processosLeadingCase as string[]).join('; ')]);
  if (rg.length > 0) linhas.push(['Repercussão geral no STF', rg.map(r => `Tema ${r.numero}${r.descricao ? `: ${r.descricao}` : ''}`).join(' | ')]);
  if (linhas.length === 0) return null;
  return (
    <CartaoDeContexto titulo="Dados do julgamento" className="md:col-span-2 @container/dados text-sm [overflow-wrap:anywhere]">
      <dl className="grid grid-cols-1 gap-x-6 gap-y-0.5 [&>dd]:mb-2 @lg/dados:grid-cols-[11rem_1fr] @lg/dados:gap-y-2 @lg/dados:[&>dd]:mb-0">
        {linhas.map(([k, v]) => (
          <React.Fragment key={k}>
            <dt className="text-ink-mute">{k}</dt>
            <dd className="text-ink">{v}</dd>
          </React.Fragment>
        ))}
      </dl>
    </CartaoDeContexto>
  );
}

function Atalhos({ no }: { no: NoTese }) {
  const citacoes = citacoesDoNo(no);
  const link = texto(no.detalhes.linkOficial);
  if (citacoes.length === 0 && !link) return null;
  return (
    <CartaoDeContexto titulo={citacoes.length > 0 ? 'Dispositivos citados (NormaViva)' : 'Fonte oficial'} className="text-sm">
      {citacoes.length > 0 && (
        <div className="flex flex-col gap-1">
          <ul className="flex flex-wrap gap-2">
            {citacoes.map(c => (
              <li key={`${c.dispositivoId}|${c.detalhe ?? ''}`}>
                <Link href={urlDoNormaViva({ dispositivoId: c.dispositivoId })} className="inline-flex items-center rounded-md border border-line-strong bg-surface px-3 py-1.5 text-ink hover:bg-surface-2">
                  art. {c.artigo}
                  {c.detalhe ? `, ${c.detalhe}` : ''} · {c.normaId}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-xs text-ink-mute">Citação expressa no texto; não é interpretação do mapa.</p>
        </div>
      )}
      {link && (
        <a href={link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 py-1.5 text-ink hover:text-brand-text">
          <ExternalLink className="w-4 h-4 text-ink-mute" />
          {texto(no.detalhes.linkOficial)?.includes('stf.jus.br') ? 'Consultar no portal do STF' : 'Consultar no site do STJ'}
        </a>
      )}
    </CartaoDeContexto>
  );
}
