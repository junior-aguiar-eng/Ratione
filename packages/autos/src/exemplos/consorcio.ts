import { validarCaso, type CasoAutosV1 } from '../caso';

// Cada linha é uma peça inventada. Após o título do marco vêm os trechos na ordem de leitura.
type Peca = [volume: number, data: string, titulo: string, ...trechos: string[]];
const pecas: Peca[] = [
  [1, '2024-01-08', 'Petição inicial',
    'A consorciada pede a entrega da carta contemplada.', 'O crédito solicitado é de R$ 50.000,00.',
    'Pede também reparação de R$ 3.000,00 pela demora.'],
  [1, '2024-01-12', 'Juntada do contrato',
    'O grupo admite aquisição de veículo utilitário.', 'A proposta deve indicar o fornecedor.'],
  [1, '2024-01-25', 'Contestação',
    'A administradora pede a rejeição dos pedidos.', 'Afirma que faltou a indicação do veículo.'],
  [1, '2024-02-02', 'Ata de audiência',
    'A tentativa de acordo terminou sem proposta comum.', 'O Ministério Público esteve presente.',
    'A ata registra apenas as falas das partes.'],
  [1, '2024-02-09', 'Réplica',
    'A autora informa que procurou três lojas.', 'Sustenta que precisa da carta para fechar negócio.'],
  [1, '2024-02-14', 'Parecer sobre a instrução',
    'Em peça própria, o Ministério Público opina pela juntada do regulamento.',
    'O parecer se limita à instrução.'],
  [1, '2024-02-19', 'Sentença',
    'O juízo determina a entrega da carta no valor de R$ 50.000,00.',
    'Fixa a reparação em R$ 3.000,00.', 'O registro da contemplação fundamenta a ordem de entrega.'],
  [1, '2024-02-26', 'Publicação da sentença',
    'O extrato reproduz os dois capítulos da sentença.', 'A publicação identifica a ação principal.'],
  [1, '2024-04-03', 'Suspensão da ação',
    'O juízo suspende o andamento da ação principal.', 'A execução tramitará em volume próprio.'],

  [2, '2024-04-04', 'Início do cumprimento',
    'A autora requer a efetivação do crédito da carta.', 'Requer o depósito da reparação.',
    'Indica a sentença como título dos dois pedidos.'],
  [2, '2024-04-09', 'Ordem para comprovar cumprimento',
    'A administradora deverá apresentar os comprovantes.', 'O juízo pede a identificação de cada parcela.'],
  [2, '2024-04-17', 'Resposta da administradora',
    'A executada afirma que a credora não escolheu o bem.', 'Pede a extinção quanto à carta.',
    'Atribui a demora à falta de uma proposta.'],
  [2, '2024-04-22', 'Orçamento apresentado pela credora',
    'A resposta inclui orçamento para um utilitário azul.', 'O preço indicado vale por trinta dias.'],
  [2, '2024-04-24', 'Guias de depósito',
    'A guia da carta indica R$ 49.875,00.', 'A guia da reparação indica R$ 3.125,00.',
    'O resumo do depósito informa R$ 53.000,00.'],
  [2, '2024-04-30', 'Pedido de levantamento',
    'A credora pede autorização para levantar a parcela da reparação.',
    'Ressalva a discussão sobre o crédito restante.'],
  [2, '2024-05-06', 'Autorização de levantamento',
    'O juízo autoriza o levantamento da parcela incontroversa.', 'A ordem segue ao setor de expedição.'],
  [2, '2024-05-13', 'Extinção parcial',
    'O juízo extingue o cumprimento quanto à entrega específica.',
    'Considera vencida a proposta de compra.', 'Reserva a conferência da reparação.'],
  [2, '2024-05-20', 'Arquivamento do volume',
    'A secretaria registra o arquivamento do cumprimento.', 'A anotação se limita a este volume.'],

  [3, '2024-05-21', 'Embargos à execução',
    'A administradora pede o reconhecimento de quitação integral.',
    'Invoca a soma das duas guias.', 'Junta novamente o orçamento da credora.'],
  [3, '2024-05-24', 'Impugnação aos embargos',
    'A credora contesta a divisão dos depósitos.', 'Sustenta que ainda não recebeu a carta.'],
  [3, '2024-05-28', 'Pedido subsidiário',
    'A embargada requer a conversão do crédito em dinheiro.', 'Alega que a oferta do veículo expirou.'],
  [3, '2024-06-04', 'Informação da secretaria',
    'A secretaria localizou as duas guias.', 'Não encontrou planilha discriminada no incidente.'],
  [3, '2024-06-12', 'Sentença dos embargos',
    'O juízo afasta a quitação integral.', 'Indefere a conversão nesta fase.',
    'A soma depositada não esclarece a destinação de cada parcela.'],
  [3, '2024-06-17', 'Registro de publicação',
    'A sentença dos embargos foi publicada em separado.', 'O extrato menciona o pedido subsidiário.'],

  [4, '2024-06-18', 'Recurso do cumprimento',
    'A consorciada pede o afastamento da extinção parcial.', 'Insiste na entrega do crédito.'],
  [4, '2024-06-24', 'Contrarrazões no cumprimento',
    'A administradora defende a manutenção da decisão.', 'Refere a validade limitada da oferta.'],
  [4, '2024-07-02', 'Acórdão sobre a entrega',
    'A primeira turma mantém a extinção parcial da entrega específica.',
    'O orçamento estava vencido na data da decisão.', 'O colegiado não examina a conversão em dinheiro.'],
  [4, '2024-07-05', 'Publicação do primeiro acórdão',
    'A ementa identifica o cumprimento como origem.', 'O extrato registra votação unânime.'],

  [5, '2024-07-08', 'Recurso dos embargos',
    'A credora pede a reforma do capítulo que negou a conversão.', 'Invoca a perda da oportunidade de compra.'],
  [5, '2024-07-11', 'Resposta ao segundo recurso',
    'A administradora cita o acórdão do cumprimento.', 'Alega que a extinção abrange todo o crédito.'],
  [5, '2024-07-19', 'Acórdão sobre a conversão',
    'A segunda turma admite a conversão em dinheiro.', 'A perda da oferta inviabiliza a compra nas condições originais.',
    'O valor residual depende do abatimento dos depósitos.'],
  [5, '2024-07-23', 'Publicação do segundo acórdão',
    'A publicação identifica o recurso dos embargos.', 'O resumo destaca a necessidade de apuração.'],
  [5, '2024-07-29', 'Petição de esclarecimento dos cálculos',
    'A credora requer a apresentação de memória de cálculo.', 'Aponta diferença de R$ 125,00 em cada rubrica.'],
  [5, '2024-08-02', 'Recurso extraordinário',
    'A administradora requer o processamento do extraordinário.', 'Discute o alcance da ordem de conversão.',
    'Transcreve passagem do voto no recurso do cumprimento.'],

  [6, '2024-08-05', 'Embargos de declaração',
    'A administradora pede esclarecimento sobre os abatimentos.', 'Questiona a rubrica da reparação.'],
  [6, '2024-08-12', 'Julgamento dos aclaratórios',
    'A segunda turma esclarece que o abatimento exige discriminação.',
    'Mantém a conversão do crédito.', 'A conferência deve separar reparação e carta.'],
  [6, '2024-08-16', 'Baixa dos aclaratórios',
    'A secretaria anota a baixa dos embargos de declaração.', 'A resposta é remetida ao recurso dos embargos.'],

  [5, '2024-08-22', 'Inadmissão do extraordinário',
    'O colegiado de origem registra a inadmissão do extraordinário.', 'A decisão aponta necessidade de rever as provas.'],
  [7, '2024-08-27', 'Agravo interno',
    'A administradora pede nova apreciação da inadmissão.', 'Sustenta que discute apenas o alcance do julgado.'],
  [7, '2024-09-02', 'Resposta ao agravo',
    'A credora defende a manutenção da inadmissão.', 'Aponta controvérsia sobre os depósitos.',
    'Reitera a ausência de comprovante de entrega.'],
  [7, '2024-09-06', 'Conclusão do agravo',
    'O agravo segue para exame do colegiado.', 'A certidão registra a chegada das contrarrazões.'],

  [8, '2024-09-10', 'Reclamação',
    'A administradora relata divergência entre os acórdãos.', 'Apresenta cópias dos dois dispositivos.'],
  [8, '2024-09-13', 'Requisição de informações',
    'A relatoria solicita informações sobre a conversão.', 'Pede o histórico das decisões conexas.'],
  [8, '2024-09-19', 'Informações recebidas',
    'A secretaria informa a existência do agravo interno.', 'A relatoria recebe cópia dos aclaratórios.'],
  [5, '2024-09-23', 'Abertura de vista',
    'A segunda turma abre vista para manifestação sobre os depósitos.',
    'A secretaria registra a expedição da intimação.']
];

