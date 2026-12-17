import { conferirConfrontos, type CasoAutosV1 } from '@ratione/autos';
import { ESQUEMAS_SIMULADOS } from '../ia/catalogo';
import { verificarAutoridades, type AcervoSimulado, type ConfrontoLido } from './autoridades';

// Respostas locais do ensaio. Cada ressalva aponta para o excerto que a motivou.
// O texto das autoridades vem de outro conjunto, independente da resposta.
function provas(...itens: [string, string][]) {
  return itens.map(([excertoId, fragilidade]) => ({ excertoId, fragilidade }));
}

export function respostaSimulada() {
  return [
    {
      questaoId: 'q1',
      teses: [
        {
          id: 'escolha-a', parteId: 'autora',
          tese: 'O orçamento identifica o veículo que a consorciada pretendia comprar.',
          argumentoContrario: 'A administradora exige uma escolha definitiva e comunicada.',
          distincao: 'Indicar um modelo e aceitar a oferta são atos diferentes.',
          provas: provas(
            ['e5-1', 'A visita às lojas consta apenas do relato da autora.'],
            ['e5-2', 'A necessidade de crédito não identifica qual bem foi escolhido.'],
            ['e13-1', 'A juntada do orçamento não comprova o envio anterior à administradora.'],
            ['e13-2', 'A validade do preço não demonstra que houve aceite dentro do prazo.'],
            ['e7-1', 'A ordem de entrega da carta não individualiza o veículo.'],
            ['e7-3', 'O registro da contemplação nada diz sobre a escolha do fornecedor.']
          ),
          autoridade: { citacao: 'Tema 91001', trecho: 'A proposta individualizada pode indicar o bem pretendido.' }
        },
        {
          id: 'escolha-b', parteId: 're',
          tese: 'Faltou comunicar à administradora uma escolha definitiva antes de vencer a oferta.',
          argumentoContrario: 'A consorciada apresentou uma proposta com o tipo e a cor do veículo.',
          distincao: 'O orçamento menciona um utilitário azul. O modelo e o aceite ainda precisam de confirmação.',
          provas: provas(
            ['e2-2', 'A cláusula menciona o fornecedor, sem registrar como comunicar a escolha.'],
            ['e3-2', 'A contestação não contém o histórico dos contatos.'],
            ['e12-1', 'A afirmação da executada precisa ser confrontada com a resposta da credora.'],
            ['e12-3', 'A causa atribuída à demora não vem acompanhada de uma cronologia.'],
            ['e17-2', 'O vencimento não esclarece se houve indicação antes da data final.'],
            ['e27-2', 'O primeiro acórdão examina a validade da oferta na data da decisão.']
          ),
          autoridade: {
            citacao: 'Tema 91002', trecho: 'A escolha depende de comunicação expressa.',
            fragilidade: 'O acervo local não permite conferir a forma de comunicação citada.'
          }
        }
      ]
    },
    {
      questaoId: 'q2',
      teses: [
        {
          id: 'alcance-a', parteId: 'autora',
          tese: 'A extinção da entrega específica preserva a discussão do equivalente em dinheiro.',
          argumentoContrario: 'A administradora sustenta que a extinção alcançou todo o crédito.',
          distincao: 'O recurso dos embargos tratou da conversão e o do cumprimento tratou da entrega.',
          provas: provas(
            ['e21-1', 'O requerimento subsidiário não basta para demonstrar o deferimento.'],
            ['e21-2', 'A expiração da oferta foi alegada pela parte interessada.'],
            ['e29-1', 'O recurso delimita a pretensão, sem resolver o valor devido.'],
            ['e31-1', 'A autorização da conversão não fixa o saldo.'],
            ['e31-2', 'A inviabilidade diz respeito às condições originais da compra.'],
            ['e36-2', 'A manutenção da conversão não esclarece o destino do agravo.']
          ),
          autoridade: {
            citacao: 'Tema 91003', trecho: 'O crédito pode subsistir em outra modalidade.',
            fragilidade: 'A versão citada foi superada no acervo simulado.'
          }
        },
        {
          id: 'alcance-b', parteId: 're',
          tese: 'O encerramento do cumprimento também impediria a conversão do crédito.',
          argumentoContrario: 'O segundo acórdão admitiu a conversão e reservou os abatimentos.',
          distincao: 'É preciso verificar se os dois julgados resolveram o mesmo pedido e com qual alcance.',
          provas: provas(
            ['e17-1', 'O comando de extinção menciona somente a entrega específica.'],
            ['e25-2', 'Insistir na entrega não demonstra renúncia ao equivalente.'],
            ['e26-1', 'A manutenção pedida nas contrarrazões não define o alcance do acórdão.'],
            ['e27-1', 'A expressão “parcial” limita a leitura de encerramento integral.'],
            ['e30-1', 'A citação do primeiro acórdão não substitui seu dispositivo.'],
            ['e30-2', 'A extensão a todo o crédito é interpretação da administradora.']
          ),
          autoridade: {
            citacao: 'Tema 91004 do TJXX', trecho: 'O encerramento também alcança o equivalente.',
            fragilidade: 'A coleção indicada não faz parte do acervo de demonstração.'
          }
        }
      ]
    },
    {
      questaoId: 'q4',
      teses: [
        {
          id: 'guias-a', parteId: 'autora',
          tese: 'Os depósitos precisam ser discriminados antes de apurar a quitação.',
          argumentoContrario: 'A administradora aponta que a soma das duas guias coincide com o título.',
          distincao: 'A soma total pode coincidir mesmo com diferença de R$ 125 em cada rubrica.',
          provas: provas(
            ['e14-1', 'O valor da primeira guia não explica a diferença a menor na carta.'],
            ['e14-2', 'O valor adicional da segunda guia não identifica a causa da diferença.'],
            ['e20-1', 'Contestar a divisão não fornece o cálculo alternativo.'],
            ['e22-2', 'A busca por planilha ficou limitada ao incidente.'],
            ['e33-1', 'Pedir a memória não demonstra que ela foi apresentada.'],
            ['e33-2', 'A diferença apontada não comprova erro de lançamento.']
          ),
          autoridade: { citacao: 'art. 10 da Lei 91005/2023', trecho: 'A soma das guias confirma a distribuição.' }
        },
        {
          id: 'guias-b', parteId: 're',
          tese: 'O total depositado justificaria reconhecer a quitação integral.',
          argumentoContrario: 'A credora questiona a destinação dos valores e pede a memória de cálculo.',
          distincao: 'Depósito, autorização de levantamento e saque precisam de comprovações próprias.',
          provas: provas(
            ['e14-3', 'O resumo da soma não identifica a distribuição por obrigação.'],
            ['e19-1', 'O reconhecimento de quitação foi pedido, sem prova de recebimento integral.'],
            ['e19-2', 'A soma não demonstra a destinação de cada parcela.'],
            ['e16-1', 'O levantamento autorizado se limita à parte incontroversa.'],
            ['e23-1', 'A sentença dos embargos afastou a quitação integral.'],
            ['e36-1', 'O esclarecimento sobre abatimentos exige discriminação dos depósitos.']
          ),
          autoridade: { citacao: 'Tema 91006', trecho: 'O total depositado é suficiente para encerrar a conferência.' }
        }
      ]
    }
  ];
}

