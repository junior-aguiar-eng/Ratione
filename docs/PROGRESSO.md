# Progresso

_Atualizado em 2026-12-18._

## Etapa atual
F3-09 — Conferência de versões do NormaViva (parcial). F7-01 integrada na [PR #273](https://github.com/junior-aguiar-eng/Ratione/pull/273), [publicada](https://github.com/junior-aguiar-eng/Ratione/actions/runs/50231378799) e conferida nas rotas autenticadas.

## Branch
`feat/f3-09-conferencia-versoes` sobre `9f3c5a5`. A triagem anterior está na [PR #272](https://github.com/junior-aguiar-eng/Ratione/pull/272).

## O que foi feito
- Conferidas oito candidatas de 18/12. O ajuste das alíneas do ADCT retirou dois registros duplicados. Restaram 267 diferenças, 214 na Constituição.
- Novo comparativo integral por norma, amostra com prioridade para ausências e revogações, conferência de hashes, decisão vinculada à versão e operação exclusiva por checkout. Testes de regressão, revisão, tipos e build passaram. O ensaio recusou uma decisão obsoleta sem modificar a fila.
- A releitura do STJ ainda encontrou 32 registros sem tipo. As cópias de backup passaram na verificação depois de repetir uma execução interrompida.

## Decisões
- Não aprovar a Constituição enquanto a ausência dos dois parágrafos do art. 195 não estiver esclarecida. A base jurídica e o banco não foram substituídos.
- Preservar o piloto de Autos, o backup local e os limites de operação já autorizados.

## Pendências
- Revisar cada versão e sua vigência. Não encerrar as issues #131 e #256 pela correção do parser.
- Permanecem a integridade do conjunto do STJ, os calendários de F2 e a revisão humana dos Autos antes dos arquivos reais. Monitorar a próxima execução natural do backup.

## Próximo passo
Em `packages/normaviva`, refazer a fila com `pnpm atualizar` e usar `pnpm atualizar comparar LEI-10406-2002` para a decisão de conteúdo do Código Civil. Conferir as fichas do ECA e da Lei 11.343 separadamente.

## Arquivos-chave
- [Plano §10](PLANO.md), [conferência das versões](produto/VERIFICACAO_FONTES.md#31-conferência-das-versões-f3-09) e `packages/normaviva/src/atualizacao/`.
- [Backup](deploy/BACKUP.md), [privacidade](juridico/PRIVACIDADE_AUTOS.md) e [homologação do Autos](produto/ARGUMENTA.md#14-homologação-sintética-do-autos-f9-10).
