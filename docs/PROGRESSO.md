# Progresso

_Atualizado em 2026-12-17._

## Etapa atual
F9-07 — Operação, custo e aceite (status: parcial). Ensaio sintético local implementado. O responsável optou por manter pendente a revisão humana do lote.

## Branch
`feat/f9-07-operacao-aceite`, sobre `2a8beba` (F9-06). Última referência remota conferida em `727eec9`. F9-00 a F9-07 permanecem locais.

## O que foi feito
- Uma fila local com reserva, entrega, devolução, estorno, acesso do dono por vínculo opaco e retomada de imagem cifrada entre documentos. O ensaio usa a leitura simulada da F9-04.
- O [lote de aceite](produto/IA_TAREFAS.md#12-operação-e-aceite-sintéticos-do-autos-f9-07) inclui dois titulares, duas áreas, anexo repetido, julgamentos divergentes e peça parcial. Duas entregas, uma devolução, um estorno e 13 de 13 referências corretas. O custo estimado das dez chamadas simuladas foi US$ 0,001293. Cobrança real zero.
- Os testes negativos bloquearam inversão, fonte fabricada, vazamento entre contas e omissão. Conferidos reenvio, concorrência, limite local, falha do executor, reversão e recuperação sem consumo duplicado.
- Geração dos tipos de rota, typecheck, 1.583 testes (12 novos, zero falhas ou saltos), build e higiene do diff aprovados.

## Decisões
- O responsável escolheu para a simulação uma unidade por caso e versão entregues, com estorno na devolução. A estimativa técnica das chamadas permanece registrada mesmo se houver estorno.
- A estimativa usa três caracteres por token e a tabela local. Não representa preço comercial. Não houve chamada paga, mudança nos planos, migração, publicação ou deploy.

## Pendências
- A revisão humana está pendente por escolha expressa. O resultado automático não autoriza liberar o produto.
- A operação real depende também das condições da F9-06 e do RIPD §7.4. Não foram validados infraestrutura distribuída, recuperação durante uma chamada externa, dados reais ou custos de produção.

## Próximo passo
Quando o responsável retomar o aceite, reproduzir `pnpm --filter web aceite:autos` e conferir os dois julgamentos do consórcio, a devolução da chave e a recusa da peça parcial. Para a medição por caso e área, usar `pnpm --filter web aceite:autos --json`.

## Arquivos-chave
- `docs/PLANO.md` e `docs/produto/IA_TAREFAS.md` — §10, F9-07, e §12.
- `apps/web/src/lib/autos/{operacao,aceite}.ts` — fila, uso e conferência.
- `apps/web/src/lib/ia/simularPeca.ts` — medição local por etapa.
- `apps/web/scripts/documentos/simulacao/{lote,aceite}.ts` — casos, gabarito e reprodução.
