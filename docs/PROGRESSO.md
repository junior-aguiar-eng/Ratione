# Progresso

_Atualizado em 2026-12-17._

## Etapa atual
F9-03 — Entrada e extração únicas (status: concluída localmente com arquivos sintéticos). F5-02 parcial.

## Branch
`feat/f9-03-extracao-compartilhada`, sobre `a1e9332` (F9-02). A referência remota conferida foi `727eec9`. F9-00 a F9-03 continuam locais.

## O que foi feito
- Implementada a extração de PDF, DOCX e TXT por conteúdo e versão, compartilhada em memória. O Autos recebe a versão documental e o Argumenta prepara o intervalo de decisão com âncoras de parágrafo.
- No PDF sintético de 120 páginas, a leitura nativa e o parser do Docling recuperaram as 117 páginas textuais. O OCR local acrescentou as duas imagens. A página em branco conservou o número. O ensaio de cancelamento preservou três páginas e retomou as outras 117.
- Conferidas as duas divisões lógicas de DOCX e TXT, a recusa de PDF truncado e a ausência de nova extração no segundo consumo. Métodos, tempos, memória e reprodução em [ARGUMENTA §12](produto/ARGUMENTA.md#12-extração-local-compartilhada-com-autos-f9-03-17122026).
- Geração dos tipos de rota, typecheck, suíte geral (1.523 testes) e build passaram. Após o teste adicional contra deslocamento de página, passaram novamente o typecheck, os 615 testes da web (13 de extração), o ensaio completo e o build.

## Decisões
- O processo Python dura uma leitura. O padrão local é nativo, com OCR opcional. Sem marcadores, a divisão em peças requer conferência. A seleção do intervalo não classifica o tipo da peça.
- Manter o piloto da interface desligado por padrão e sem envio. Não houve processamento de autos reais, chamada paga, migração, push, PR ou deploy.

## Pendências
- A medição de OCR cobriu rótulos sintéticos curtos com modelo inglês. O pipeline completo do Docling e o OCR jurídico em português não foram avaliados. Arquivos reais continuam sujeitos ao RIPD §7.1 e à F9-06.
- F4-07, F3-09 e calendários de F2 continuam em frentes próprias.

## Próximo passo
Em F9-04, começar com testes de consolidação usando respostas simuladas e as âncoras da F9-03. Recusar trecho incompatível, dispositivo de outra decisão e alegação promovida a fato.

## Arquivos-chave
- `docs/PLANO.md` — §10, F9-03 e F9-04.
- `apps/web/src/lib/documentos/extrair.ts` e `extrair.test.ts` — contrato, sessão e testes.
- `apps/web/src/lib/autos/documento.ts` e `apps/web/src/lib/argumenta/extracao.ts` — consumidores.
- `apps/web/scripts/documentos/` — leitor local, dependências e ensaio reproduzível.
