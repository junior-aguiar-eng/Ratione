# Ratione

Plataforma jurídica com quatro ferramentas autônomas: Argumenta, NormaViva, TeseMap e PrazoZero. O estado e as regras de trabalho completas estão em [`docs/PLANO.md`](docs/PLANO.md) (§1 regras, §10 roteiro e estado). Em caso de conflito, o PLANO prevalece sobre este arquivo.

## Stack
- Monorepo pnpm 11.19.0 (`packageManager`), Node 26.
- `apps/web`: Next.js (App Router) + React + TypeScript, Tailwind 4.
- `packages/{core,prazozero,normaviva,tesemap,argumenta,db}`: TypeScript, testes com `node:test` + `tsx`.
- Supabase (PostgreSQL, RLS) em `supabase/`; oráculo independente do PrazoZero em Python 3.12 (`packages/prazozero/cenarios/oraculo.py`).
- Deploy: Firebase Hosting e Cloud Run (`.github/workflows/deploy.yml`).

## Comandos
| Ação | Comando |
|---|---|
| Instalar dependências | `pnpm install --frozen-lockfile` |
| Tipos de rota do Next (antes do typecheck) | `pnpm --filter web exec next typegen` |
| Typecheck (faz as vezes do lint) | `pnpm typecheck` |
| Testes (todos) | `pnpm test` |
| Testes de um pacote | `pnpm --filter @ratione/prazozero test` |
| Gabarito do PrazoZero | `python packages/prazozero/cenarios/oraculo.py` e depois `git diff --exit-code` nos JSON |
| Higiene de diff | `git diff --check` |
| Build | `pnpm build` |
| Rodar localmente | `pnpm dev` (porta 3000) |

Não há linter configurado (ESLint/Biome); a CI roda typecheck, testes, gabarito, higiene de diff e build.

## Estrutura
- `apps/web`: interface e rotas (`/prazozero` etc.).
- `packages/core`: núcleo comum (datas civis puras, sem `Date`, UTC ou fuso).
- `packages/<módulo>`: cada módulo funciona sozinho e usa só o núcleo.
- `docs/PLANO.md`: plano único; `docs/produto/`, `docs/juridico/`, `docs/deploy/`: referência; `docs/arquivo/`: histórico, não seguido.

## Convenções do projeto
- Nada é implementado fora do §10 do PLANO; ideia nova entra lá como item, com "pronto quando".
- Um item por branch `feat/<id>-resumo` (esta convenção substitui a `etapa/NN-slug` da skill `/etapa`; a "etapa" é o item do §10).
- Estados no PLANO: **feito**, **em curso**, **parcial**, **não iniciado**; o PLANO é atualizado no mesmo commit que muda o estado.
- Dado jurídico só entra com fonte (ato, URL, data de leitura) registrada em `docs/produto/VERIFICACAO_FONTES.md`; só vale a versão compilada da lei.
- Sites `.gov.br` e `.jus.br`: use `python scripts/fetch_oficial.py URL` (dependências: `pip install -r scripts/requirements.txt`), não o WebFetch. O script envia User-Agent de navegador, repete a tentativa e decodifica o Planalto (windows-1252); trecho entre `~~` é texto tachado e nunca é fonte.
- Mudou regra ou calendário: rode a suíte inteira.
- Repositório **público**: nada de dados pessoais, segredos ou material de terceiros sem licença.

## Contrato de trabalho
Estas regras valem também nas sessões na nuvem, que não leem a configuração pessoal.

- Responda em português. Ao terminar, relatório objetivo: o que mudou, o que foi verificado, o que ficou pendente.
- Tarefa trivial: execute direto. Tarefa complexa: verifique se há skill em `.claude/skills/` ou plugin que cubra a tarefa, anuncie em uma linha qual vai usar e siga o método dele.
- Funções e fontes: itens com `/etapa` + `docs/PLANO.md`; passagem com `/passagem` + `docs/PROGRESSO.md`; revisão com `/revisar` (agente `revisor`); depuração com o agente `depurador`.
- Planeje antes de editar em tarefa não trivial. Uma tarefa por branch; nunca commite no `main`.
- Commits pequenos e convencionais (`feat:`, `fix:`, `chore:`, `docs:`, `test:`).
- Nunca declare algo concluído sem rodar `pnpm typecheck` e `pnpm test` (e o gabarito, se mexeu no PrazoZero) ou verificar o resultado.
- Não crie documentos de plano paralelos: o plano é `docs/PLANO.md`; o bastão entre sessões é `docs/PROGRESSO.md`.
- Nunca leia nem registre segredos (`.env*`). Pergunte antes de deploy, migração aplicada no Supabase, push para o `main` ou exclusão.
