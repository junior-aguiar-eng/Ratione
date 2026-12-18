# Progresso

_Atualizado em 2026-12-18._

## Etapa atual
F9-11 — Backup automático criptografado do Ratione (concluída no escopo local). Nenhuma rotina ativada.

## Branch
`feat/f9-11-backup-criptografado` sobre `ead7f26`, integração da [PR #268](https://github.com/junior-aguiar-eng/Ratione/pull/268). Implementação em `fd275d7` com correções em `bc1b61d` e `0a8e26e`.

## O que foi feito
- Cópia cifrada do esquema público persistente, rotação após verificação, restauração restrita a banco local e definição diária desativada. Manual com custos e limites.
- PostgreSQL 18 descartável com 37 migrações, duas contas e 102 itens sintéticos. A ação do agendador gerou uma cópia de 3,1 MB. Verificados isolamento, integridade, exclusão dos dados temporários e preservação do contador.
- Foram corrigidos o erro de leitura do índice em dumps maiores, a aceitação de destino ocupado, a conferência parcial das tabelas e a interrupção da rotação por uma cópia danificada.
- Passaram tipos de rota, typecheck, 1.619 testes, build e higiene do diff. A definição do Agendador foi inspecionada em memória.

## Decisões
- Pasta local compatível com Drive para computador, sem sincronizar. Fora da cópia ficam Auth, objetos privados, dados temporários dos Autos e vínculos dependentes. Nenhum serviço pago ativado.
- Sete dias de retenção local e limite de 512 MiB por dump. A lixeira externa, se usada, tem ciclo próprio.

## Pendências
- Validar custódia e recuperação da chave, identidade e gatilhos externos, reconciliação das exclusões, franquia de saída e retenção antes do uso real. Sem conexão à produção, chave permanente ou registro da tarefa.
- Continuam pendentes os requisitos de privacidade e revisão humana das F9-06 a F9-10. Autos permanece bloqueado para arquivos reais. Não reaplicar migrações anteriores em produção.

## Próximo passo
Repetir `pnpm --filter @ratione/db homologar:backup` no ambiente local de destino e revisar o procedimento de recuperação das identidades antes de decidir sobre a ativação.

## Arquivos-chave
- [Plano §10](PLANO.md), [manual de backup](deploy/BACKUP.md), `packages/db/src/backup/` e `scripts/backup-tarefa.ps1`.
- [Privacidade](juridico/PRIVACIDADE_AUTOS.md), [resposta a incidentes](juridico/RESPOSTA_INCIDENTES.md) e [homologação do Autos](produto/ARGUMENTA.md#14-homologação-sintética-do-autos-f9-10).
