import { obterFeriadosAno, suspensaoDePrazos, CALENDARIO_VERIFICADO, TRIBUNAIS_MULTIESTADUAIS, FeriadoLegal } from '../calendario/feriados';
import { TRIBUNAIS_BRASIL } from '@ratione/core';

import { anoDe, diaDaSemanaIso, diferencaDiasIso, ehDataIsoValida, somarDiasIso } from '../datas/civil';

export type TipoEventoOrigem =
  | 'disponibilizacao_dje'     // DJe / DJEN (Regra Canônica: pub no 1º dia útil seg; contagem no 1º útil pós-pub)
  | 'publicacao'               // Já publicado no Diário
  | 'intimacao_portal'         // Data da CONSULTA ao teor (ou do fim dos 10 dias): dia do começo = dia útil seguinte (CPC, art. 231, V)
  | 'carga_ou_audiencia'       // Carga dos autos, mandado cumprido ou ciência em audiência
  | 'manual';                  // Início da contagem direto

export type RegimeContagem =
  | 'cpc_dias_uteis'           // Art. 219 CPC/15 (Dias úteis + suspensão art. 220)
  | 'clt_dias_uteis'           // Art. 775 CLT (Dias úteis)
  | 'jef_dias_uteis'           // Lei 9.099/1995, art. 12-A (dias úteis); sem prazo diferenciado para entes públicos
  | 'cpp_dias_corridos';       // Art. 798 CPP (Dias corridos, término prorroga se não útil)

/**
 * `conservador` (padrão): só dias não úteis com base verificada (lei federal, fins de semana, recesso do art. 220).
 * Mostra a data mais cedo e, se um dia pendente de conferência a alterasse, informa a alternativa.
 * `completo`: considera também os dias ainda pendentes de conferência (estaduais, Carnaval, Corpus Christi etc.).
 */
export type ModoCalculo = 'conservador' | 'completo';

export interface ParametrosCalculoPrazo {
  dataEvento: string;          // ISO "YYYY-MM-DD"
  tipoEvento: TipoEventoOrigem;
  diasPrazo: number;           // Ex: 15, 5, 8
  regime?: RegimeContagem;     // Padrão: 'cpc_dias_uteis'
  tribunalId?: string;         // Ex: 'TJSP', 'STJ'
  uf?: string;                 // Ex: 'SP'
  prazoEmDobro?: boolean;      // Fazenda Pública (art. 183), MP (art. 180), Defensoria (art. 186); ignorado no JEF
  excecaoSuspensaoCriminal?: boolean; // CPP, art. 798-A, I a III: réu preso, Lei Maria da Penha ou medida urgente (não suspende)
  litisconsortesComAdvogadosDistintos?: boolean; // CPC, art. 229: não duplica o prazo, só gera aviso (autos eletrônicos são a regra)
  suspensaoRecesso?: boolean;  // Suspensão de 20/dez a 20/jan (art. 220 CPC)
  nomeAto?: string;            // Ex: "Apelação Cível", "Embargos de Declaração"
  modo?: ModoCalculo;          // Padrão: 'conservador'
}

export interface ItemMemoriaCalculo {
  data: string;                // "YYYY-MM-DD"
  diaSemana: string;           // "Segunda-feira", "Sábado", etc.
  diaUtil: boolean;
  status:
    | 'disponibilizacao'
    | 'publicacao'
    | 'termo_inicial'
    | 'contagem_dia_util'
    | 'contagem_dia_corrido'
    | 'fim_de_semana'
    | 'feriado'
    | 'recesso_forense'
    | 'expediente_parcial'
    | 'vencimento_prorrogado'
    | 'termo_final';
  descricao: string;
  fundamentoLegal: string;
  diaContadoNumero: number | null; // 1, 2, ..., N
  /** Presente nos dias de feriado/expediente parcial: se o dia tem base verificada ou ainda está pendente. */
  verificacao?: FeriadoLegal['verificacao'];
  /** `true` quando um ponto facultativo (STF e STJ) foi contado como dia útil no meio do prazo (modo conservador). */
  pontoFacultativoContado?: boolean;
  /** `true` quando o dia não contado decorre de ponto facultativo próprio (efeito `'ponto_facultativo'`), não de feriado com "ponto facultativo" no nome. */
  pontoFacultativo?: boolean;
}

export interface AlternativaPrazo {
  dataVencimentoFinal: string;
  descricao: string;
  /** Dias pendentes de conferência que, se confirmados, produzem a data alternativa. */
  eventosPendentes: Array<{ data: string; nome: string; fundamentoLegal: string; pontoFacultativo?: boolean }>;
}

