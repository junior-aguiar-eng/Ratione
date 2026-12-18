# Argumenta: análise de decisão colada (F5, primeira fatia)

> **Decisões do responsável (22/10/2026):** a F5 começa pelo **texto colado**, sem upload nem armazenamento (que esperam o RIPD, F5-07), e pelas **etapas 1 a 4** do pipeline do PLANO §6.4; a **pseudonimização é sempre ligada**; o modelo é o **Claude Haiku 5.5**, e o corpus de avaliação (F5-05) é que vai dizer se alguma etapa precisa de modelo maior. Qualquer mudança nessas regras precisa de nova decisão do responsável.
>
> As três etapas de IA são tarefas do **catálogo de tarefas de IA** ([`IA_TAREFAS.md`](IA_TAREFAS.md)) e seguem o contrato, o executor único e as travas descritos lá.

## 1. O que é

No `/argumenta`, a pessoa logada cola o texto de uma sentença, acórdão ou decisão e clica em **"Analisar decisão"**. A tela mostra:

- **Visão geral:** tipo de decisão, resultado, resumo e pedidos;
- **Estrutura:** as partes da decisão (cabeçalho, ementa, relatório, preliminares, fundamentação, dispositivo) com acesso aos trechos correspondentes;
- **Mapa** (F5-03, 05/11/2026): por questão, o raciocínio na ordem em que se lê (fatos e provas → normas → doutrina → precedentes → raciocínio da decisão → conclusão) e a lista de normas e precedentes citados na decisão inteira, com a quantidade de questões em que cada um aparece e o selo de conferência. É **montado por código**, só com o que as etapas de questões e de fundamentos já extraíram: **não chama o modelo, não custa nada a mais e não avalia se a decisão está certa**. A lógica é `lib/argumenta/mapa.ts` (com testes) e a tela é `MapaView.tsx`;
- **Questões e fundamentos:** cada questão resolvida (preliminar, prejudicial, mérito ou acessória), a conclusão, como a alegação foi tratada (acolhida, rejeitada…) e os fundamentos dela (fato, prova, norma, precedente, doutrina, argumento), com a citação como aparece no texto.

Cada item permite localizar e destacar os **trechos originais** correspondentes, sem exibir a numeração técnica. O texto integral fica recolhido durante a leitura dos resultados e abre quando a pessoa escolhe “Consultar texto da decisão” ou “Ver no texto”; os trechos destacados aparecem em fluxo de leitura, sem cartões ou rótulos por fragmento. O modelo nunca escreve o trecho mostrado: só indica posições internas no texto preparado.

## 2. Fluxo

```text
navegador                                       servidor (/api/ia/<tarefa>)            modelo
─────────                                       ───────────────────────────            ──────
texto colado
 → segmentar em parágrafos (§1, §2…)
 → pseudonimizar (tabela fica no navegador)
 → argumenta-estrutura  { paragrafos } ───────→ confere formato e dado pessoal ──────→ estrutura
 → argumenta-questoes   { paragrafos } ───────→ idem ────────────────────────────────→ questões e conclusões
 → argumenta-fundamentos { paragrafos, questoes } → idem ────────────────────────────→ fundamentos
 ← respostas com marcadores → restaurar os dados reais só na tela
```

O código encadeia as etapas; se uma falha, "Tentar de novo" retoma dela, sem refazer as anteriores.

| Etapa do PLANO §6.4 | Onde |
|---|---|
| 1. segmentar a decisão | `segmentar` (código) e `argumenta-estrutura` (partes da decisão) |
| 2. identificar questões jurídicas · 3. identificar conclusões | `argumenta-questoes` |
| 4. identificar o fundamento de cada conclusão (e já separar fatos, normas e precedentes, parte da etapa 5) | `argumenta-fundamentos` |
| 5 a 9 (relações, verificação de citações, vulnerabilidades, mapa) | ainda não |

## 3. Regras fixas

