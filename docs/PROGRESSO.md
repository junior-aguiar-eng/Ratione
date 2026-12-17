# Progresso

_Atualizado em 2026-12-17._

## Etapa atual
F9-00 — auditoria e plano de conciliação entre Ratione e Autos (status: concluída nesta branch). Produto F9-01 a F9-07 não iniciado.

## Branch
`feat/f9-00-conciliacao-autos`, a partir de `origin/main` em `727eec9` (PR #262). O PR #260 já foi integrado. Esta entrega é documental e local.

## O que foi feito
- Auditados o §10, os módulos, as migrações, o PR #264, as issues #131 e #256 e os fluxos de CI, publicação, NormaViva e TeseMap. Evidências e roteiro em [PLANO §10, F9](PLANO.md#f9--conciliação-do-autos-com-o-ratione).
- Instalação congelada, geração de tipos, typecheck, 1.483 testes e build locais aprovados na base. O oráculo passou na CI da base. Não foi executado novamente nesta frente.
- Reproduzida sem gravação a falha de leitura do STJ em `packages/tesemap/src/stj/precedentes.ts:129`. O recurso corrente de temas apresentou 32 linhas sem tipo em 30 sequenciais.

## Decisões
- Proposta para aprovação de produto: Autos organiza feitos e vínculos em “Meu espaço”. Argumenta lê decisões. Reutilizar procedência, documentos, cotas e navegação. Preservar a pasta existente e a autonomia dos módulos.
- Usar exclusivamente o exemplo fictício criado para demonstração, sem dados pessoais, PDFs de origem ou referências locais no repositório público. Nada de acompanhamento processual ou integração com ForgeLex nesta frente.

## Pendências
- F4-07 primeiro. F3-09 e a revisão dos calendários de F2 seguem frentes próprias. PR #264 continua separado. Reconsultar estado remoto antes de operar.
- F9-01 é a primeira tarefa de produto após a revisão do plano. Envio, análises salvas, provedor e custos têm condições próprias. Ver RIPD §§7.1 e 7.3.
- Falta confirmar o ambiente da nuvem em sessão própria. O workflow de publicação segue a CI da main. Não houve push, PR novo, merge, migração, ativação ou deploy.

## Próximo passo
Na base que contenha este plano, abrir a frente `feat/f4-07-tipos-stj` e escrever em `packages/tesemap/src/stj/stj.test.ts` o teste de tipo vazio com sequencial repetido. Rodar `pnpm --filter @ratione/tesemap test` e confirmar a falha esperada antes de ajustar a leitura. Não atualizar o corpus durante o diagnóstico.

## Arquivos-chave
- `docs/PLANO.md` — prioridades, responsabilidades, dependências e aceites no §10.
- `packages/tesemap/src/stj/{coletar,precedentes}.ts` e `packages/tesemap/src/atualizacao/verificar.ts` — seleção de recurso, interpretação e revisão semanal.
- `docs/produto/ARGUMENTA.md`, `docs/juridico/RIPD_ARGUMENTA.md` e `supabase/migrations/20261105000001_casos.sql` — limites de reaproveitamento.
- `docs/AMBIENTE.md` — preparação da sessão na nuvem.
