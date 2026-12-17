# Progresso

_Atualizado em 2026-12-17._

## Etapa atual
F9-04 — Leitura assistida e consolidação (status: concluída em simulação local).

## Branch
`feat/f9-04-leitura-assistida`, sobre `2c0ceb8` (F9-03). Última referência remota conferida em `727eec9`. F9-00 a F9-04 continuam locais.

## O que foi feito
- Adicionados o adaptador de peças, o esquema local de manifestações e a consolidação por pedido e versão. As três tarefas do Argumenta usam o executor com respostas simuladas.
- O [ensaio reproduzível](produto/IA_TAREFAS.md#10-leitura-simulada-do-autos-f9-04) leu uma manifestação e dois acórdãos em dois PDFs sintéticos. Conferiu cinco eventos, sete respostas, os dispositivos nas páginas 3 e 1 dos respectivos arquivos e a revisão anterior preservada após o conflito.
- O reenvio não repetiu tarefas. O teste de nova versão confirmou que só a decisão alterada exigiu nova leitura. Trechos incompatíveis, comandos transcritos de outro julgamento e alegações apresentadas como fatos foram recusados.
- Geração dos tipos de rota, typecheck, 1.540 testes (16 novos, nenhuma falha ou salto), ensaio em PDF e build aprovados.

## Decisões
- Os recortes, tipos, autores, datas e vínculos de pedido vêm de metadados locais conferidos. A tabela de substituições fica no adaptador. A sugestão não substitui os registros já confirmados do caso.
- O modelo não determina prevalência. Cada mudança de vínculo retira a conclusão anterior de vigência e mantém a ressalva no histórico. A nova conclusão aguarda revisão de alcance.
- A tela do Autos e a lista de tarefas executáveis pela API não mudaram. Sem provedor, dados reais, gravação remota, push, PR, migração ou deploy.

## Pendências
- O ensaio exige trechos literais e comandos simples de deferimento e indeferimento. A segmentação por página não cobre duas peças iniciadas na mesma página. Ainda faltam validação jurídica, documentos reais autorizados e avaliação de modelos.
- Uso de autoridades atuais depende de F3-09, F4-07 e F5-04. Uso de dados reais continua sujeito ao RIPD §7.1 e à F9-06.

## Próximo passo
Na demonstração de F9-05, começar pelos testes de confronto com teses e provas fictícias. Separar origem, correspondência literal, pertinência e aplicabilidade temporal.

## Arquivos-chave
- `docs/PLANO.md` — §10, F9-04 e F9-05.
- `apps/web/src/lib/autos/pecas.ts` e `apps/web/src/lib/ia/simularPeca.ts` — leitura local e respostas simuladas.
- `packages/autos/src/consolidar.ts` — cronologia, vínculos, histórico e revisão.
- `apps/web/scripts/documentos/simulacao/` — fontes sintéticas e ensaio.
