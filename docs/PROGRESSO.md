# Progresso

_Atualizado em 2026-11-28._

## Etapa atual
Padrão claude-config aplicado ao repositório (status: concluída, aguardando PR)

## Branch
`chore/iniciar-projeto`

## O que foi feito
- Criados `AGENTS.md` (fonte canônica, lida também pelo Codex) e `CLAUDE.md` (`@AGENTS.md`).
- Criados `docs/PROGRESSO.md` e `docs/AMBIENTE.md`; `docs/PLANO.md` mantido sem alteração.
- Criado `.claude/settings.json` com os comandos reais, plugins do projeto e o marketplace oficial.
- Copiadas as skills `etapa`, `passagem`, `revisar` e `atualizar-projeto` e os agentes `revisor` e `depurador`.
- `.gitignore` passa a cobrir `.env.*` (mantendo `.env.example`) e `.claude/settings.local.json`.
- Planos paralelos de `docs/superpowers/` arquivados em `docs/arquivo/superpowers/` (não são seguidos).
- `fetch_oficial.py` versionado em `scripts/` (com `scripts/requirements.txt`); PLANO, VERIFICACAO_FONTES e AGENTS apontam para ele.

## Decisões
- CI existente mantida: já roda typecheck, testes, gabarito, higiene de diff e build em todo PR.
- Convenção de branch do PLANO (`feat/<id>-resumo`) prevalece sobre a da skill `/etapa`.

## Pendências
- Configurar o ambiente da nuvem conforme `docs/AMBIENTE.md`.
- A cópia em `scripts/fetch_oficial.py` e a de `~/.claude/scripts` (via claude-config) podem divergir; ao corrigir uma, atualizar a outra.

## Próximo passo
Fazer o merge do PR `chore/iniciar-projeto` e abrir uma sessão na nuvem para rodar `/etapa --teste`.

## Arquivos-chave
- `AGENTS.md`: regras, comandos e contrato de trabalho
- `docs/PLANO.md`: plano único e estado (§10)
- `docs/AMBIENTE.md`: setup da nuvem