export interface ResultadoCalculoPrazo {
  dataEvento: string;
  tipoEvento: TipoEventoOrigem;
  dataDisponibilizacao?: string;
  dataPublicacao: string;
  dataTermoInicial: string;     // Primeiro dia de contagem efetiva
  dataVencimentoFinal: string;  // Termo Ad Quem
  diasTotaisComputados: number;
  diasCorridosTotais: number;
  regime: RegimeContagem;
  tribunal?: string;
  uf?: string;
  foiProrrogadoTermoFinal: boolean;
  motivoProrrogacao?: string;
  memoriaCalculo: ItemMemoriaCalculo[];
  certidaoAuditavel: string;
  modo: ModoCalculo;
  /** `true` só quando o tribunal tem calendário conferido contra o ato oficial para todos os anos percorridos pelo cálculo. */
  calendarioVerificado: boolean;
  avisos: string[];
  alternativa?: AlternativaPrazo;
  /** Atos e URLs do calendário verificado do tribunal (presente apenas quando `calendarioVerificado` é true). */
  fontesCalendario?: Array<{ ato: string; url: string }>;
}

const DIAS_SEMANA_NOMES = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado'
];

const MAX_DIAS_PRAZO = 3650;

function validarEntrada(p: ParametrosCalculoPrazo): void {
  if (!ehDataIsoValida(p.dataEvento)) {
    throw new Error(`dataEvento inválida: "${p.dataEvento}" (esperado uma data real no formato AAAA-MM-DD)`);
  }
  if (!Number.isInteger(p.diasPrazo) || p.diasPrazo < 1 || p.diasPrazo > MAX_DIAS_PRAZO) {
    throw new Error(`diasPrazo inválido: ${p.diasPrazo} (esperado inteiro entre 1 e ${MAX_DIAS_PRAZO})`);
  }
}

interface ContextoDia {
  uf?: string;
  tribunalId?: string;
  regime: RegimeContagem;
  suspensaoRecesso: boolean;
  incluirPendentes?: boolean;
}

export class MotorPrazoZero {
  private cacheFeriados = new Map<string, Map<string, FeriadoLegal>>();

  private obterFeriados(ano: number, uf?: string, tribunalId?: string): Map<string, FeriadoLegal> {
    const chave = `${ano}_${uf || ''}_${tribunalId || ''}`;
    if (!this.cacheFeriados.has(chave)) {
      this.cacheFeriados.set(chave, obterFeriadosAno(ano, uf, tribunalId));
    }
    return this.cacheFeriados.get(chave)!;
  }

  /**
   * Avalia determinística e legalmente se uma data é dia útil forense.
   * Sem `incluirPendentes`, ignora os dias ainda não conferidos contra o ato oficial.
   * `prazoSuspenso`: dia útil, com expediente e publicações, em que um ato suspendeu só os prazos. A publicação ocorre e a decadência
   * não se prorroga, mas o dia não entra na contagem.
   */
  public verificarDiaUtil(dataIso: string, params: ContextoDia): {
    diaUtil: boolean;
    prazoSuspenso?: boolean;
    motivoNaoUtil?: 'fim_de_semana' | 'feriado' | 'recesso_forense' | 'expediente_parcial' | 'ponto_facultativo';
    detalheFeriado?: FeriadoLegal;
    fundamentoLegal?: string;
    descricao: string;
  } {
    const diaSemanaIndex = diaDaSemanaIso(dataIso);

    // 1. Fim de semana (Sábado ou Domingo)
    if (diaSemanaIndex === 0 || diaSemanaIndex === 6) {
      return {
        diaUtil: false,
        motivoNaoUtil: 'fim_de_semana',
        descricao: diaSemanaIndex === 0 ? 'Domingo (Dia não útil)' : 'Sábado (Dia não útil)'
      };
    }

    // 2. Suspensão de prazos: recesso e férias (CPC, art. 220; CLT, art. 775-A; STF e STJ têm janela própria)
    if (params.suspensaoRecesso) {
      const s = suspensaoDePrazos(dataIso, params.tribunalId, params.regime);
      if (s.suspenso) {
        return {
          diaUtil: false,
          motivoNaoUtil: 'recesso_forense',
          fundamentoLegal: s.fundamentoLegal,
          descricao: `${s.descricao} (${s.fundamentoLegal})`
        };
      }
    }

    // 3. Feriados e expediente parcial
    const feriadosAno = this.obterFeriados(anoDe(dataIso), params.uf, params.tribunalId);
    const f = feriadosAno.get(dataIso);
    if (f && (params.incluirPendentes || f.verificacao !== 'pendente')) {
      if (f.efeito === 'prazo_suspenso') {
        return { diaUtil: true, prazoSuspenso: true, detalheFeriado: f, descricao: `${f.nome} (${f.fundamentoLegal})` };
      }
      return {
        diaUtil: false,
        motivoNaoUtil: f.efeito === 'expediente_parcial' ? 'expediente_parcial' : f.efeito === 'ponto_facultativo' ? 'ponto_facultativo' : 'feriado',
        detalheFeriado: f,
        descricao: `${f.nome} (${f.fundamentoLegal})`
      };
    }

    return {
      diaUtil: true,
      descricao: 'Dia útil forense de expediente normal'
    };
  }

