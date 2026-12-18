# Progresso

_Atualizado em 2026-12-18._

## Etapa atual
F4-07 — Conferência semanal do STJ (parcial). A leitura do conjunto atual detectou tipos ausentes.

## Branch
`feat/f4-07-tipos-stj` sobre `9e27011`, integração da [PR #269](https://github.com/junior-aguiar-eng/Ratione/pull/269).

## O que foi feito
- Conferência das duas fontes pelos IDs e URLs do manifesto, tratamento dos tipos ausentes ou desconhecidos, divergências no mesmo sequencial e precedentes ausentes.
- Resumo de falha separado da fila de revisão. O teste dos códigos 0, 1 e 2 e os testes de leitura passaram.
- A F9-11 já foi integrada e publicada. Backup diário local ativado após autorização separada. A execução pelo Agendador foi verificada. Sem sincronização ou cobrança.

## Decisões
- Preservar o corpus de 22/10/2026 diante de uma leitura inválida. Não converter ausência em exclusão.
- Integrar e publicar frentes com CI verde e critérios atendidos. Sem novas contratações ou cobrança de clientes.

## Pendências
- A fonte ainda tem 32 registros com tipo vazio em 30 sequenciais. Conferir uma nova publicação antes de atualizar dados.
- F3-09 em triagem separada. A liberação de arquivos reais depende das evidências de privacidade e da revisão humana do lote de Autos.

## Próximo passo
Reexecutar `pnpm --filter @ratione/tesemap verificar:tesemap` quando a fonte mudar e conferir o resumo da rotina semanal.

## Arquivos-chave
- [Plano §10](PLANO.md), `packages/tesemap/src/stj/` e `.github/workflows/atualizar-tesemap.yml`.
- [Recuperação](deploy/BACKUP.md), [privacidade](juridico/PRIVACIDADE_AUTOS.md) e [homologação do Autos](produto/ARGUMENTA.md#14-homologação-sintética-do-autos-f9-10).
