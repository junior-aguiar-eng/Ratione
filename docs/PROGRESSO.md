# Progresso

_Atualizado em 2026-12-17._

## Etapa atual
F9-01 — Contrato do caso e exemplo sintético (status: concluída localmente).

## Branch
`feat/f9-01-contrato-autos`, sobre `4fa14e8` (F9-00). A `main` local foi atualizada por fast-forward para `727eec9`, igual à `origin/main` conferida nesta sessão. O PR #260 já estava integrado. O PR #264 segue separado.

## O que foi feito
- Criado `@ratione/autos` com contrato versionado, validação de filiação e fontes, importação incremental e caso fictício de oito volumes. Os critérios de quantidade estão no [PLANO §10, F9](PLANO.md#f9--conciliação-do-autos-com-o-ratione).
- Instalação congelada, tipos do Next, typecheck, suíte geral (1.503 testes, zero falhas e zero saltos) e build passaram. Após explicitar as exportações, passaram novamente o typecheck geral e os 20 testes e build do Autos.
- Ensaio avulso com 10 mil feitos encadeados e 5 mil páginas curtas simuladas. Varredura dos dados, código, arquivos gerados e impressão técnica em memória sem ocorrências dos padrões pesquisados. Não houve ensaio de extração de PDFs nem de impressão da interface.

## Decisões
- O responsável priorizou F9-01. A manutenção do STJ continua em F4-07.
- O caso fica em memória. Novas juntadas da mesma versão preservam todas as origens. Uma correção referencia a afirmação original. A importação recusa conteúdo conflitante sob a mesma chave.

## Pendências
- Confirmar a entrada protegida em “Meu espaço” para F9-02 e a manutenção das quatro ferramentas na página inicial. Sem interface do Autos, upload, IA, persistência ou alteração de produção nesta entrega.
- F4-07, F3-09 e calendários de F2 seguem em frentes próprias. A suíte local usa o corpus versionado. A falha de leitura do STJ registrada em F9-00 permanece aberta.
- F9-00 e F9-01 estão locais. Não houve push, PR novo, merge ou deploy.

## Próximo passo
Após confirmar a entrada de F9-02, partir da base que contém F9-01 e escrever os testes de leitura dos dois recursos em `apps/web/src/lib/autos/apresentacao.test.ts` usando `exemploConsorcio()`.

## Arquivos-chave
- `docs/PLANO.md` — §10, F9, aceites e ordem das frentes.
- `packages/autos/src/caso.ts` e `caso.test.ts` — contrato e importação.
- `packages/autos/src/exemplos/consorcio.ts` e `consorcio.test.ts` — exemplo e conferência.
- `apps/web/src/app/meu-espaco/page.tsx` e `apps/web/src/proxy.ts` — entrada e proteção a verificar em F9-02.