  private statusDeAnalise(
    analise: ReturnType<MotorPrazoZero['verificarDiaUtil']>,
    parcialProtraido = false
  ): ItemMemoriaCalculo['status'] {
    if (analise.motivoNaoUtil === 'fim_de_semana') return 'fim_de_semana';
    if (analise.motivoNaoUtil === 'recesso_forense' || analise.prazoSuspenso) return 'recesso_forense';
    if (parcialProtraido || analise.motivoNaoUtil === 'expediente_parcial') return 'expediente_parcial';
    return 'feriado';
  }

  private ehPontoFacultativoAnalise(analise: ReturnType<MotorPrazoZero['verificarDiaUtil']>): boolean {
    if (analise.motivoNaoUtil === 'ponto_facultativo') return true;
    return (
      analise.motivoNaoUtil === 'expediente_parcial' &&
      /ponto facultativo/i.test(analise.detalheFeriado?.nome ?? '')
    );
  }

  private registrarAnoConsultado(
    anosConsultados: Set<number>,
    dataIso: string,
    analise: ReturnType<MotorPrazoZero['verificarDiaUtil']>
  ): void {
    if (analise.motivoNaoUtil !== 'fim_de_semana' && analise.motivoNaoUtil !== 'recesso_forense') {
      anosConsultados.add(anoDe(dataIso));
    }
  }

  private avancarAteProximoDiaUtil(
    dataIso: string,
    params: ContextoDia,
    memoria?: ItemMemoriaCalculo[],
    anosConsultados?: Set<number>,
    fundamentoPadrao = 'CPC, art. 219',
    pularPrazoSuspenso = false
  ): string {
    let iso = somarDiasIso(dataIso, 1);
    while (true) {
      const analise = this.verificarDiaUtil(iso, params);
      if (anosConsultados) {
        this.registrarAnoConsultado(anosConsultados, iso, analise);
      }
      if (analise.diaUtil && !(pularPrazoSuspenso && analise.prazoSuspenso)) {
        return iso;
      }
      if (memoria) {
        const verificacao = analise.detalheFeriado?.verificacao;
        const ehPF = this.ehPontoFacultativoAnalise(analise);
        memoria.push({
          data: iso,
          diaSemana: DIAS_SEMANA_NOMES[diaDaSemanaIso(iso)],
          diaUtil: false,
          status: this.statusDeAnalise(analise),
          descricao: `${analise.descricao} (não computado)`,
          fundamentoLegal: analise.fundamentoLegal || analise.detalheFeriado?.fundamentoLegal || fundamentoPadrao,
          diaContadoNumero: null,
          ...(verificacao ? { verificacao } : {}),
          ...(ehPF ? { pontoFacultativo: true } : {})
        });
      }
      iso = somarDiasIso(iso, 1);
    }
  }

  /**
   * Avança determinística até o próximo dia útil (com expediente, ainda que os prazos estejam suspensos)
   */
  public obterProximoDiaUtil(dataIso: string, params: ContextoDia): string {
    return this.avancarAteProximoDiaUtil(dataIso, params);
  }

  /**
   * Próximo dia útil em que o prazo corre: o primeiro dia da contagem ou o vencimento prorrogado de um prazo processual
   */
  public obterProximoDiaDePrazo(dataIso: string, params: ContextoDia): string {
    return this.avancarAteProximoDiaUtil(dataIso, params, undefined, undefined, undefined, true);
  }