| Regra | Como é garantida |
|---|---|
| Só sob demanda e só logado | Clique em "Analisar decisão"; a rota confere a sessão (401 sem ela) |
| Dados pessoais não saem do navegador | `prepararDecisao` (`@ratione/argumenta`) troca nomes rotulados de partes e advogados, nomes ligados por "ajuizada por… em face de…", CPF, CNPJ, RG, OAB, número CNJ do processo, e-mail, telefone, CEP e endereço com número por marcadores (`[PARTE_1]`, `[CPF_1]`…). A tela mostra a lista do que foi trocado, o texto exatamente como será enviado e aceita outros nomes a ocultar |
| O servidor não aceita texto com dado pessoal detectável | `validarEntrada` roda a mesma detecção (`temDadoPessoal`) e recusa (400) se ainda achar algo |
| Pessoas jurídicas de direito público rotuladas (União, Estado, Município, INSS, Ministério Público…) ficam no texto | Não são dado pessoal e ajudam a análise; o usuário pode ocultá-las pela lista de nomes |
| Texto e resposta não ficam guardados | `guardaResultado: false`: o executor não lê nem grava o cache; o registro de uso (`ia_uso`) leva só o hash da decisão (`decisao:<16 hex>`) e o hash da mensagem; os logs só levam tarefa, referência e motivo. `analises` guarda metadados de uso, incluindo nome opcional e, nas novas análises, quantidade de parágrafos, sem conteúdo |
| Resposta só cita parágrafos que existem | `conferirSaida` descarta a resposta inteira se citar parágrafo fora da decisão, questão repetida ou fundamento de questão que não veio |
| Texto longo não é cortado em silêncio | Acima de 70.000 caracteres (cerca de 20 páginas; eram 21.000 até 30/10/2026) ou 1.500 parágrafos (eram 800 até 30/10/2026), a tela avisa e o servidor recusa (400). O de parágrafos está também no banco (`analises.paragrafos`, de 1 a 1.500, migração `20261030000001`): subi-lo de novo exige migração antes do código |
| Sem ferramentas, sem busca, sem dado de outra base | `ferramentas: []`; o contexto é só a decisão enviada |

## 4. Limites

| Limite | Valor |
|---|---|
| Cota | **do plano do usuário**, por análise rápida: Gratuito 3 por semana, Essencial 40 e Profissional 150 por mês ([`PLANOS_E_COBRANCA.md`](PLANOS_E_COBRANCA.md) §2.2). A cota é conferida uma vez, ao iniciar a análise (`POST /api/analises`); as três etapas carregam o mesmo `analiseId`. A análise passa a contar quando a **1ª etapa** é entregue; falha sem solução **estorna**. "Tentar de novo" continua a mesma análise |
| Mensagem | 85.000 caracteres (a decisão até 70.000, mais até 10 questões na etapa de fundamentos) |
| Resposta | 6.000 tokens (estrutura; eram 3.000 até 04/11/2026, quando a sentença do júri foi cortada) e 4.000 (questões) e 7.000 (fundamentos, até 50 itens). O raciocínio do modelo conta dentro desse limite; por isso a etapa de fundamentos roda em esforço **baixo** (30/10/2026: em esforço médio, numa decisão de 97 parágrafos, 2.946 de 4.581 tokens foram só raciocínio e a resposta foi cortada; em baixo, 2.142 tokens, sem raciocínio) |
| Itens | até 15 pedidos, 15 partes, 10 questões e 50 fundamentos (subiu de 30 em 30/10/2026: uma decisão com 6 questões passou de 30; acima de 50 guardam-se os 50 primeiros, sem descartar a etapa) |
| Custo | **US$ 0,0057 por análise** com o Haiku 5.5 (três chamadas; média medida em 04/11/2026 nas 30 decisões do corpus, de US$ 0,0024 a US$ 0,0128 conforme o tamanho); era ~US$ 0,004 pela estimativa de 23/10/2026 |

## 5. Limitações conhecidas

- A pseudonimização acha identificadores formatados e nomes **rotulados**; um nome citado só no meio do texto, sem rótulo, passa, se o usuário não o acrescentar à lista. Por isso a tela mostra o texto como será enviado.
- A segmentação de texto copiado de PDF usa heurística (linha mais curta terminada em ponto encerra o parágrafo; título em caixa alta e linha com rótulo ficam sozinhos). Não há página: a âncora é o parágrafo. Página e posição vêm com o Docling (F5-02).
- A citação é a do texto. O selo da F5-04 (§8) diz se a base do Ratione a tem, mas não se ela está certa nem o que o precedente afirma.
- Sem fragilidades, teses nem estratégias. A página mostra só a análise da decisão do usuário; o exemplo ilustrativo que ficava abaixo do formulário foi retirado em 05/11/2026 (a demonstração da página inicial continua com ele).

## 6. Avaliação (F5-05)

O corpus de **30 decisões públicas** (STJ, TRF4, TST, TRT4, TJPA e TJAL, com gabarito conferido por jurista) avalia a **extração estrutural**, não a concordância perfeita com a IA. **Resultado final (04/11/2026, Haiku 5.5):** dispositivo certo em **26 de 30**, **91 de 101** questões e **160 de 192** citações esperadas encontradas, **0 de 90** saídas descartadas, **US$ 0,0057 por decisão** e no máximo 20,9 s por chamada. O dispositivo oscila de 26 a 29 de 30 entre rodadas com a mesma instrução, e a amostra é pequena: serve para decidir o que melhorar, não é garantia de acerto. O modelo é o **Haiku 5.5** por decisão do responsável (o Sonnet 5.5 custou 17 vezes mais e não acertou mais). **Método, régua das métricas, comparação de modelos e diário das rodadas:** [`ARGUMENTA_AVALIACAO.md`](ARGUMENTA_AVALIACAO.md). Comandos (`pnpm --filter web avaliacao`) e formato do caso: [`packages/argumenta/corpus/LEIA-ME.md`](../../packages/argumenta/corpus/LEIA-ME.md).