export function acervoSimulado(): AcervoSimulado {
  const base = { tipo: 'precedente' as const, versao: 1, inicio: '2023-01-01', revisada: true, completa: true };
  const fontes: AcervoSimulado['fontes'] = [
    { ...base, id: 'sim-a', citacao: 'Tema 91001', situacao: 'vigente',
      texto: 'A proposta individualizada pode indicar o bem pretendido.' },
    { ...base, id: 'sim-c', citacao: 'Tema 91003', situacao: 'superada', fim: '2024-06-01',
      texto: 'O crédito pode subsistir em outra modalidade.' },
    { ...base, tipo: 'norma', id: 'sim-e', citacao: 'art. 10 da Lei 91005/2023', situacao: 'vigente', revisada: false,
      texto: 'A soma das guias não confirma a distribuição.' },
    { ...base, id: 'sim-f', citacao: 'Tema 91006', situacao: 'cancelada',
      texto: 'O total depositado é suficiente para encerrar a conferência.' }
  ];
  return {
    fontes, normas: ['LEI-91005-2023'],
    banco: {
      dispositivoId: async (norma, rotulo) => norma === 'LEI-91005-2023' && rotulo === 'art. 10' ? 'sim-e' : null,
      sumulas: async () => [],
      nosPorId: async ids => fontes
        .filter(f => f.tipo === 'precedente' && ids.includes('STJ-TEMA-' + f.citacao.split(' ')[1]))
        .map(f => ({ id: f.id, rotulo: f.citacao }))
    }
  };
}

export async function demonstrarConfrontos(
  caso: CasoAutosV1, acervo = acervoSimulado(), responder: () => unknown = respostaSimulada
): Promise<ConfrontoLido[]> {
  const resposta = ESQUEMAS_SIMULADOS['autos-confrontos'].parse(responder());
  const pares = conferirConfrontos(caso, resposta);
  const consultas = await verificarAutoridades(pares.flatMap(p => p.teses.map(t => t.autoridade.citacao)), acervo);
  return pares.map(p => ({
    questaoId: p.questaoId,
    teses: p.teses.map(t => ({ ...t, consulta: consultas.get(t.autoridade.citacao)! }))
  }));
}