  /**
   * Calcula o prazo. No modo conservador (padrão) devolve a data mais cedo e, se dias ainda
   * pendentes de conferência a alterassem, descreve a alternativa em `alternativa`.
   */
  public calcularPrazo(p: ParametrosCalculoPrazo): ResultadoCalculoPrazo {
    validarEntrada(p);
    const modo: ModoCalculo = p.modo ?? 'conservador';
    const avisos: string[] = [
      'Atos específicos do tribunal (portarias de suspensão, indisponibilidade do sistema) e feriados municipais não são considerados; ' +
        'confira o calendário do tribunal e comprove feriado local (CPC, art. 1.003, § 6º).'
    ];

    if (p.prazoEmDobro && p.regime === 'jef_dias_uteis') {
      avisos.push(
        'Prazo em dobro não aplicado: nos Juizados Especiais não há prazo diferenciado para as pessoas jurídicas de direito público, ' +
          'inclusive para recursos (Lei 10.259/2001, art. 9º; Lei 12.153/2009, art. 7º).'
      );
    } else if (p.prazoEmDobro && p.regime === 'clt_dias_uteis') {
      avisos.push(
        'Prazo em dobro aplicado. Na Justiça do Trabalho a base é o Decreto-Lei 779/1969, art. 1º, III: o dobro vale só para recurso e só para União, ' +
          'Estados, Distrito Federal, Municípios e autarquias ou fundações de direito público. Para outro ato, ou para outra parte, ' +
          'o benefício não foi verificado: desmarque a opção se não se aplicar.'
      );
    } else if (p.prazoEmDobro) {
      let aviso =
        'Prazo em dobro aplicado (CPC, arts. 180, 183 e 186). O benefício não vale quando a lei fixa, de forma expressa, ' +
        'prazo próprio para o ente (arts. 180, § 2º; 183, § 2º; 186, § 4º): confira se este é o prazo geral do CPC.';
      if (p.tipoEvento === 'disponibilizacao_dje' || p.tipoEvento === 'publicacao') {
        aviso +=
          ' O prazo em dobro só começa com a intimação pessoal, por carga, remessa ou meio eletrônico (art. 183, § 1º); ' +
          'a publicação no Diário não basta.';
      }
      avisos.push(aviso);
    }

    if (p.regime === 'cpp_dias_corridos') {
      avisos.push(
        p.excecaoSuspensaoCriminal
          ? 'Exceção do CPP, art. 798-A marcada (réu preso, Lei Maria da Penha ou medida urgente): o prazo não foi suspenso de 20/12 a 20/01.'
          : 'Prazo criminal suspenso de 20/12 a 20/01 (CPP, art. 798-A). Não se suspende em processo com réu preso, na Lei Maria da Penha ' +
            'nem em medida urgente: marque a exceção se for o caso.'
      );
      const tribunal = p.tribunalId?.toUpperCase();
      if (tribunal === 'STF' || tribunal === 'STJ') {
        avisos.push(
          `No ${tribunal}, as férias coletivas (21 a 31 de janeiro e 2 a 31 de julho) não suspendem prazos criminais: valem o CPP, art. 798, caput e § 3º ` +
            '(Portarias STJ/GP 584/2022 e 280/2023; comunicado do STF sobre a Portaria GDG 218/2024).'
        );
      }
    }

    if (p.litisconsortesComAdvogadosDistintos) {
      avisos.push(
        'Litisconsortes com advogados de escritórios distintos: o prazo em dobro do art. 229 do CPC não foi aplicado. ' +
          'Ele não vale em autos eletrônicos (§ 2º) e cessa se, havendo só dois réus, apenas um deles apresenta defesa (§ 1º).'
      );
    }

    const tribunalChave = p.tribunalId?.toUpperCase();
    if (tribunalChave && TRIBUNAIS_MULTIESTADUAIS[tribunalChave]) {
      const ufsJurisdicao = TRIBUNAIS_MULTIESTADUAIS[tribunalChave];
      const ufSede = TRIBUNAIS_BRASIL[tribunalChave]?.uf;
      if (tribunalChave.startsWith('TRF')) {
        avisos.push(
          `${tribunalChave} abrange múltiplos estados (${ufsJurisdicao.join(', ')}). A Justiça Federal segue a Lei 5.010/1966, art. 62 ` +
            '(sem aplicação automática de feriados estaduais, salvo os que o calendário do próprio tribunal traz para a sede); confira se eles valem ' +
            'na seção ou subseção judiciária do processo e se há suspensões locais.'
        );
      } else {
        avisos.push(
          p.uf
            ? `${tribunalChave} abrange múltiplos estados (${ufsJurisdicao.join(', ')}); considerados os feriados estaduais da UF informada (${p.uf.toUpperCase()}).`
            : `${tribunalChave} abrange múltiplos estados (${ufsJurisdicao.join(', ')}); sem UF informada, foi considerada a UF da sede (${ufSede}). Informe a UF se o processo tramitar em outro estado da região.`
        );
      }
    }

    const { resultado: principal, anosConsultados } = this.executar(p, modo === 'completo');
    let alternativa: AlternativaPrazo | undefined;

    if (modo === 'conservador') {
      const { resultado: completo } = this.executar(p, true);
      if (completo.dataVencimentoFinal !== principal.dataVencimentoFinal) {
        let recessoJaListado = false;
        const pontosFacultativos = principal.memoriaCalculo
          .filter(i => i.pontoFacultativoContado)
          .map(i => ({
            data: i.data,
            nome: i.descricao.replace(/^.*? — ponto facultativo contado no meio do prazo: /, '').replace(` (${i.fundamentoLegal})`, ''),
            fundamentoLegal: i.fundamentoLegal,
            pontoFacultativo: true as const
          }));
        const pendentes = completo.memoriaCalculo
          .filter(i => {
            if (i.verificacao !== 'pendente') return false;
            if (i.status === 'recesso_forense') {
              if (recessoJaListado) return false;
              recessoJaListado = true;
              return true;
            }
            return i.status === 'feriado' || i.status === 'expediente_parcial' || i.status === 'termo_final';
          })
          .map(i => {
            if (i.status === 'termo_final') {
              const f = this.obterFeriados(anoDe(i.data), completo.uf, p.tribunalId).get(i.data);
              if (f) {
                return {
                  data: i.data,
                  nome: f.nome,
                  fundamentoLegal: f.fundamentoLegal
                };
              }
            }
            return {
              data: i.data,
              nome: i.descricao.replace(/ \(não computado\)$/, '').replace(` (${i.fundamentoLegal})`, ''),
              fundamentoLegal: i.fundamentoLegal
            };
          });
        const eventosPendentes = [...pendentes, ...pontosFacultativos].sort((a, b) => a.data.localeCompare(b.data));
        const soPontoFacultativo = pendentes.length === 0 && pontosFacultativos.length > 0;
        alternativa = {
          dataVencimentoFinal: completo.dataVencimentoFinal,
          descricao: soPontoFacultativo
            ? `Ponto facultativo no meio do prazo foi contado como dia útil. Se o tribunal o tratar como dia sem expediente, o vencimento passa para ${completo.dataVencimentoFinal}.`
            : `Se algum dia do período (ou ponto facultativo contado no meio do prazo) for tratado como dia sem expediente neste tribunal, o vencimento passa para ${completo.dataVencimentoFinal}.`,
          eventosPendentes
        };
        avisos.push(
          `Exibida a data mais cedo (modo conservador). ${alternativa.descricao} Confirme no ato do tribunal antes de contar com a data posterior.`
        );
      }
    }

    const certidao = alternativa
      ? `${principal.certidaoAuditavel}\n• Atenção: ${alternativa.descricao}`
      : principal.certidaoAuditavel;

    const anoInicio = anoDe(principal.dataPublicacao);
    const anoFim = anoDe(principal.dataVencimentoFinal);
    for (let a = anoInicio; a <= anoFim; a++) {
      anosConsultados.add(a);
    }
    const anosPercorridos = [...anosConsultados].sort((a, b) => a - b);
    const cobertura = tribunalChave ? CALENDARIO_VERIFICADO[tribunalChave] : undefined;
    // Ato que só alcança parte do ano (ex.: STF, até setembro de 2027): o selo vale enquanto o vencimento estiver dentro do período lido.
    const passaDoPeriodoLido = !!cobertura?.ate && principal.dataVencimentoFinal > cobertura.ate;
    const anosCobertos = !!cobertura && anosPercorridos.every(a => cobertura.anos.includes(a));
    const calendarioVerificado = anosCobertos && !passaDoPeriodoLido;
    const br = (iso: string) => iso.split('-').reverse().join('/');
    if (cobertura?.ate && passaDoPeriodoLido && cobertura.anos.includes(anosPercorridos[0])) {
      avisos.push(
        `O calendário de ${p.tribunalId} foi conferido só até ${br(cobertura.ate)}; este cálculo vai até ${br(principal.dataVencimentoFinal)}. ` +
          'Pontos facultativos e portarias posteriores não estão carregados.'
      );
    } else if (cobertura && !calendarioVerificado) {
      const menorAno = anosPercorridos[0];
      const maiorAno = anosPercorridos[anosPercorridos.length - 1];
      avisos.push(
        `O calendário de ${p.tribunalId} foi conferido apenas para ${cobertura.anos.join(', ')}${cobertura.ate ? ` (só até ${br(cobertura.ate)})` : ''}; este cálculo percorre ${menorAno === maiorAno ? menorAno : `${menorAno} a ${maiorAno}`}. ` +
          'Pontos facultativos e portarias dos demais anos não estão carregados.'
      );
    }

    return {
      ...principal,
      certidaoAuditavel: certidao,
      modo,
      calendarioVerificado,
      avisos,
      alternativa,
      ...(calendarioVerificado ? { fontesCalendario: cobertura!.fontes } : {})
    };
  }