## 7. Ligar

As tarefas usam a mesma chave da IA do resto do site (`IA_EXPLICACAO_LIGADA=sim` e `ANTHROPIC_API_KEY` no servidor; `NEXT_PUBLIC_IA_EXPLICACAO=sim` no build para mostrar o formulário). Exige a migração `20261023000001_planos_e_analises.sql` (planos, análises e a cota por análise), **aplicada antes** de publicar este código (`supabase/LEIA-ME.md`). A contagem de parágrafos das novas análises também exige `20261024000002_tamanho_analise.sql` antes de disponibilizar o frontend novo (§4.2 de `PLANOS_E_COBRANCA.md`); nesta entrega só foi aplicada em teste local. Sem a IA ligada, a tela mostra só a análise de exemplo.

## 8. Verificação de citações (F5-04)

Depois que os fundamentos chegam, a tela confere a **citação** de cada um (`"CDC, art. 14"`, `"Súmula 479 do STJ"`) contra o corpus público e mostra um selo ao lado dela. É **código, sem IA**: `lib/argumenta/citacoes.ts` reconhece o formato e `lib/argumenta/verificarCitacoes.ts` consulta o banco.

| Reconhece | Confere em | Selo |
|---|---|---|
| Artigo de uma das 28 normas (com parágrafo, inciso ou alínea) e lei por número e ano | `dispositivos` e `normas` (NormaViva) | **Encontrada na base**, com link; se só o artigo existe, avisa que o detalhe não foi conferido |
| Súmula do STF ou do STJ, vinculante ou não; tema de repercussão geral (STF) ou repetitivo (STJ) | `tesemap_nos` (TeseMap) | **Encontrada na base**, com link, ou **Não localizada na base** |
| ADI, ADPF, ADC e ADO | `tesemap_nos` | **Encontrada** ou **Fora da base** (a base só tem as de mérito julgado) |
| Norma ou súmula de outro tribunal, lei fora das 28 | não confere | **Fora da base** |

**Regras.** O selo diz se a base do Ratione tem a citação; **não diz que ela esteja certa ou errada**, e não confere o que o precedente afirma. Doutrina, recurso (`REsp 1.234.567`), "art. 14" sem norma e várias súmulas numa citação só ficam **sem selo**, e falha de leitura também: na dúvida, a tela não afirma nada. A leitura é a de qualquer visitante (chave publicável, RLS), feita pelo navegador; **só a string da citação sai da página**, nunca o texto da decisão, e nada é gravado. No máximo 60 citações distintas por análise.

**Conferência com as citações reais do corpus (04/11/2026, banco de produção, visitante anônimo, só leitura; `pnpm --filter web exec tsx scripts/conferir-citacoes.ts <rodada>`, com as variáveis `NEXT_PUBLIC_SUPABASE_*` do site):** 483 citações distintas (as dos gabaritos e as que o Haiku trouxe nas 30 decisões). **165 receberam "Encontrada"** (145 artigos de lei, 13 súmulas, 7 temas), **nenhuma "Não localizada"**, **86 "Fora da base"** (leis e decretos fora das 28 normas, súmulas e temas do TST, o CPC de 1973) e **231 sem selo** (recursos, habeas corpus, doutrina e citações com mais de um artigo, parágrafo ou inciso). Achados e correções do reconhecedor: "CP, art. 61, II, e", "CLT, art. 482, i", "CF/88", "Constituição" sem "Federal", "CC/2002" e "inciso I" caíam em "Fora da base" com a mensagem "Norma que a base ainda não cobre" mesmo sendo normas da base; agora o artigo é conferido e a alínea fica como não conferida (o selo avisa). Citação de norma da base com mais de um artigo, parágrafo ou inciso ("arts. 205 e 206", "§ 6º e § 8º") ficou **sem selo**, e não "Fora da base". "CPC, art. 543-C" (recursos repetitivos do CPC de 1973, que o de 2015 não tem) saía "Não localizada" e agora é "Fora da base".

