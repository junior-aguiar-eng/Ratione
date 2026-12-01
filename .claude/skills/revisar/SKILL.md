---
name: revisar
description: Revisa o diff da branch atual contra o main usando as regras do projeto (AGENTS.md/CLAUDE.md) e devolve lista objetiva de problemas, sem corrigir nada. Use antes de abrir PR, ao fim de uma etapa ou quando o usuário pedir "revisar", "revisão", "review da branch". Não use para caça profunda de bugs em todo o código (use /code-review), para auditoria de segurança completa (use /security-review) nem para aplicar correções sem pedido explícito.
argument-hint: "[branch-base, padrão main]"
---

# /revisar

1. Base: argumento ou `main` (se não existir, `master`). Rode `git fetch origin <base>` se houver remoto.
2. Colete `git diff <base>...HEAD --stat` e o diff completo, mais `git log <base>..HEAD --oneline`.
3. Leia as regras do projeto (`AGENTS.md`, `CLAUDE.md`, `docs/PLANO.md` da etapa).
4. Delegue a análise ao agente `revisor`, passando a base, a lista de arquivos e as regras do projeto. Se o agente não estiver disponível, faça a análise você mesmo com os mesmos critérios.
5. Devolva **só** esta lista, ordenada por gravidade:

```
## Revisão: <branch> vs <base>
Bloqueantes
- arquivo:linha: problema → consequência
Importantes
- ...
Menores
- ...
Testes faltando
- comportamento sem teste
Veredito: pronto para PR | ajustar antes
```

6. Não edite arquivos. Se o usuário pedir as correções, faça-as em commits separados.
