# Progresso

_Atualizado em 2026-12-18._

## Etapa atual
F7-01 — Espaço responsivo. Implementação, revisão e verificação local concluídas.

## Branch
`feat/f7-01-espaco-responsivo` sobre `ac4d2c2`, integração da [PR #272](https://github.com/junior-aguiar-eng/Ratione/pull/272).

## O que foi feito
- Margens fluidas, painéis ajustáveis nas quatro ferramentas e nos Autos, comparação ampliada, grades da conta e do Meu espaço e limites de leitura nos textos corridos.
- Ensaio de 13 telas nas larguras de 360, 390, 768, 1.024, 1.280, 1.366, 1.920, 2.560 e 3.440 px. Sem estouro horizontal de página. Dados sintéticos no ambiente isolado. Modos claro e escuro e emulação de impressão em fluxos selecionados.
- Passaram tipos, 1.628 testes locais, nova rodada dos 685 testes web, build e higiene do diff. Revisão corrigida e repetida.

## Decisões
- Redimensionamento por arraste ou teclado sem persistir dados. Colunas empilhadas em espaços estreitos.
- Manter o piloto dos Autos com o caso simulado e o backup local diário ativo. Sem cobrança ou novas contratações.

## Pendências
- Conferir a revisão em produção pelo recibo do Cloud Run e pelas rotas autenticadas. Não confundir emulação de tela com teste em aparelho físico.
- Permanecem os critérios de conteúdo das F3-09 e F4-07 e a revisão humana anterior ao uso de documentos reais.

## Próximo passo
No ambiente publicado, conferir Autos, busca e contexto, recolhimento e redimensionamento nas ferramentas. Registrar a verificação no recibo da publicação.

## Arquivos-chave
- [Plano §10](PLANO.md), [design](produto/DESIGN_SYSTEM.md#largura-e-painéis-f7-01), `apps/web/src/components/Paineis.tsx` e `apps/web/src/app/globals.css`.
- [Backup](deploy/BACKUP.md), [privacidade](juridico/PRIVACIDADE_AUTOS.md) e [triagem de fontes](produto/VERIFICACAO_FONTES.md#30-triagem-das-fontes-do-normaviva-em-18122026-f3-09).