**Correção vista em produção (05/11/2026):** numa análise real, "Tema Repetitivo nº 1150" e "Tema Repetitivo nº 1.387" saíram **sem selo**, embora os dois temas existam na base (`STJ-TEMA-1150` e `STJ-TEMA-1387`): o reconhecedor só aceitava o número logo depois de "Tema". Agora aceita a natureza do tema entre os dois ("Tema Repetitivo nº…", "Tema de Repercussão Geral nº…", "Tema RG…"); com as citações do corpus, os temas encontrados passaram de 7 para 10.

**Conferência no banco de produção (25/10/2026, como visitante anônimo, só leitura):** `STJ-TEMA-1076`, `STF-RG-660` e `STF-ADI-4675` existem pelo id; `Súmula 479` (STJ), `SV 10` e `Súmula 339` (STF) existem por `tribunal` + `numero_referencia`; `art. 14` do CDC e `art. 85, § 2º` do CPC existem em `dispositivos`; `art. 9999` do CDC não existe. É o formato em que o reconhecedor monta a consulta.

## 9. Documentos enviados (F5-01, fatia 1: guardar, listar e apagar)

> **Decisões do responsável (04/11/2026):** os documentos ficam guardados por **7 dias** e depois são apagados sozinhos; cada arquivo tem no máximo **10 MB** e cada usuário, no máximo **10 arquivos** ao mesmo tempo. Aceita **PDF, DOCX e texto simples (.txt, UTF-8)**.

**Estado:** a base de armazenamento está pronta e **desligada**. Sem `ARGUMENTA_UPLOAD_LIGADO=sim` e `DOCUMENTOS_CHAVE`, as rotas de envio e de listagem respondem 503 e nada é guardado. Ainda **não há tela** de envio. A extração de F9-03 é um ensaio local com arquivos sintéticos (§12). O uso de arquivos reais depende das condições da seção 7 do [RIPD](../juridico/RIPD_ARGUMENTA.md) e de F9-06.

| O que | Como |
|---|---|
| Rotas | `POST /api/documentos` (multipart, campo `arquivo`), `GET /api/documentos` (lista os do usuário), `DELETE /api/documentos/<id>`, `POST /api/documentos/limpar` (agendador, com segredo) |
| Cifra (RIPD, condição 1) | O servidor cifra o arquivo com **AES-256-GCM** antes de gravar; a chave (`DOCUMENTOS_CHAVE`, 32 bytes em base64) fica no Secret Manager, fora do banco e do bucket. O caminho do objeto entra como dado autenticado: um arquivo copiado para outro caminho ou usuário não decifra. Formato: versão (1 byte), IV (12), cifrado, etiqueta (16) |
| Armazenamento | Bucket **privado** `documentos`, sem política: só a chave de serviço lê e escreve. Caminho opaco `<usuário>/<id>`, sem nome nem tipo |
| Banco | Tabela `documentos`: tipo, tamanho, caminho, criado em e expira em. **Nunca o nome do arquivo (pode ser nome de parte) nem o conteúdo.** O usuário só lê a própria linha; inserir e apagar é só do servidor |
| Tipo | Vem do **conteúdo** (`%PDF-`; ZIP com `[Content_Types].xml` e `word/`; UTF-8 válido sem byte nulo), nunca do nome nem do tipo declarado pelo navegador. Executável e ZIP que não é Word são recusados |
| Retenção (RIPD, condição 2) | 7 dias. Vencido sai antes de contar o limite e some da lista; a faxina geral é a rota `limpar`, chamada **a cada hora** pelo agendador. `DOCUMENTOS_RETENCAO_DIAS` só pode **reduzir** o prazo, nunca aumentá-lo |
| Exclusão pelo usuário | `DELETE` apaga o arquivo e a linha. Documento de outro usuário ou inexistente dá o mesmo "não encontrado". **A exclusão da conta apaga antes todos os arquivos do usuário; se não conseguir, a conta não é apagada** |
| Apagar não depende da flag | `DELETE`, a faxina (`limpar`) e a exclusão da conta funcionam mesmo com o envio desligado: o que já foi guardado tem de poder sumir |
| Falhas | Se a linha do banco falha depois de gravar o arquivo, o arquivo é desfeito (nada órfão). O log leva só o motivo técnico, nunca nome nem conteúdo |

**Para ligar (depois do RIPD):** aplicar a migração `20261104000001_documentos.sql`; criar os segredos e o agendador (`docs/deploy/CLOUD_RUN.md`, seção "Documentos enviados"); só então `ARGUMENTA_UPLOAD_LIGADO=sim`. Falta decidir a tela de envio e a pseudonimização do documento (a do navegador só vê texto colado; a extração é a F5-02).

## 10. Caso em andamento: ligação com as outras ferramentas (fase 1, 05/11/2026)