const volumes = [
  'Ação principal', 'Cumprimento', 'Embargos à execução', 'Recurso do cumprimento',
  'Recurso dos embargos', 'Embargos de declaração', 'Agravo interno sobre a inadmissão do extraordinário',
  'Reclamação'
];
const pais = [0, 1, 2, 2, 3, 5, 5, 5];
const estados: Record<number, string> = {
  9: 'suspensa', 18: 'arquivado', 24: 'sentença publicada', 28: 'acórdão publicado',
  32: 'acórdão publicado', 37: 'baixado', 38: 'extraordinário inadmitido', 41: 'concluso',
  44: 'informações recebidas', 45: 'vista aberta'
};

function fonte(n: number, pagina = 1) {
  return { excertos: ['e' + n + '-' + pagina] };
}

function registro(n: number, texto: string, pagina = 1) {
  const [volume, data] = pecas[n - 1];
  return { feitoId: 'v' + volume, data, texto, origem: 'curado' as const, apoio: fonte(n, pagina) };
}

function pedido(id: string, autorId: string, n: number, pagina = 1) {
  const [, , , ...paginas] = pecas[n - 1];
  return { id, autorId, ...registro(n, paginas[pagina - 1], pagina) };
}

function decisao(n: number, autorId: string, fundamento: string, efeito: string,
  alcances: [string, string][]) {
  return {
    id: 'dec' + n, autorId, ...registro(n, pecas[n - 1][3]), fundamento, efeito,
    apoio: { excertos: pecas[n - 1].slice(3).map((_, i) => fonte(n, i + 1).excertos[0]) },
    pedidos: alcances.map(([pedidoId, alcance]) => ({ pedidoId, alcance }))
  };
}