  /**
   * Executa a contagem com rigor processual canônico
   */
  private executar(
    p: ParametrosCalculoPrazo,
    incluirPendentes: boolean
  ): {
    resultado: Omit<ResultadoCalculoPrazo, 'modo' | 'calendarioVerificado' | 'avisos' | 'alternativa'>;
    anosConsultados: Set<number>;
  } {
    const regime = p.regime || 'cpc_dias_uteis';
    // A suspensão de 20/12 a 20/01 vale em todos os órgãos do Judiciário, inclusive no JEF (Res. CNJ 244/2016, art. 3º).
    // No CPP ela segue o art. 798-A, com as exceções de réu preso, Maria da Penha e medida urgente.
    const suspensaoRecesso =
      p.suspensaoRecesso ?? (regime !== 'cpp_dias_corridos' || !p.excecaoSuspensaoCriminal);
    const multiplicador = p.prazoEmDobro && regime !== 'jef_dias_uteis' ? 2 : 1;
    const diasPrazoEfetivo = p.diasPrazo * multiplicador;
    const anosConsultados = new Set<number>();

    // Resolver UF a partir do Tribunal se não informada
    const tribunalChave = p.tribunalId?.toUpperCase();
    let uf = p.uf;
    if (!uf && tribunalChave && TRIBUNAIS_BRASIL[tribunalChave]?.uf) {
      uf = TRIBUNAIS_BRASIL[tribunalChave].uf;
    }

    const contextConfig: ContextoDia = { uf, tribunalId: p.tribunalId, regime, suspensaoRecesso, incluirPendentes };
    const memoria: ItemMemoriaCalculo[] = [];

    let dataDisponibilizacao: string | undefined = undefined;
    let dataPublicacao = p.dataEvento;

    // Etapa 1: Resolução de Disponibilização e Publicação
    const viaPortal = p.tipoEvento === 'intimacao_portal';
    if (p.tipoEvento === 'disponibilizacao_dje' || viaPortal) {
      dataDisponibilizacao = p.dataEvento;
      memoria.push({
        data: dataDisponibilizacao,
        diaSemana: DIAS_SEMANA_NOMES[diaDaSemanaIso(dataDisponibilizacao)],
        diaUtil: this.verificarDiaUtil(dataDisponibilizacao, contextConfig).diaUtil,
        status: 'disponibilizacao',
        descricao: viaPortal
          ? 'Consulta ao teor da intimação eletrônica (ou término dos 10 dias para a consulta)'
          : 'Disponibilização da intimação no Diário de Justiça eletrônico (DJe/DJEN)',
        fundamentoLegal: viaPortal
          ? 'Lei 11.419/2006, art. 5º, §§ 1º a 3º'
          : 'CPC, art. 224, § 2º e Resolução CNJ nº 455/2022',
        diaContadoNumero: null
      });

      // A publicação ocorre no 1º dia útil seguinte
      dataPublicacao = this.avancarAteProximoDiaUtil(
        dataDisponibilizacao,
        contextConfig,
        memoria,
        anosConsultados,
        viaPortal ? 'Lei 11.419/2006, art. 5º, §§ 1º a 3º' : 'CPC, art. 224, § 2º e Resolução CNJ nº 455/2022'
      );
      memoria.push({
        data: dataPublicacao,
        diaSemana: DIAS_SEMANA_NOMES[diaDaSemanaIso(dataPublicacao)],
        diaUtil: true,
        status: 'publicacao',
        descricao: viaPortal ? 'Dia do começo do prazo (dia útil seguinte à consulta)' : 'Data considerada de publicação oficial do ato',
        fundamentoLegal: viaPortal
          ? 'CPC, art. 231, V (dia útil seguinte à consulta); o dia do começo é excluído (art. 224, caput)'
          : 'CPC, art. 224, § 2º (1º dia útil seguinte à disponibilização)',
        diaContadoNumero: null
      });
    } else {
      memoria.push({
        data: dataPublicacao,
        diaSemana: DIAS_SEMANA_NOMES[diaDaSemanaIso(dataPublicacao)],
        diaUtil: this.verificarDiaUtil(dataPublicacao, contextConfig).diaUtil,
        status: 'publicacao',
        descricao: 'Dia do começo do prazo (comunicação do ato)',
        fundamentoLegal: 'CPC, art. 231',
        diaContadoNumero: null
      });
    }

    // Etapa 2: Determinação do Termo Inicial da Contagem (CPC, art. 224, § 3º)
    // "excluindo o dia do começo e incluindo o do vencimento"
    // No CPP a contagem é em dias corridos e começa no dia seguinte (art. 798, § 1º): o termo inicial sai da própria contagem, mais abaixo
    let dataTermoInicial =
      regime === 'cpp_dias_corridos' ? dataPublicacao : this.obterProximoDiaDePrazo(dataPublicacao, contextConfig);

    // Etapa 3: Iteração determinística dia a dia
    let cursor = somarDiasIso(dataPublicacao, 1);
    let diasContados = 0;
    let dataFinalVencimento = '';
    let foiProrrogadoTermoFinal = false;
    let motivoProrrogacao: string | undefined = undefined;

    while (diasContados < diasPrazoEfetivo) {
      const dataIso = cursor;
      const diaSemana = DIAS_SEMANA_NOMES[diaDaSemanaIso(cursor)];
      const analise = this.verificarDiaUtil(dataIso, contextConfig);
      this.registrarAnoConsultado(anosConsultados, dataIso, analise);
      const verificacao: FeriadoLegal['verificacao'] | undefined = analise.detalheFeriado?.verificacao;

      if (regime !== 'cpp_dias_corridos') {
        // Expediente parcial só protrai o dia do começo e o do vencimento (CPC, art. 224, § 1º);
        // no meio do prazo o dia é contado normalmente.
        const parcial = analise.motivoNaoUtil === 'expediente_parcial';
        const ehDiaDoComeco = diasContados === 0;
        const ehDiaDoVencimento = diasContados + 1 === diasPrazoEfetivo;
        const parcialProtraido = parcial && (ehDiaDoComeco || ehDiaDoVencimento);
        // Ponto facultativo (STF e STJ): prorroga o início e o fim; no meio, o modo conservador conta o dia (data mais cedo) e a alternativa não conta
        const pontoFacultativoMeio = analise.motivoNaoUtil === 'ponto_facultativo' && !incluirPendentes && !ehDiaDoComeco && !ehDiaDoVencimento;
        const contaComoUtil = !analise.prazoSuspenso && (analise.diaUtil || (parcial && !parcialProtraido) || pontoFacultativoMeio);

        if (contaComoUtil) {
          diasContados++;
          const ehUltimo = diasContados === diasPrazoEfetivo;
          memoria.push({
            data: dataIso,
            diaSemana,
            diaUtil: true,
            status: ehUltimo ? 'termo_final' : 'contagem_dia_util',
            descricao: (ehUltimo
              ? `Termo Ad Quem alcançado (${diasContados}º dia útil)`
              : `${diasContados}º dia útil computado no prazo`) +
              (parcial ? ` — expediente parcial: ${analise.detalheFeriado!.nome}` : '') +
              (pontoFacultativoMeio ? ` — ponto facultativo contado no meio do prazo: ${analise.detalheFeriado!.nome}` : ''),
            fundamentoLegal: parcial || pontoFacultativoMeio
              ? analise.detalheFeriado!.fundamentoLegal
              : regime === 'cpc_dias_uteis' ? 'CPC, art. 219' : regime === 'clt_dias_uteis' ? 'CLT, art. 775' : 'Lei 9.099/1995, art. 12-A',
            diaContadoNumero: diasContados,
            ...(parcial || pontoFacultativoMeio ? { verificacao } : {}),
            ...(pontoFacultativoMeio ? { pontoFacultativoContado: true } : {})
          });
          if (ehUltimo) {
            dataFinalVencimento = dataIso;
            break;
          }
        } else {
          if (parcialProtraido && ehDiaDoVencimento && !ehDiaDoComeco) {
            foiProrrogadoTermoFinal = true;
            motivoProrrogacao = `Vencimento protraído por expediente parcial (${analise.detalheFeriado!.nome}), CPC, art. 224, § 1º`;
          }
          const ehPF = this.ehPontoFacultativoAnalise(analise);
          memoria.push({
            data: dataIso,
            diaSemana,
            diaUtil: false,
            status: this.statusDeAnalise(analise, parcialProtraido),
            descricao: `${analise.descricao} (não computado)`,
            fundamentoLegal: analise.fundamentoLegal || analise.detalheFeriado?.fundamentoLegal || 'CPC, art. 219',
            diaContadoNumero: null,
            ...(verificacao ? { verificacao } : {}),
            ...(ehPF ? { pontoFacultativo: true } : {})
          });
        }
      } else {
        // CPP (Dias corridos). A suspensão de 20/12 a 20/01 (art. 798-A) não conta dias.
        // (a suspensão vale também para sábados e domingos da janela, que verificarDiaUtil classifica antes como fim de semana)
        const suspensao = suspensaoRecesso ? suspensaoDePrazos(dataIso, p.tribunalId, regime) : undefined;
        if (suspensao?.suspenso) {
          memoria.push({
            data: dataIso,
            diaSemana,
            diaUtil: false,
            status: 'recesso_forense',
            descricao: `${suspensao.descricao} (${suspensao.fundamentoLegal}) (não computado)`,
            fundamentoLegal: suspensao.fundamentoLegal,
            diaContadoNumero: null
          });
          cursor = somarDiasIso(cursor, 1);
          continue;
        }
        if (analise.prazoSuspenso) {
          memoria.push({
            data: dataIso,
            diaSemana,
            diaUtil: false,
            status: this.statusDeAnalise(analise),
            descricao: `${analise.descricao} (não computado)`,
            fundamentoLegal: analise.detalheFeriado!.fundamentoLegal,
            diaContadoNumero: null,
            verificacao
          });
          cursor = somarDiasIso(cursor, 1);
          continue;
        }
        diasContados++;
        const ehUltimo = diasContados === diasPrazoEfetivo;
        const ehPFPenal = !analise.diaUtil && this.ehPontoFacultativoAnalise(analise);
        memoria.push({
          data: dataIso,
          diaSemana,
          diaUtil: analise.diaUtil,
          status: ehUltimo ? 'termo_final' : 'contagem_dia_corrido',
          descricao: ehUltimo
            ? `Último dia do prazo processual penal (${diasContados}º dia corrido)`
            : `${diasContados}º dia corrido computado`,
          fundamentoLegal: 'CPP, art. 798, caput',
          diaContadoNumero: diasContados,
          ...(verificacao ? { verificacao } : {}),
          ...(ehPFPenal ? { pontoFacultativo: true } : {})
        });

        if (ehUltimo) {
          // No CPP, se o dia do vencimento cair em dia não útil, prorroga-se para o primeiro dia útil seguinte (§ 3º do art. 798)
          if (!analise.diaUtil) {
            foiProrrogadoTermoFinal = true;
            motivoProrrogacao = `Vencimento em dia não útil (${analise.descricao}) prorrogado nos termos do CPP, art. 798, § 3º`;
            const proxUtil = this.avancarAteProximoDiaUtil(dataIso, contextConfig, memoria, anosConsultados, 'CPP, art. 798, § 3º', true);
            dataFinalVencimento = proxUtil;
            memoria.push({
              data: proxUtil,
              diaSemana: DIAS_SEMANA_NOMES[diaDaSemanaIso(proxUtil)],
              diaUtil: true,
              status: 'vencimento_prorrogado',
              descricao: `Prorrogação do vencimento final: ${motivoProrrogacao}`,
              fundamentoLegal: 'CPP, art. 798, § 3º',
              diaContadoNumero: diasContados
            });
          } else {
            dataFinalVencimento = dataIso;
          }
          break;
        }
      }

      cursor = somarDiasIso(cursor, 1);
    }

    if (regime === 'cpp_dias_corridos') dataTermoInicial = memoria.find(i => i.diaContadoNumero === 1)?.data ?? dataTermoInicial;
    const diasCorridosTotais = diferencaDiasIso(p.dataEvento, dataFinalVencimento);

    // Certidão Textual Auditável Formatada
    const tribunalNome = p.tribunalId ? (TRIBUNAIS_BRASIL[tribunalChave!]?.nome || p.tribunalId) : 'Poder Judiciário';
    const certidao = [
      `MEMÓRIA DESCRITIVA DE CÁLCULO DE TEMPESTIVIDADE FORENSE`,
      `Plataforma: Ratione — Módulo PrazoZero (Motor Determinístico)`,
      `Órgão Judiciário: ${tribunalNome} ${uf ? `(UF: ${uf})` : ''}`,
      `Ato Processual: ${p.nomeAto || 'Prazo em dias'} (${diasPrazoEfetivo} dias ${regime === 'cpp_dias_corridos' ? 'corridos' : 'úteis'}${multiplicador > 1 ? ' - Prazo em Dobro' : ''})`,
      dataDisponibilizacao ? `• Disponibilização (DJe): ${dataDisponibilizacao} (CPC, art. 224, § 2º)` : '',
      `• Publicação Oficial: ${dataPublicacao}`,
      `• Termo Inicial da Contagem: ${dataTermoInicial} (${regime === 'cpp_dias_corridos' ? 'CPP, art. 798, § 1º' : 'CPC, art. 224, § 3º'})`,
      `• TERMO AD QUEM (VENCIMENTO FINAL): ${dataFinalVencimento}`,
      `• Total de dias corridos transcorridos: ${diasCorridosTotais} dias`,
      foiProrrogadoTermoFinal ? `• Observação de Prorrogação: ${motivoProrrogacao}` : '',
      `Fundamentação Legal: ${regime === 'cpc_dias_uteis' ? 'CPC/2015, arts. 219, 220 e 224' : regime === 'clt_dias_uteis' ? 'CLT, arts. 775 e 775-A' : regime === 'jef_dias_uteis' ? 'Lei 9.099/1995, art. 12-A (dias úteis); CPC, art. 220 e Res. CNJ 244/2016, art. 3º (suspensão de 20/12 a 20/01)' : 'CPP, arts. 798 e 798-A'}.`
    ].filter(Boolean).join('\n');

    return {
      resultado: {
        dataEvento: p.dataEvento,
        tipoEvento: p.tipoEvento,
        dataDisponibilizacao,
        dataPublicacao,
        dataTermoInicial,
        dataVencimentoFinal: dataFinalVencimento,
        diasTotaisComputados: diasPrazoEfetivo,
        diasCorridosTotais,
        regime,
        tribunal: p.tribunalId,
        uf,
        foiProrrogadoTermoFinal,
        motivoProrrogacao,
        memoriaCalculo: memoria,
        certidaoAuditavel: certidao
      },
      anosConsultados
    };
  }
}