Antes, a citação de um fundamento abria o NormaViva ou o TeseMap sem nenhuma relação com o caso, e a análise se perdia ao sair da página.

- **Memória da aba** (`lib/caso/memoria.ts`): a análise aberta (parágrafos já pseudonimizados, tabela de troca, resultados e selos das citações) fica só na memória do navegador. Não vai para `localStorage`, `sessionStorage`, cookie, URL nem servidor; recarregar ou fechar a aba apaga tudo. A navegação dentro do site não recarrega a página, e por isso a análise sobrevive a ela.
- **Ligação** (`lib/caso/ligacao.ts`): o link da citação leva só o número da questão (`?caso=Q2`), nunca texto da decisão.
- **Faixa "Do seu caso"** (`components/FaixaDoCaso.tsx`), no NormaViva e no TeseMap: mostra de qual questão a pessoa veio, o enunciado e, se o que está aberto é mesmo a citação de um fundamento daquela questão, como a decisão o usou. Sem texto de IA. Sem o caso na memória (outra aba, recarga), a faixa não aparece.
- **"Voltar à análise"**: abre o Argumenta na aba das questões, rolando até a questão de origem.
- **Do caso ao PrazoZero (05/11/2026):** depois da estrutura, a análise mostra "Prazo do recurso": a pessoa escolhe o recurso (lista do catálogo do PrazoZero, por área) e abre o PrazoZero com o ato já escolhido e a faixa "Da sua decisão" (tipo, resultado e "Voltar à análise"). O Argumenta não sugere o recurso: ele depende da matéria e do tribunal. A URL leva só `?ato=…&caso=D`.
- **Fase 2 (05/11/2026, desligada até ser medida):** cartão de IA "Relação com o seu caso" (`components/RelacaoComOCaso.tsx`, tarefa `relacionar-com-o-caso`, [`IA_TAREFAS.md`](IA_TAREFAS.md) §8.1). Aparece abaixo da faixa quando a pessoa chegou por uma citação da análise e clica em "Relacionar com a minha questão". Diz se a fonte trata do ponto da questão, de situação diferente ou de outro ponto, com o trecho literal da fonte, que o servidor confere. Não diz quem tem razão. Liga com a variável de repositório `IA_RELACAO = sim`, depois da medição (`pnpm --filter web avaliar-relacao`).

- **Fase 3, "Para ler também" (06/11/2026):** sob cada questão (`app/argumenta/SugeridosDaQuestao.tsx`, `lib/argumenta/sugeridos.ts`), só a partir das citações já conferidas pela base. De cada artigo, os precedentes do TeseMap que o citam expressamente (`precedentesQueCitam`); de cada precedente, os que a própria fonte liga a ele (`ligadosPelasFontes`). Vinculantes na frente, sem repetir o que a decisão já citou; até 4 citações consultadas e 5 sugestões por questão. Sai do navegador apenas o identificador público do artigo ou do precedente, nunca texto da decisão ou da questão; nada é inferido por IA nem guardado. A seção não aparece sem sugestão, uma consulta que falha não vira "não há", e o texto diz que a sugestão não indica que o precedente se aplique ao caso.

- **Baixar a análise (F5-09, 06/11/2026):** "Baixar em Word" (`lib/argumenta/baixarDocx.ts`, biblioteca `docx` carregada no clique) e "Salvar em PDF" (`app/argumenta/DocumentoImpresso.tsx`, folha que só aparece ao imprimir). Os dois leem o mesmo documento (`lib/argumenta/documento.ts`). Tudo no navegador: nenhuma requisição sai ao baixar e nada é guardado, por isso o RIPD não muda. O arquivo leva os nomes reais, com aviso no topo, e o nome do arquivo só a data.

## 11. Análises salvas (F5-10, 06/11/2026) — base pronta e desligada

> **Decisões do responsável (06/11/2026):** o prazo é **escolhido pela pessoa** (30 dias, 6 meses, 1 ano ou até excluir); **no máximo 10** análises salvas por pessoa (para salvar outra, exclui uma); guarda-se a **decisão completa**. Condições para ligar: seção 7.3 do [RIPD](../juridico/RIPD_ARGUMENTA.md) (versão 0.3).

**Estado:** rotas, banco e cifra prontos e **desligados**. Sem `ARGUMENTA_SALVAR_LIGADO=sim` e `ANALISES_CHAVE`, gravar e abrir respondem 503 e nada é guardado. **Ainda não há tela** (ver "Falta" no item F5-10 do PLANO).

