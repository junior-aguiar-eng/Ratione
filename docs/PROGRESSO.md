# Progresso

_Atualizado em 2026-12-17._

## Etapa atual
F9-06 — Persistência, privacidade e autorização (status: parcial). Ensaio sintético local concluído. Persistência no produto desligada.

## Branch
`feat/f9-06-persistencia-autos`, sobre `527c1e3` (F9-05). Última referência remota conferida em `727eec9`. F9-00 a F9-06 continuam locais.

## O que foi feito
- Migração aditiva aplicada somente em PGlite. Duas contas sintéticas, RLS de metadados, referências por proprietário, confirmação por finalidade, versões cifradas e reabertura após reiniciar o banco.
- Exercitados vínculos cruzados, suspensão, sessão anônima, pasta removida, expiração antecipada, exclusão de origem, de autos e de conta, falha de limpeza com nova tentativa e recusa de conteúdo alterado.
- Instalação congelada, tipos do Next, typecheck, 1.571 testes sem falhas ou saltos, higiene do diff e build aprovados. São 18 testes novos. Os comandos do ensaio estão em [PLANO §10, F9](PLANO.md#f9--conciliação-do-autos-com-o-ratione).

## Decisões
- O ensaio guarda a versão cifrada no Postgres e vincula os recursos de origem sem duplicar os arquivos. O prazo local de um a sete dias é limitado pelo vencimento mais próximo das fontes. A pasta e os favoritos são opcionais.
- O serviço recebe banco, sessão e chave por injeção apenas nos testes. A opção de leitura da interface não ativa a gravação. A interface continua em memória.
- Nenhum dado real, provedor, push, PR, migração remota, novo segredo, agendador ou deploy.

## Pendências
- A [matriz do RIPD §7.4](juridico/RIPD_ARGUMENTA.md#74-evidências-locais-do-autos-f9-06-17122026) separa evidências do ensaio das condições de liberação. Faltam decisões de retenção e limites, revisão de contratos, política, responsáveis, incidentes, chaves, backups e aprovação para o novo tratamento.
- O ambiente real e a confirmação na interface não foram homologados. F3-09 e F4-07 continuam em frentes próprias.

## Próximo passo
Revisar as pendências da F9-06 antes de qualquer ativação. A preparação local de F9-07 pode começar com testes de reserva e estorno simulados, sem cobrança ou publicação.

## Arquivos-chave
- `supabase/migrations/20261217000001_autos.sql` — esquema e ciclo de vida local.
- `packages/db/src/autos.test.ts` e `apps/web/src/lib/autos/persistencia.test.ts` — banco e integração.
- `apps/web/src/lib/autos/{acesso,conteudo,persistencia}.ts` — identidade, validação e cifragem.
- `docs/PLANO.md` e `docs/juridico/RIPD_ARGUMENTA.md` — escopo e condições pendentes.
