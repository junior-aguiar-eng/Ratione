---
name: etapa
description: Executa a próxima etapa pendente de docs/PLANO.md (ou a etapa passada como argumento) com branch própria, plano antes de editar, testes ao final e passagem. Use quando o usuário pedir "/etapa", "próxima etapa", "seguir o plano" ou indicar um número de etapa. Não use em projeto sem docs/PLANO.md (sugira /iniciar-projeto), para perguntas ou edições pontuais, nem para criar o plano do zero sem pedido.
argument-hint: "[número da etapa] [--teste]"
---

# /etapa

## Passos

1. Leia `docs/PLANO.md` e `docs/PROGRESSO.md`. Se faltar o PLANO, pare e sugira `/iniciar-projeto`.
2. Escolha a etapa: a do argumento ou a primeira com status `pendente`. Se o PROGRESSO indicar etapa em andamento em outra branch, pergunte se retoma essa.
3. Branch: `git switch -c etapa/NN-slug` (NN com dois dígitos; slug curto, minúsculo, com hífens). Se a branch já existir, use `git switch`.
4. **Apresente o plano antes de editar**: objetivo, arquivos que serão tocados, passos, como será verificado (comandos reais de teste do `AGENTS.md`) e riscos. Em tarefa grande, aguarde o ok do usuário.
5. Execute com commits pequenos e convencionais.
6. Ao concluir:
   - rode os testes e o lint do projeto e mostre o resultado (passou ou falhou, com a saída relevante);
   - se falharem, corrija ou registre como pendência; nunca marque como concluída com teste falhando;
   - atualize o status da etapa no `docs/PLANO.md` (`concluída`, com a data);
   - execute `/passagem`.

## Modo de teste

Com `--teste`: execute só os passos 1 a 4 (leitura, escolha, branch simulada e plano), sem criar branch nem editar. Serve para verificar se o ambiente (local ou nuvem) carregou skills, agentes e plugins.
