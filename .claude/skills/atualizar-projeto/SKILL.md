---
name: atualizar-projeto
description: Ressincroniza as skills e agentes copiados em .claude/skills e .claude/agents do projeto com a versão atual do claude-config, mostrando o diff antes de aplicar. Use quando o usuário pedir "/atualizar-projeto", "atualizar as skills do projeto" ou após mudar o claude-config. Não use em projeto que nunca rodou /iniciar-projeto (não há .claude/claude-config.json), para atualizar o ~/.claude local (use sync.ps1 no claude-config) nem para alterar AGENTS.md ou docs.
disable-model-invocation: true
---

# /atualizar-projeto

1. Confirme que existe `.claude/claude-config.json`. Se não existir, sugira `/iniciar-projeto` e pare.
2. Localize o claude-config como na `/iniciar-projeto` (o campo `repo` de `~/.claude/claude-config.json`, depois `~/claude-config`, depois `gh repo clone`). Se for clone local, rode `git -C <repo> pull --ff-only`.
3. Para cada skill de `global/skills/` (exceto `iniciar-projeto`) e cada agente de `global/agents/`, compare com a cópia no projeto:
   - novo: ainda não existe no projeto;
   - alterado: mostre `git diff --no-index <projeto> <claude-config>` resumido;
   - igual: só conte.
   - Itens do projeto que não vêm do claude-config **não são tocados nem apagados**.
   - Se a cópia do projeto foi editada localmente (difere do commit registrado), avise e pergunte se sobrescreve ou mantém.
4. Apresente o resumo e **aguarde o ok** antes de aplicar.
5. Aplique numa branch `chore/atualizar-claude-config`, atualize `commit` e `aplicadoEm` em `.claude/claude-config.json` e commite `chore: atualizar skills do claude-config para <sha>`. Pergunte antes do push e do PR.