| O que | Como |
|---|---|
| Rotas | `POST /api/analises-salvas` (`{ conteudo, prazo, rotulo? }`), `GET /api/analises-salvas` (lista; `?cita=normaviva:<id>` ou `tesemap:<id>` filtra as que citam aquela fonte), `GET /api/analises-salvas/<id>` (conteúdo decifrado, só para o dono), `DELETE /api/analises-salvas/<id>`, `POST /api/analises-salvas/limpar` (agendador, com o segredo da faxina de documentos) |
| O que se guarda | `versao`, a decisão (parágrafos com marcadores **e a tabela de troca com os dados reais**), o resultado das três etapas e os selos das citações. Conferido no servidor pelos mesmos esquemas que geram as etapas |
| Cifra | AES-256-GCM no servidor **antes** de gravar; chave `ANALISES_CHAVE` (Secret Manager); o caminho do objeto (`<usuário>/<id>`, opaco) entra como dado autenticado, então um arquivo copiado para outro caminho não decifra |
| Banco | `analises_salvas`: caminho, tamanho, datas, rótulo opcional (até 80 caracteres; **a tela deve avisar para não pôr nome de parte**) e os **identificadores públicos** das citações encontradas (`normaviva:<dispositivo>`, `tesemap:<nó>`), que não são dado pessoal e permitem o "citado nas suas análises" sem decifrar nada. **Nunca o conteúdo.** A pessoa só lê a própria linha (RLS) |
| Limite | 10 por pessoa: contado antes de gravar e também **imposto por gatilho no banco**, para duas gravações simultâneas não passarem. A 11ª recebe 429 com a mensagem de excluir alguma |
| Prazo | `30d`, `6m` (183 dias), `1a` (365 dias) ou `sempre` (sem vencimento). O vencido some antes de contar o limite, não abre mais e é apagado pela faxina horária |
| Exclusão | `DELETE` apaga o arquivo e a linha. **A exclusão da conta apaga antes todas as análises; se não conseguir, a conta não é apagada** (e, se a migração ainda não foi aplicada, isso não trava a exclusão). Apagar, listar e faxinar funcionam mesmo com o salvamento desligado |
| Privacidade | O conteúdo **nunca vai à Anthropic nem a log**; o log leva só o motivo técnico. A IA continua recebendo só o texto pseudonimizado |

**Para ligar (depois do RIPD 0.3):** aplicar a migração; criar o segredo `analises-chave` e o agendador (`docs/deploy/CLOUD_RUN.md`, seção "Análises salvas"); só então `ARGUMENTA_SALVAR_LIGADO=sim`.

## 12. Extração local compartilhada com Autos (F9-03, 17/12/2026)

O ensaio usa somente arquivos inventados. As rotas de produção, o banco e os serviços de IA não participam. Para reproduzir na raiz do repositório em Windows, use o workspace instalado, Python 3.11, `uv` e Tesseract com o idioma `eng`.

~~~powershell
uv venv --python 3.11 scratch/f903/venv
uv pip install --python scratch/f903/venv/Scripts/python.exe -r apps/web/scripts/documentos/requirements.txt
pnpm --filter web exec tsx --test src/lib/documentos/extrair.test.ts
& ./scratch/f903/venv/Scripts/python.exe apps/web/scripts/documentos/ensaio.py
~~~

O teste TypeScript exercita o contrato sem exigir Python. O comando seguinte gera arquivos em diretório temporário e executa os leitores locais. Os PDFs com e sem índice têm quatro peças de 30 páginas, com uma folha em branco, duas imagens e 117 páginas com texto. O ensaio confere o título e as 30 linhas de cada folha textual, o texto das imagens no modo OCR, o DOCX com tabela e quebra explícita, o TXT e a recusa de uma cópia truncada do PDF.

### Uso do resultado

- Em `apps/web/src/lib/documentos/extrair.ts`, aguarde `extrairDocumento({ bytes, versao, sessao, sinal })`. A validação de conteúdo e o teto de 10 MiB são os de F5-01. O PDF conserva o número físico a partir de 1. TXT usa quebra de página e DOCX usa divisões explícitas do corpo. Ambos têm paginação lógica. O leitor do Word não reconstrói imagens, notas, cabeçalhos nem rodapés.
- Crie uma sessão por operação com `criarSessaoExtracao(lerLocalmente({ python, motor, ocr }))`. O executável Python aponta para o ambiente isolado. Os motores são `nativo` e `docling`. Sem a opção `ocr`, imagens ficam pendentes. Com ela, só páginas sem texto são candidatas. Páginas mistas preservam o texto e pedem conferência das imagens. Uma folha em branco mantém seu lugar. Os marcadores indicam inícios a conferir, sem classificar a peça.
- A sessão identifica o conteúdo por SHA-256 e versão. Chamadas simultâneas compartilham a leitura. Ao cancelar a última espera, o processo é interrompido. Repetir o pedido na mesma sessão aproveita as páginas concluídas. Uma resposta incompleta indica as posições ausentes. Um arquivo sem contagem confiável falha por inteiro. Ao terminar, use `sessao.limpar()` e descarte os resultados locais.
- Em `lib/autos/documento.ts`, `documentoDosAutos` monta a versão documental do lote com os feitos de origem. Em `lib/argumenta/extracao.ts`, `prepararTrechoDaDecisao` usa o intervalo inclusivo selecionado, segmenta por página e pseudonimiza o conjunto com uma única tabela. Os limites do Argumenta continuam válidos. Um intervalo com imagem pendente ou erro é recusado. Conserve o resultado da extração para consultar os avisos e as posições dos fragmentos, que não fazem parte de `CasoAutosV1`.

