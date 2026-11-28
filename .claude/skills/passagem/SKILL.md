---
name: passagem
description: Registra o bastão entre sessões reescrevendo docs/PROGRESSO.md (sobrescreve, não acumula) e commitando. Use ao encerrar uma etapa, ao fim de uma sessão longa, antes de trocar de assunto ou quando o usuário pedir "passagem", "salvar progresso", "handoff". Não use para planejar etapas (use /etapa), para registrar decisões de arquitetura permanentes (vão no AGENTS.md ou em docs/) nem em tarefa trivial sem estado a transmitir.
argument-hint: "[observação opcional]"
---

# /passagem

Objetivo: a próxima sessão (local ou na nuvem) retoma o trabalho lendo só `docs/PROGRESSO.md`.

## Passos

1. Levante o estado real, sem supor:
   - `git branch --show-current`, `git status --short`, `git log --oneline -10`;
   - `docs/PLANO.md`, para saber a etapa atual e o status.
2. **Reescreva** `docs/PROGRESSO.md` por inteiro (não acrescente ao fim), com exatamente estas seções:

```markdown
# Progresso

_Atualizado em AAAA-MM-DD._

## Etapa atual
NN - título (status: em andamento | concluída | bloqueada)

## Branch
`nome-da-branch`

## O que foi feito
- ...

## Decisões
- decisão: motivo

## Pendências
- ...

## Próximo passo
Uma ação concreta, executável sem contexto adicional.

## Arquivos-chave
- `caminho`: por que importa
```

3. Seja factual e curto. Não copie diff nem logs. Nunca inclua segredos ou valores de variáveis.
4. Commit: `git add docs/PROGRESSO.md` (e `docs/PLANO.md`, se alterado) e `git commit -m "docs: passagem da etapa NN"`. Se estiver no `main`, pare e peça uma branch antes.
5. **Na nuvem** (variável `CLAUDE_CODE_REMOTE` igual a `true`, ou sem acesso ao `~/.claude` local): faça também `git push -u origin <branch>`. Localmente, não faça push sem pedido.
6. Responda em até três linhas: arquivo atualizado, commit e próximo passo.
