# Progresso

_Atualizado em 2026-12-29._

## Etapa atual
F4-07 - Conferência semanal do STJ no TeseMap. Quarentena, corpus de 29/12/2026 e aviso na tela concluídos no repositório. Faltam o merge, a carga em produção e a execução semanal de 04/01/2027.

## Branch
`feat/f4-07-quarentena-stj` sobre `e6ba4d7`, integração da [PR #275](https://github.com/junior-aguiar-eng/Ratione/pull/275).

## O que foi feito
- Registro do STJ com `tipoPrecedente` vazio não derruba mais a leitura. Vai para quarentena, com quantidade, sequenciais e origem no relatório e na issue. As linhas válidas são comparadas.
- Leitura real de 29/12/2026 terminou em 2: 24 teses entram no grafo, 4 têm outra redação, nenhum precedente sai. Em quarentena, 45 linhas de 43 sequenciais. Depois da coleta, a verificação terminou em 0.
- `/tesemap` avisa que 43 registros aguardam identificação pelo STJ e ficam fora da pesquisa. Conferido no navegador com um banco local de teste, em desktop e a 390 px.
- Revisão pelo agente `revisor` sem bloqueante. Os dois pontos importantes foram corrigidos: a coleta também avisa quem some da quarentena, e a tela separa quem não aparece de quem pode estar desatualizado.

## Decisões
- Limite da quarentena de 10% dos sequenciais do arquivo e 1% do corpus: acima disso é arquivo quebrado, e a leitura vira erro. Justificativa em fontes §33.
- Quem perdeu o tipo segue na última versão íntegra, com a data dela na procedência: a tela não pode dizer que leu hoje um texto de outubro.
- O tipo não é presumido como Tema: 39 dos 43 têm situação que nenhum precedente com tipo tem ("Relevância reconhecida" e variantes), indício de espécie nova.

## Pendências
- F4-07, com autorização do responsável: merge (publica o site), `pnpm carregar:tesemap` logo depois do deploy (até lá a tela mostra o acervo de 22/10 com o aviso de 29/12) e, depois da carga, os totais na Metodologia, no `README.md` e em `supabase/LEIA-ME.md` (de 7.734 para 7.758 nós; STJ de 1.150 para 1.174).
- F4-07: perguntar ao STJ qual é o tipo dos registros com situação "Relevância reconhecida".
- F3-10: conferir os recibos da publicação da Constituição e, no banco publicado, a edição pelo hash, os §§ 17 e 18 do art. 195 e as seis versões anteriores. Não repetir a carga se a assinatura já confere.
- F2-02, F2-05 e F2-18 (frente `feat/f2-18-calendarios-2027`, 29/12/2026): 2027 carregado em lotes para 33 tribunais. Faltam:
  - validar 115 cenários ([pendentes](produto/VALIDACAO_PENDENTES.md)) e responder às dúvidas 8 a 10 das [fontes §7](produto/VERIFICACAO_FONTES.md#7-dúvidas-jurídicas-para-o-revisor);
  - decidir se a leitura pelo navegador do app vale para TRF3 e TJRO;
  - repetir em janeiro a busca dos atos que faltam ([fontes §11](produto/VERIFICACAO_FONTES.md#calendários-de-2027-carga-em-lotes-lidos-em-29122026)). Para incluir um tribunal: o ato em `eventos.ts` (ou em `trts-2027.json`), o mesmo dado em `oraculo.py`, e rodar o oráculo e a suíte.
- Sete normas da F3-09 em revisão e aceite humano do Autos.

## Próximo passo
Revisar e integrar a PR da F4-07. Depois, em `packages/tesemap`, rodar `pnpm carregar:tesemap --simular`, conferir 7.758 nós e só então a carga.

## Arquivos-chave
- [Plano §10, F4-07](PLANO.md) e [fontes §33](produto/VERIFICACAO_FONTES.md#33-registros-do-stj-sem-tipo-e-leitura-de-29122026-f4-07).
- `packages/tesemap/src/stj/precedentes.ts`: leitura, quarentena, conciliação e `LIMITE_SEM_TIPO`.
- `packages/tesemap/corpus/stj/manifesto.json` e `mantidos.json`: quem está em quarentena e a última versão íntegra de quem perdeu o tipo.
- `.github/workflows/atualizar-tesemap.yml`: códigos 0, 2 e 1.
