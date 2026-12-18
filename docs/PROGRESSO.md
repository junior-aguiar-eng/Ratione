# Progresso

_Atualizado em 2026-12-18._

## Etapa atual
F3-09 — Triagem das fontes do NormaViva (parcial). A revisão do conteúdo é independente da conciliação dos alertas.

## Branch
`feat/f3-09-triagem-fontes` sobre `c100bce`, integração da [PR #271](https://github.com/junior-aguiar-eng/Ratione/pull/271).

## O que foi feito
- O Senado apresentou nove ocorrências para seis pares de norma e ato. A conferência agrupa ficha e lista por norma e chave canônica e mantém as duas datas. Passaram os testes do feed e a verificação de tipos do pacote.
- Comparação de 28 páginas com oito diferenças em fila e nenhum erro de leitura. A triagem por versão está registrada no documento de fontes. Os arquivos de trabalho gerados não foram incluídos no corpus publicado.
- A [rotina do STJ](https://github.com/junior-aguiar-eng/Ratione/actions/runs/50226637010) identificou 32 registros sem tipo em 30 sequenciais. Manteve a última versão íntegra e não gerou exclusões.
- O backup da F9-11 foi ativado em máquina local com autorização posterior. A tarefa diária e a leitura das duas primeiras cópias foram verificadas.

## Decisões
- Manter o corpus anterior até a revisão de conteúdo. Não fechar os alertas por sucesso dos testes.
- Publicar as frentes elegíveis após CI verde, sem novas contratações, cobrança de clientes ou sincronização do backup com o Drive.

## Pendências
- Concluir a comparação por dispositivo e vigência antes de substituir leituras. A F4-07 depende de um conjunto íntegro do STJ.
- O tratamento de arquivos reais depende de integração, privacidade e revisão humana do lote de Autos. A recuperação do backup em outra máquina requer custódia independente.

## Próximo passo
Revisar os dispositivos da Constituição e do Código Civil na fila de F3-09, com atenção à vigência das alterações, e conferir a vinculação dos parágrafos nos arts. 1.041 e 1.042 do CPC.

## Arquivos-chave
- [Plano §10](PLANO.md), [fontes §30](produto/VERIFICACAO_FONTES.md#30-triagem-das-fontes-do-normaviva-em-18122026-f3-09) e `packages/normaviva/src/atualizacao/`.
- [Backup](deploy/BACKUP.md), [privacidade](juridico/PRIVACIDADE_AUTOS.md) e [homologação do Autos](produto/ARGUMENTA.md#14-homologação-sintética-do-autos-f9-10).
