# Progresso

_Atualizado em 2026-12-17._

## Etapa atual
F9-02 — Leitura do caso em Meu espaço (status: concluída localmente, desligada por padrão).

## Branch
`feat/f9-02-leitura-autos`, sobre `f1e8d4c` (F9-01) e `4fa14e8` (F9-00). Última base remota conferida em `727eec9`.

## O que foi feito
- Leitor de demonstração em `/meu-espaco/autos`, com fontes, comparação, cronologia, busca, registros temporários e impressão integral. A página inicial mantém as quatro ferramentas.
- Instalação congelada, geração de tipos, typecheck, build e suíte geral aprovados (1.511 testes, incluindo oito de apresentação e acesso). Os 602 testes da web passaram novamente após os ajustes de acesso e navegação.
- Chromium isolado com conta simulada em 360, 768 e 1366 px. Conferidos teclado, retorno de foco, fontes, busca, notas, salvos, pedidos e PDF A4 paisagem com todos os 45 marcos e 104 excertos mesmo sob filtro.

## Decisões
- Acesso autorizado apenas com `AUTOS_LIGADO=sim` no servidor, usuário validado e `conta_tem_acesso()` positiva. Sem ativação, o componente da página retorna 404 e a biblioteca omite o atalho.
- Só o caso fictício da F9-01 é apresentado. As anotações vivem em memória e entram na impressão. Sem upload, IA, escrita remota ou consulta judicial.

## Pendências
- Não houve login real no Supabase, homologação em dispositivo físico, publicação, migração ou deploy. F9-00 a F9-02 continuam locais.
- A manutenção do STJ (F4-07), a triagem de F3-09 e os calendários de F2 continuam em frentes próprias.

## Próximo passo
Para F9-03, conferir o desenho de F5-01/02 e preparar o ensaio de extração com documentos sintéticos locais. A ativação do leitor e o uso de arquivos reais dependem de decisões separadas.

## Arquivos-chave
- `docs/PLANO.md` — §10, F9, dependências e critérios de aceite.
- `apps/web/src/app/meu-espaco/autos/` — rota, leitor, comparação e impressão.
- `apps/web/src/lib/autos/` — acesso, apresentação e testes.
- `packages/autos/src/exemplos/consorcio.ts` — caso sintético.