### Dependências e retenção

As versões diretas estão em [requirements.txt](../../apps/web/scripts/documentos/requirements.txt). A leitura de PDF usa [pypdf](https://github.com/py-pdf/pypdf) (BSD-3-Clause). O comparativo usa [docling-parse](https://github.com/docling-project/docling-parse) (MIT), sem os modelos de layout do pipeline completo. Para imagens, [pypdfium2](https://github.com/pypdfium2-team/pypdfium2) (Apache-2.0 ou BSD-3-Clause), Pillow (MIT-CMU) e [Tesseract](https://github.com/tesseract-ocr/tesseract) (Apache-2.0). ReportLab (BSD) e psutil (BSD-3-Clause) servem à geração e à medição. O ensaio não redistribui binários. A distribuição do PDFium exigiria também as licenças dos componentes incluídos.

O gerador remove os arquivos temporários ao sair normalmente. O leitor recebe os bytes por entrada padrão e devolve dados por página. Texto, imagens renderizadas e tabela de substituição ficam em memória. O relatório do ensaio registra contagens e medidas. Não há serviço Python persistente nem instalação na imagem de produção. A retenção de sete dias do armazenamento de F5-01 não se aplica ao ensaio.

### Medição no PC em 17/12/2026

Uma execução por modo, Windows, Python 3.11.16, Node 26.13.0 e Tesseract 5.4.0. O tempo inclui a inicialização do processo Node, o processo Python de leitura, as verificações e o segundo consumo do mesmo arquivo em memória. O pico é a soma aproximada da memória residente desses processos e seus filhos, amostrada a cada 25 ms. A geração dos arquivos é anterior à medição.

| Modo no PDF de 120 páginas | Tempo | Pico de memória | Páginas com texto | Inícios localizados / esperados |
|---|---:|---:|---:|---:|
| Nativo sem índice | 2,95 s | 148,8 MiB | 117 | 0/4 |
| Nativo com índice | 5,05 s | 176,9 MiB | 117 | 4/4 |
| Nativo com índice e OCR sob demanda | 5,76 s | 181,3 MiB | 119 | 4/4 |
| Docling Parse com índice, sem OCR | 17,62 s | 210,0 MiB | 117 | 4/4 |

O índice veio de `pypdf` em todos os modos. Sem ele, ficaram quatro inícios sem indicação e nenhum indevido. A métrica verifica as posições dos marcadores, sem avaliar separação automática de peças jurídicas. O OCR coincidiu com os dois rótulos curtos em letras de forma. A página 5 permaneceu em branco. O modelo de idioma inglês não demonstra precisão em português.

Na retomada, a primeira execução parou após a página 3. A segunda reutilizou essas páginas e leu as outras 117 (4,70 s e 154,9 MiB para o conjunto). No ensaio de formatos, as duas divisões de cada TXT e DOCX foram preservadas e o PDF truncado foi recusado (2,03 s e 149,4 MiB). Não houve cobrança de API. Energia e custo de operação em produção não foram estimados.

O ensaio mantém a leitura nativa como padrão local e o OCR opcional. O parser do Docling recuperou a mesma quantidade de páginas textuais com maior tempo e memória nesta execução. Um único caso sintético não decide a arquitetura de produção nem mede o pipeline completo do Docling.

## 13. Privacidade e gestão de dados (F9-09, proposta de 17/12/2026)

O upload real e o salvamento de Autos continuam bloqueados. O ensaio de desenvolvimento em “Meu espaço” mostra avisos apenas quando o leitor sintético está disponível e o Next roda em desenvolvimento. A prévia não oferece seletor de arquivo nem envia a confirmação. O componente `ConfirmarGuarda` inicia desmarcado e descarta a seleção ao trocar finalidade, prazo ou versão e depois de confirmar.

O código local altera o contrato das gravações ainda desativadas do Argumenta. O cliente deve enviar em cada POST o cabeçalho `X-Ratione-Confirmacao` gerado por `reciboDeCiencia` para o aviso exibido. O servidor compara finalidade, versão do aviso e prazo. Em `/api/documentos`, o GET habilitado informa `retencaoDias` e o POST exige a confirmação antes de processar o corpo. Em `/api/analises-salvas`, o prazo é a escolha da decisão individual. O serviço local de Autos usa o objeto completo com identificador opaco e versão. Esses sinais são declarações de interface. Não substituem autenticação nem uma trilha de aceite homologada.

**Minha conta.** O inventário consulta apenas metadados pelas políticas do usuário, separa originais, decisões individuais e autos e agrupa as versões ativas. O download da conta inclui esse resumo. A exclusão de originais e decisões usa as rotas existentes. A nova rota `DELETE /api/autos/[id]` exige mesma origem, titular identificado e ativo, e chama `apagar_autos` com o identificador do usuário obtido no servidor. Não foi criada rota de gravação de Autos. Os vínculos e a sequência dependem das migrações de dezembro.

**Faxina.** A revisão da rota já agendada `/api/documentos/limpar` também chama a limpeza das análises salvas e `limpar_autos_vencidos`. As três rotinas são independentes. Uma falha produz resposta de erro para repetição e não cancela as demais. Conferir o agendamento antes de acrescentar nova rotina para evitar duplicidade. Os testes não exercitam contas de produção.

~~~powershell
pnpm --filter web exec tsx --test src/lib/privacidade/guarda.test.ts src/lib/autos/persistencia.test.ts src/lib/log.test.ts src/lib/legal.test.ts
~~~

Antes de publicar, conferir [pendências e registro de operações](../juridico/PRIVACIDADE_AUTOS.md) e [RIPD §7.5](../juridico/RIPD_ARGUMENTA.md#75-atualização-de-17122026-após-a-publicação-da-estrutura).

## 14. Homologação sintética do Autos (F9-10)

Na raiz do projeto, com as dependências instaladas, execute o teste curto ou o lote de PDFs. O teste curto também integra `pnpm test`. O lote completo exige o ambiente Python da extração descrito acima e Tesseract com `eng`. O executável é procurado em `scratch/f903/venv` e, se ausente, usa-se `python` do sistema.

~~~powershell
pnpm --filter web exec tsx --test src/lib/autos/homologacao.test.ts
pnpm --filter web homologar:autos
~~~

O comando não recebe arquivos nem argumentos. `scripts/documentos/simulacao/processo.py` gera PDFs em memória. Cada escala usa o mesmo litígio fictício sobre a entrega de uma carta. São três páginas do volume inicial, uma do recurso e o restante de contestação, complementos e anexos. O cadastro auxiliar em texto não entra na contagem das páginas. Os recortes de defesa começam a cada 50 páginas, com índice e intervalos conhecidos. Não se mede a detecção automática de limites.

1. O serviço guarda os originais em memória após confirmação específica. O teste extrai os bytes recuperados com a chave correta e confere o último item das folhas textuais. Uma página é só imagem e outra tem imagem e texto. Nesta última, o leitor preserva o texto e pede conferência visual. O OCR usa uma legenda simples, sem avaliar manuscritos ou a precisão em português.
2. Uma execução separada sem OCR deve devolver o caso, sem chamada de leitura, e estornar a reserva simulada. Com OCR, a fila deduplica a repetição do volume, processa um documento e retoma da imagem cifrada. As respostas locais citam também a legenda reconhecida e o fim de cada bloco. A unidade é por caso e versão entregues. O reenvio e a reabertura não consomem outra unidade.
3. A gravação da versão exige nova confirmação e respeita o vencimento mais próximo. O ensaio reinicia o PGlite, compara o conteúdo e as fontes com o gabarito, confere o inventário com as políticas de acesso de duas contas e encerra a fila. As chaves são aleatórias. Não há chamadas ao modelo, a pagamentos ou a banco remoto.
4. Com 100 páginas, exclui-se uma fonte e a versão dependente desaparece. Com 500, antecipa-se o vencimento de uma fonte no banco de teste e simula-se uma falha de limpeza seguida de repetição. Com 1.000, excluem-se os autos ativos e verifica-se a permanência dos originais antes de encerrar o ensaio.

**Interpretação.** O JSON separa entregas e devoluções sem OCR. O custo usa três caracteres por token e a tabela local da simulação F9-07, sem extração, infraestrutura ou revisão. Os tempos incluem a geração, os dois percursos de leitura e a restauração do banco. Os testes cobrem os serviços locais com sessão simulada. Não há rota de gravação do Autos, autorização para upload real, contratação de IA ou aprovação humana implícita.
