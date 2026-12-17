# Progresso

_Atualizado em 2026-12-17._

## Etapa atual
F9-08 — Auditoria de F9-01 a F9-07 concluída no escopo local. F9-06 e F9-07 continuam parciais para liberação.

## Branch
`feat/f9-08-auditoria-integracao`, sobre `cff9def`. Base remota conferida em `727eec9`. A sequência do Autos continua local.

## O que foi feito
- [Auditoria por fase](PLANO.md#auditoria-de-integração-do-autos-f9-08-17122026) e correções de extração e vigência (`0855e81`), gabarito (`abe92c7`), versões e persistência (`838767f`), sessão e proveniência (`d8d1499`), leitura local do Argumenta (`fb22190`) e teste da fila até a reabertura cifrada (`dfd7038`).
- Instalação congelada, tipos do Next, typecheck, 1.600 testes sem falhas ou saltos, build e higiene do diff aprovados. Reexecutados os ensaios de documentos, leitura de peças e aceite. O lote teve 13/13 referências corretas, duas entregas e uma devolução com estorno.
- Chromium com sessão simulada em 360, 768 e 1366 px. Conferidos atalho, troca de conta, descarte de rascunhos, comparação, fontes, retorno por teclado, apreciações e impressão integral. Sem ativação, o componente do servidor omite o atalho e a página retorna 404.

## Decisões
- O leitor do Argumenta abre os trechos da decisão selecionada dentro do painel. Não substitui a análise ativa nem inicia uma chamada de IA. A página inicial mantém quatro ferramentas.
- A sequência de versões permanece após faxina até exclusão explícita dos autos ou da conta. A nova migração foi testada apenas em PGlite. Não houve cobrança, migração remota, push, PR ou deploy.

## Pendências
- A revisão humana de F9-07 segue pendente por escolha expressa. A persistência de F9-06 continua desligada no produto. Conferir o RIPD §7.4 antes de qualquer ativação.
- A navegação foi testada com sessão simulada. Não houve login real, dispositivo físico, validação jurídica ou teste de operação distribuída. A atualização das autoridades continua dependente de F3-09 e F4-07.

## Próximo passo
Quando o responsável solicitar a retomada do aceite, reproduzir `pnpm --filter web aceite:autos` e confrontar os comandos do consórcio, a devolução da chave e a peça parcial com as fontes. A revisão não autoriza publicação.

## Arquivos-chave
- `docs/PLANO.md` — §10, auditoria F9-08.
- `docs/produto/IA_TAREFAS.md` e `docs/juridico/RIPD_ARGUMENTA.md` — critérios e limites.
- `apps/web/src/lib/autos/`, `packages/autos/src/` e `apps/web/src/app/meu-espaco/autos/` — integrações, domínio e interface.
- `supabase/migrations/20261217000002_autos_sequencia.sql` — sequência local.
