# Progresso

_Atualizado em 2026-12-17._

## Etapa atual
F9-09 — Preparação de privacidade do Autos (status: parcial). Preparação local concluída. A ativação para arquivos reais continua bloqueada até a revisão.

## Branch
`feat/f9-09-privacidade-autos` sobre `7b53126`, merge da [PR #265](https://github.com/junior-aguiar-eng/Ratione/pull/265). A versão anterior foi publicada e as duas migrações do Autos foram aplicadas. Não reaplicar. As alterações desta frente não foram publicadas.

## O que foi feito
- Proposta local de Termos e Privacidade 1.3, RIPD 0.4, registro de operações, minutas para suplência e conflito, roteiro de incidentes e conferência de fontes. A política pública 1.2 ainda não reflete a designação informada.
- Avisos separados para arquivo, decisão e versão dos Autos. Inventário e exclusão pela conta, confirmação de finalidade e prazo, checagem de conta ativa, descarte de versões pela rotina de limpeza e redução de conteúdo em logs.
- Consultas de metadados em produção confirmaram tabelas do Autos vazias, RLS, buckets privados e agendamento horário dos documentos. A ampliação da limpeza ainda é local.
- A suíte completa passou com 1.607 testes. Após o teste adicional de falha síncrona, passaram novamente os 679 testes da web, typecheck e build. Chromium em 360, 768 e 1366 px com inventário e exclusão simulados. Sem upload real.

## Decisões
- O responsável informou a designação de José Bonifácio de Aguiar Santos Júnior, com canal público contato@nexojuris.ia.br, e a ausência de substituto. Termos comerciais da Anthropic aceitos, sem acordo especial de retenção, conforme informado pelo responsável.
- Guarda proposta de um a sete dias por versão, com exclusão antecipada e limite pela fonte que vencer primeiro. O prazo do provedor é independente. A revisão humana da F9-07 segue pendente.
- Não houve alteração em produção, migração, push, deploy, envio de mensagens externas ou chamada paga.

## Pendências
- Conferir o ato formal e documentar a avaliação de conflito, indicar substituto formal e homologar o canal. Revisar e exercitar o procedimento de incidente.
- Confirmar contratos, retenção e transferências por fornecedor. Revisar limites, chaves e backups. Antes de publicar os textos, confirmar vigência e comunicação da mudança e obter revisão jurídica. O piloto segue desligado.

## Próximo passo
Revisar o [dossiê de privacidade](juridico/PRIVACIDADE_AUTOS.md) e a [matriz do RIPD §7.5](juridico/RIPD_ARGUMENTA.md#75-atualização-de-17122026-após-a-publicação-da-estrutura). Preparar a publicação da identificação do encarregado separadamente da decisão de tratar documentos reais.

## Arquivos-chave
- `docs/PLANO.md` — §10 F9-09.
- `docs/juridico/RESPOSTA_INCIDENTES.md` e `docs/produto/VERIFICACAO_FONTES.md` §29 — procedimento e referências.
- `apps/web/src/lib/privacidade/` e `apps/web/src/app/conta/GuardasDaConta.tsx` — avisos e gestão de dados.
- `docs/produto/ARGUMENTA.md` §13 — contratos e testes da proposta.