function lacuna(id: string, feitoId: string, falta: string, impacto: string) {
  return { id, feitoId, falta, impacto };
}

export function exemploConsorcio(): CasoAutosV1 {
  const c = validarCaso({ id: 'consorcio', titulo: 'Consórcio de veículo · caso simulado', versao: 1 });
  volumes.forEach((titulo, i) => {
    const id = 'v' + (i + 1);
    const recurso = [4, 5, 6, 7].includes(i + 1);
    c.feitos.push({
      id, titulo, externo: 'SIM-0' + (i + 1), tipo: recurso ? 'recurso' : i ? 'incidente' : 'principal'
    });
    if (pais[i]) c.relacoes.push({
      id: 'origem-' + id, de: id, para: 'v' + pais[i], tipo: recurso ? 'recurso' : 'origem'
    });
  });
  c.relacoes.push({ id: 'citacao', de: 'v5', para: 'v4', tipo: 'remissao' });
  pecas.forEach(([volume, , titulo, ...paginas], i) => {
    const n = i + 1;
    const documentoId = 'doc' + n;
    const feitos = n === 13 ? ['v2', 'v3'] : ['v' + volume];
    c.documentos.push({ id: documentoId, versao: 1, feitos, paginas });
    const excertos = paginas.map((trecho, j) => {
      const id = 'e' + n + '-' + (j + 1);
      c.excertos.push({ id, casoId: c.id, documentoId, versao: 1, pagina: j + 1, trecho });
      return id;
    });
    c.marcos.push({
      id: 'm' + n, ...registro(n, titulo), apoio: { excertos }, estado: estados[n],
      pendencia: n === 45 ? 'Aguardar manifestação sobre os depósitos e conferir ciência' : undefined
    });
  });
  c.participantes = [
    { id: 'autora', papel: 'Consorciada', apoio: fonte(1) },
    { id: 're', papel: 'Administradora', apoio: fonte(3) },
    { id: 'mp', papel: 'Ministério Público', apoio: fonte(4, 2) },
    { id: 'juizo', papel: 'Juízo de origem', apoio: fonte(7) },
    { id: 't1', papel: 'Primeira turma', apoio: fonte(27) },
    { id: 't2', papel: 'Segunda turma', apoio: fonte(31) }
  ];
  c.pedidos = [
    pedido('p1', 'autora', 1), pedido('p2', 'autora', 1, 3), pedido('p3', 're', 3),
    pedido('p4', 'autora', 10), pedido('p5', 'autora', 10, 2), pedido('p6', 're', 12, 2),
    pedido('p7', 'autora', 15), pedido('p8', 're', 19), pedido('p9', 'autora', 21),
    pedido('p10', 'autora', 25), pedido('p11', 'autora', 29), pedido('p12', 're', 34),
    pedido('p13', 're', 35)
  ];
  c.pronunciamentos = [
    decisao(7, 'juizo', 'Contemplação registrada', 'Entrega da carta e reparação',
      [['p1', 'Entrega'], ['p2', 'Reparação'], ['p3', 'Rejeição da defesa']]),
    decisao(16, 'juizo', 'Parcela incontroversa', 'Autorização para levantar',
      [['p7', 'Somente a parcela incontroversa']]),
    decisao(17, 'juizo', 'Vencimento da proposta', 'Extinção limitada à entrega',
      [['p4', 'Entrega específica'], ['p5', 'Conferência reservada'], ['p6', 'Parcial']]),
    decisao(23, 'juizo', 'Destinação dos depósitos incerta', 'Quitação integral afastada',
      [['p8', 'Quitação recusada'], ['p9', 'Conversão indeferida nesta fase']]),
    decisao(27, 't1', 'Orçamento vencido', 'Mantém a extinção parcial',
      [['p4', 'Entrega específica'], ['p10', 'Extinção mantida']]),
    decisao(31, 't2', 'Compra inviável nas condições originais', 'Apuração de saldo após abatimentos',
      [['p4', 'Equivalente em dinheiro'], ['p9', 'Conversão admitida'], ['p11', 'Reforma quanto à conversão']]),
    decisao(36, 't2', 'Necessidade de discriminar depósitos', 'Mantém a conversão',
      [['p13', 'Esclarece o abatimento']]),
    decisao(38, 't2', 'Reexame de provas', 'Extraordinário inadmitido', [['p12', 'Inadmissão']])
  ];
  c.questoes = [
    { id: 'q1', ...registro(12, 'Houve indicação do bem antes do vencimento da proposta?') },
    { id: 'q2', ...registro(27, 'A extinção alcança o equivalente em dinheiro?', 3) },
    { id: 'q3', ...registro(31, 'Quais depósitos devem ser abatidos?', 3) },
    { id: 'q4', ...registro(33, 'Como explicar a distribuição das guias?', 2) },
    { id: 'q5', ...registro(45, 'Já há prova de ciência da vista?', 2) }
  ];
  c.lacunas = [
    lacuna('l1', 'v2', 'Confirmação de escolha', 'O orçamento não demonstra aceitação.'),
    lacuna('l2', 'v2', 'Memória de cálculo', 'Não é possível explicar a diferença entre as rubricas.'),
    lacuna('l3', 'v2', 'Recibo de levantamento', 'O saque permanece sem comprovação.'),
    lacuna('l4', 'v5', 'Registro de ciência', 'A expedição não permite iniciar a contagem.'),
    lacuna('l5', 'v1', 'Regulamento do grupo', 'As condições de liberação precisam de conferência.'),
    lacuna('l6', 'v3', 'Extrato da conta judicial', 'O saldo disponível é incerto.'),
    lacuna('l7', 'v4', 'Certidão de trânsito', 'A definitividade do primeiro resultado não foi verificada.'),
    lacuna('l8', 'v5', 'Apuração do valor residual', 'O valor a converter continua indefinido.'),
    lacuna('l9', 'v7', 'Julgamento do agravo', 'O destino do extraordinário permanece em aberto.'),
    lacuna('l10', 'v8', 'Decisão na reclamação', 'Não há solução documentada da divergência.')
  ];
  c.fatos = [
    { id: 'f1', tipo: 'decisao', ...registro(7, 'Carta de crédito'),
      valor: { etapa: 'titulo', rubrica: 'carta', centavos: 5_000_000 } },
    { id: 'f2', tipo: 'decisao', ...registro(7, 'Reparação', 2),
      valor: { etapa: 'titulo', rubrica: 'reparação', centavos: 300_000 } },
    { id: 'f3', tipo: 'cumprimento', ...registro(14, 'Guia da carta'),
      valor: { etapa: 'guia', rubrica: 'carta', centavos: 4_987_500 } },
    { id: 'f4', tipo: 'cumprimento', ...registro(14, 'Guia da reparação', 2),
      valor: { etapa: 'guia', rubrica: 'reparação', centavos: 312_500 } },
    { id: 'f5', tipo: 'alegacao', autorId: 're', ...registro(12, 'A credora não escolheu o bem.') },
    { id: 'f6', tipo: 'ocorrencia', autorId: 'autora', ...registro(13, 'A credora apresentou orçamento.') },
    { id: 'f7', tipo: 'inferencia', ...registro(13, 'Escolha definitiva não confirmada.'), apoio: { lacunaId: 'l1' } },
    { id: 'f8', tipo: 'ocorrencia', ...registro(4, 'Presença do Ministério Público na audiência.', 2) },
    { id: 'f9', tipo: 'parecer', autorId: 'mp', ...registro(6, 'Juntada do regulamento sugerida.') },
    { id: 'f10', tipo: 'decisao', ...registro(16, 'Levantamento autorizado.') },
    { id: 'f11', tipo: 'inferencia', ...registro(16, 'Saque não demonstrado.'), apoio: { lacunaId: 'l3' } },
    { id: 'f12', tipo: 'ocorrencia', ...registro(45, 'Expedição da intimação.', 2) }
  ];
  return validarCaso(c);
}
