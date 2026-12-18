# Progresso

_Atualizado em 2026-12-18._

## Etapa atual
F3-10 — Constituição e ADCT. Conferência automática, edição do corpus e ensaio da atualização seletiva concluídos.

## Branch
`feat/f3-10-conferencia-constitucional` sobre `b74d704`, integração da [PR #274](https://github.com/junior-aguiar-eng/Ratione/pull/274).

## O que foi feito
- Conferência ao vivo do Planalto, Câmara e Senado, incluindo os §§ 17 e 18 do art. 195. Os textos das duas Casas coincidem com a transcrição preservada de outubro. A tela identifica as fontes complementares nessa edição.
- 3.523 dispositivos e 2.506 relações na CF. O teste com a base anterior manteve as seis redações históricas, repetiu a carga e recusou a substituição quando um vínculo foi alterado sem mudança de contagem.
- A simulação das 28 normas, o build, a verificação de tipos, os testes direcionados e a revisão foram executados. Não usar a recarga integral para esta publicação.

## Decisões
- Substituição autorizada somente para os 27 vínculos automáticos conferidos das origens afetadas. Preservar os demais dispositivos e a curadoria.
- O comparador diário sinaliza divergências sem escolher redação por maioria. O comando `pnpm conferir:cf` também pode ser executado pelo workflow com `somente_cf`.

## Pendências
- As sete outras normas da F3-09 ainda exigem revisão. A F4-07 depende de publicação íntegra do STJ. Permanecem os calendários de F2 e o aceite humano do Autos.

## Próximo passo
Conferir os recibos da publicação e da leitura oficial. No banco publicado, verificar a edição pelo hash, os dois parágrafos preservados, a sequência até o § 25 e as seis versões anteriores. Não repetir a carga se a assinatura já confere.

## Arquivos-chave
- [Plano §10](PLANO.md), [fontes §32](produto/VERIFICACAO_FONTES.md#32-conferência-constitucional-f3-10) e `packages/normaviva/src/constitucional/`.
- [Backup](deploy/BACKUP.md) e [privacidade](juridico/PRIVACIDADE_AUTOS.md).
