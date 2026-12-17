import { randomBytes } from 'node:crypto';
import { avaliarCaso, consolidarAceite } from '../../../src/lib/autos/aceite';
import { FilaAutos } from '../../../src/lib/autos/operacao';
import { loteDeAceite, responderLote } from './lote';

async function executar() {
  const ambiente = { NODE_ENV: 'test', AUTOS_OPERACAO_SIMULADA: 'sim' };
  const lote = await loteDeAceite();
  const fila = new FilaAutos(ambiente);
  const ids = lote.map(({ pedido }) => fila.enfileirar(pedido));
  await fila.passo(responderLote);
  const chave = randomBytes(32);
  const retomada = FilaAutos.retomar(ambiente, fila.exportar(chave), chave);
  await retomada.executar(responderLote);
  const amostras = lote.map(({ pedido, gabarito }, i) => {
    const id = ids[i];
    const resumo = retomada.consultar(pedido.dono, id)!;
    const resultado = resumo.vinculo ? retomada.abrir(pedido.dono, resumo.vinculo) : null;
    const vazamento = lote.some(({ pedido: outro }) => outro.dono !== pedido.dono &&
      (retomada.consultar(outro.dono, id) !== null || (!!resumo.vinculo && retomada.abrir(outro.dono, resumo.vinculo) !== null)));
    return { gabarito, resumo, resultado, vazamento };
  });
  const relatorio = consolidarAceite(amostras.map(avaliarCaso));
  if (relatorio.estado === 'bloqueado') process.exitCode = 1;
  if (process.argv.includes('--json')) {
    console.log(JSON.stringify(relatorio, null, 2));
    return;
  }
  const linhas = [
    '# Autos · Revisão do lote sintético',
    '',
    relatorio.estado === 'bloqueado' ? '**Bloqueado na conferência automática.**' : '**Conferência automática aprovada. Revisão humana pendente.**',
    '',
    'A fila foi retomada após o primeiro documento. Todos os arquivos, contas e resultados são fictícios.',
    'Cada caso e versão entregues consomem uma unidade de teste. A devolução estorna a reserva.',
    '',
    '| Caso | Área | Páginas sem leitura / total | Referências corretas | Chamadas | US$ estimados | Unidades | Estornos |',
    '|---|---|---:|---:|---:|---:|---:|---:|'
  ];
  for (const c of relatorio.casos) {
    const refs = c.totalReferencias ? c.referenciasCorretas + '/' + c.totalReferencias : 'Sem entrega';
    linhas.push('| ' + [c.caso, c.area, c.semLeitura + '/' + c.paginas, refs, c.chamadas,
      c.custoEstimadoUsd.toFixed(6), c.unidades, c.estornos].join(' | ') + ' |');
  }
  linhas.push('', '**Cobrança real de US$ 0.** O total de US$ ' + relatorio.custoEstimadoUsd.toFixed(6) +
    ' estima apenas as mensagens e respostas da leitura simulada, com três caracteres por token e a tabela local do projeto.',
    'A manifestação usa a tarifa da etapa de estrutura como referência. O valor não inclui extração, OCR, armazenamento ou trabalho humano.',
    '', '## Conferência por área', '',
    '| Área | Referências | Pedidos omitidos | Inversões | Fontes fabricadas | Acessos cruzados indevidos |',
    '|---|---:|---:|---:|---:|---:|');
  for (const a of relatorio.areas) {
    linhas.push('| ' + [a.area, a.referenciasCorretas + '/' + a.totalReferencias, a.pedidosOmitidos,
      a.inversoes, a.fontesFabricadas, a.vazamentos].join(' | ') + ' |');
  }
  linhas.push('', '## Casos para decisão humana', '',
    'Confira a manifestação, o dispositivo de cada julgamento e a devolução da peça parcial. As referências abaixo mostram os trechos esperados.');
  for (const { gabarito: g, resumo, resultado } of amostras) {
    linhas.push('', '### ' + g.caso + ' · ' + g.area, '',
      'Movimentos de teste · ' + resumo.movimentos.join(' → '), '');
    if (!resultado) {
      linhas.push('Devolvido · ' + resumo.motivo + '. Nenhum resultado disponível. A página 2 exige leitura da imagem.');
      continue;
    }
    for (const p of resultado.pecas) {
      if (p.tipo === 'manifestacao') {
        linhas.push('Alegação da parte · ' + p.alegacoes.map(a => a.trecho).join(' '));
      } else {
        for (const c of p.comandos) {
          linhas.push('- ' + p.id + ' · ' + c.pedidoId + ' · ' + c.resultado + ' · “' + c.dispositivo.trecho + '”');
        }
      }
    }
    if (g.conflitos) linhas.push('', 'Há comandos divergentes. A simulação não escolhe qual prevalece.');
    linhas.push('', '| Peça | Documento | Página | § | Gabarito |', '|---|---|---:|---:|---|');
    for (const [peca, doc, , pagina, paragrafo, trecho] of g.referencias) {
      linhas.push('| ' + [peca, doc, pagina, paragrafo, trecho].join(' | ') + ' |');
    }
  }
  linhas.push('', 'A conferência deste lote não ativa o produto, não autoriza cobrança e não substitui a revisão jurídica de casos reais.');
  console.log(linhas.join('\n'));
}

void executar();
