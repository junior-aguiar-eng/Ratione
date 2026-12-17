# Progresso

_Atualizado em 2026-12-17._

## Etapa atual
F9-05 — Teses e autoridades (status: demonstração local concluída com dados fictícios).

## Branch
`feat/f9-05-teses-autoridades`, sobre `d29362a` (F9-04). Última referência remota conferida em `727eec9`. F9-00 a F9-05 continuam locais.

## O que foi feito
- Três confrontos e seis teses em “Teses e provas”, com argumentos contrários, distinções, provas, fragilidades e apreciação humana por tese. [Ensaio e conciliação editorial](produto/IA_TAREFAS.md#11-confronto-de-teses-e-autoridades-simuladas-f9-05).
- A suíte geral passou com 1.551 testes. Após incluir a norma fictícia e dois testes adicionais, passaram os 634 testes da web, typecheck e build. São 13 testes específicos novos, seis no domínio e sete na web.
- Chromium isolado com sessão simulada em 360, 768 e 1366 px. Conferidos teclado, retorno de foco, preservação dos rascunhos, apreciação e impressão em A4 paisagem. Os dois PDFs de 29 páginas incluíram os três confrontos e as 39 fragilidades, inclusive com filtro ativo.

## Decisões
- A conciliação é quantitativa. As 42 referências são 36 excertos do caso e seis autoridades inventadas. Não houve migração ou validação de conteúdo privado.
- A ponte usa `verificarCitacoes` com banco em memória. Só há suporte na simulação após conferir origem, trecho e duas apreciações fundamentadas. Uma fonte ausente preserva o rascunho. O material é descartado ao sair da tela.
- O piloto continua desligado por padrão. Não houve acesso a autoridades reais, chamada de provedor, gravação remota, push, PR, migração ou deploy.

## Pendências
- Autoridades atuais dependem da retomada de F3-09 e F4-07 e da conferência das fontes de F5-04. Não houve homologação com conta real, dispositivo físico ou revisão jurídica.
- F9-06 depende da revisão de F5-07/10 e das condições de privacidade para o novo tratamento.

## Próximo passo
Em F9-06, desenhar o vínculo opcional à pasta e o ciclo de vida de originais, extrações, índices, análises, pedidos e notas. Conferir o RIPD §§7.1 e 7.3 antes de propor alterações de persistência.

## Arquivos-chave
- `docs/PLANO.md` — §10, F9-05 e F9-06.
- `packages/autos/src/confrontos.ts` — vínculos e quatro verificações.
- `apps/web/src/lib/autos/{autoridades,simularConfrontos,revisaoTeses}.ts` — leitura de citações, simulação e apreciações.
- `apps/web/src/app/meu-espaco/autos/Confrontos.tsx` — leitor e impressão.
