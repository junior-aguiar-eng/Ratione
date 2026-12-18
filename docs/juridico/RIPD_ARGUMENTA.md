# RELATÓRIO DE IMPACTO À PROTEÇÃO DE DADOS PESSOAIS (RIPD): ARGUMENTA

**Versão:** 0.5 (minuta interna) · **Elaborado em:** 04/11/2026 · **Revisado em:** 18/12/2026 · **Vigência:** [DATA_VIGENCIA]

> RASCUNHO PARA REVISÃO DO RESPONSÁVEL E DO ADVOGADO DE DIREITO DIGITAL. Não publicar nem tratar como definitivo sem essa revisão.
> **Como foi feito:** a descrição do tratamento e das salvaguardas vem do código e dos documentos do produto (`docs/produto/ARGUMENTA.md`, `IA_TAREFAS.md`, `PLANOS_E_COBRANCA.md`, `docs/juridico/POLITICA_DE_USO_DE_IA.md` e `POLITICA_DE_PRIVACIDADE.md`). O texto da lei foi lido na versão compilada do Planalto (Lei 13.709/2018, em 04/11/2026). Itens marcados **[CONFIRMAR]** dependem de decisão ou conferência do responsável; **[FUTURO]** descreve o que ainda não existe.

---

## 1. Para que serve e o que a lei exige

O RIPD é a documentação do controlador que descreve os processos de tratamento que podem gerar riscos às liberdades civis e aos direitos fundamentais, com as medidas, salvaguardas e mecanismos de mitigação (LGPD, art. 5º, XVII). A ANPD pode determinar sua elaboração (art. 38, *caput*). O conteúdo mínimo é: **(1)** a descrição dos tipos de dados coletados, **(2)** a metodologia usada para a coleta e para a garantia da segurança das informações e **(3)** a análise do controlador sobre as medidas, salvaguardas e mecanismos de mitigação de risco adotados (art. 38, parágrafo único). As seções 4, 5 e 6 abaixo seguem essa ordem.

O PLANO (§8) exige este relatório **antes do Argumenta com upload de arquivos** (F5-01) e, desde a versão 0.3, **antes de a pessoa poder salvar uma análise** (F5-10). Ele cobre também o que já existe: a análise de decisão **colada** como texto.

## 2. Identificação e escopo

| Item | Situação |
|---|---|
| Controlador (conta e uso) | Pessoa física responsável pelo Ratione, conforme T-01. Rever a titularidade antes de ativar a cobrança. |
| Papel quanto ao conteúdo das decisões | Hipótese de operador quando executa instruções do controlador. Verificar a finalidade e quem toma decisões em cada fluxo. |
| Suboperadores | Anthropic (modelo de IA, API); Google Cloud (hospedagem, Cloud Run em São Paulo); Supabase (banco e autenticação) **[CONFIRMAR a região e o contrato de cada um]** |
| Encarregado (art. 41) | José Bonifácio de Aguiar Santos Júnior · contato@nexojuris.ia.br. Designação formal informada pelo responsável em 17/12/2026. Suplência assinada informada pelo responsável. Instrumentos não examinados. Avaliação de conflito pendente. |
| Tratamento coberto | **Hoje:** análise de decisão colada, sob demanda, três etapas de IA, sem guarda do texto. **[FUTURO]:** envio de arquivos com armazenamento privado e extração (F5-01 e F5-02) e **salvar a análise, com a decisão completa, por escolha expressa da pessoa (F5-10, versão 0.3)**, ambos só depois da revisão deste relatório (seção 7) |
| Fora do escopo | Consultas comuns e cálculos sem conteúdo de terceiros enviado pelo usuário. Ver §3 para intimações e outras funções opcionais de IA. |

## 3. Descrição do tratamento

**Finalidade.** Ajudar profissionais e estudantes de Direito a localizar, numa decisão judicial que eles mesmos colam, a estrutura, as questões, as conclusões e os fundamentos, com o parágrafo de origem. É ferramenta de apoio: não decide nada sobre pessoa alguma e não gera perfil de titular.

**Fluxo** (`ARGUMENTA.md` §2):

1. A pessoa logada cola o texto e clica em "Analisar decisão" (nunca automático).
2. **No navegador**, o texto é segmentado em parágrafos e **pseudonimizado**: CPF, CNPJ, RG, OAB, número CNJ, e-mail, telefone, CEP, endereço com número e nomes de partes e advogados **rotulados** viram marcadores (`[PARTE_1]`, `[CPF_1]`…). A tabela de troca fica só na tela. A tela mostra o texto exatamente como será enviado e aceita outros nomes a ocultar.
3. O servidor recebe o texto já pseudonimizado, **confere de novo** com a mesma detecção e **recusa** (400) se ainda achar dado pessoal.
4. O servidor envia o texto à Anthropic (Claude Haiku 5.5), em três chamadas fechadas (estrutura, questões, fundamentos), **sem ferramentas e sem busca**.
5. A resposta volta com marcadores; os dados reais são restaurados **só na tela**.
6. No fluxo padrão, o Ratione não salva o texto nem a resposta para consulta posterior. O provedor tem regras próprias (R4). Ficam só o registro de uso e os metadados da análise (seção 4).
7. **Relação com o caso** (tarefa `relacionar-com-o-caso`, só quando a pessoa abre uma citação da análise no NormaViva ou no TeseMap e clica em "Relacionar com a minha questão"; desligada por padrão até ser medida): uma segunda chamada à mesma Anthropic, com o mesmo modelo e sem ferramentas, que leva **só a questão e a conclusão já pseudonimizadas pela análise** e o texto público do dispositivo ou do precedente, lido do banco. Não leva o texto da decisão. O servidor confere de novo a questão, descarta a resposta cujo trecho citado não esteja no texto da fonte, e nada fica guardado (só o registro de uso, com o destino e um hash curto da questão). É o mesmo tipo de tratamento das etapas acima, e os riscos R1 a R5 e R7 valem para ela.
8. **Leitura da intimação** (tarefa `ler-intimacao`, só quando a pessoa cola o texto de uma intimação no PrazoZero e clica em "Ler a intimação"; desligada por padrão): o navegador segmenta e **pseudonimiza** o texto (nomes, CPF, CNPJ, número do processo, e-mail, telefone e endereço viram marcadores), o servidor confere de novo e recusa dado pessoal detectável, e a mesma Anthropic, com o mesmo modelo e sem ferramentas, devolve o tribunal, o tipo e a data do evento e o prazo mencionado, cada um com o trecho do texto em que se baseia. O servidor descarta a resposta cujo trecho não esteja no texto; a pessoa confere cada campo antes de usar; nada fica guardado (só o registro de uso, com um hash curto do texto). Os riscos R1 a R5 valem para ela.

9. **Salvar a análise (F5-10, fluxo proposto e desligado).** O botão descrito a seguir ainda não está disponível. A prévia de desenvolvimento só simula a confirmação. Só a pessoa logada que **clica em "Salvar esta análise"** e confirma, a cada vez, o que será guardado, por quanto tempo e como excluir, tem a análise gravada. Guarda-se a **decisão completa**: os parágrafos, a tabela de troca com os **dados reais**, o resultado das três etapas e o selo de cada citação. A pessoa **escolhe o prazo** (30 dias, 6 meses, 1 ano ou até excluir) e pode ter **no máximo 10 análises salvas**; para salvar outra, exclui uma. O navegador envia o conteúdo ao servidor do Ratione **uma única vez, no momento do salvamento**; o servidor o **cifra (AES-256-GCM) antes de gravar** num armazenamento privado. Esse conteúdo **nunca vai à Anthropic**: a IA continua recebendo só o texto pseudonimizado, como na etapa 4. Ao reabrir uma análise salva, o servidor a decifra só para o dono e a tela volta ao estado de antes. Também guarda, em texto aberto no banco, **a lista dos identificadores públicos das normas e precedentes citados** (por exemplo, `LEI-13105-2015|corpo|art. 85`), que não são dado pessoal, para o NormaViva e o TeseMap avisarem "citado nas suas análises". O arquivo em Word ou PDF que a pessoa baixa (F5-09) é gerado no navegador e não passa por este fluxo.

**Base legal.** Para os dados da conta e do uso: execução de contrato (art. 7º, V) **[CONFIRMAR]**. Para o conteúdo das decisões, confirmar quem decide a finalidade de cada uso e a hipótese legal aplicável, inclusive para dados sensíveis. No Autos, a declaração do usuário não resolve a base legal de terceiros. Decisões judiciais públicas e dados tornados manifestamente públicos têm tratamento próprio (art. 7º, §§ 3º e 4º) **[CONFIRMAR com o advogado]**.

**Princípios do art. 6º** (resumo da análise; a necessidade e a segurança estão detalhadas nas seções 4 e 5):

| Princípio | Como é atendido |
|---|---|
| Finalidade, adequação | Uso só para a análise pedida; tarefas fechadas, sem conversa nem uso posterior |
| Necessidade | Pseudonimização antes do envio; sem guarda do conteúdo; só o hash fica |
| Transparência | Política de Uso de IA e de Privacidade; a tela mostra o que será enviado e o que foi trocado; resultado marcado como gerado por IA |
| Livre acesso | O usuário exporta e exclui os próprios dados (registro de uso, análises) |
| Qualidade dos dados | Cada resultado traz o parágrafo de origem; selo das citações (F5-04); avaliação com 30 decisões (F5-05) |
| Segurança, prevenção | Seção 4 |
| Não discriminação | A ferramenta não classifica pessoas nem decide sobre elas; analisa a estrutura de textos |
| Responsabilização | Registro de uso por chamada; este relatório; catálogo de tarefas versionado |

## 4. Tipos de dados e metodologia (art. 38, parágrafo único, itens 1 e 2)

### 4.1 Dados tratados

| Categoria | Dados | Titulares | Onde ficam | Retenção |
|---|---|---|---|---|
| Conta | E-mail, identificador, plano, aceites | Usuário | Supabase | Até a exclusão da conta |
| Registro de uso de IA (`ia_uso`) | Tarefa, data, resultado, tokens, custo, **hash** do texto (`decisao:<16 hex>`) e da mensagem | Usuário | Supabase | **13 meses** (limpeza diária) |
| Análises (`analises`) | Tipo, situação, rótulo opcional dado pelo usuário, quantidade de parágrafos; **nunca o texto** | Usuário | Supabase | **13 meses** |
| Texto pseudonimizado da decisão | Parágrafos da decisão, com marcadores no lugar dos dados pessoais rotulados | Partes, advogados, juízes, testemunhas, vítimas, terceiros citados | Em trânsito: navegador → servidor → Anthropic. **Não é guardado** pelo Ratione | Não retido pelo Ratione; retenção na Anthropic: ver risco R4 |
| Resposta do modelo | Estrutura, questões, fundamentos e citações, com marcadores | Idem | Só na tela do usuário | Não retida pelo Ratione |
| Logs estruturados na F9-09 local | Dados técnicos do evento sem referência, caminho concreto, mensagem bruta ou pilha de exceção. O hash de uso de IA pertence a outro registro. | Usuário | Google Cloud | 30 dias no destino padrão consultado. Verificar outros destinos e logs de acesso. |
| **[F5-10] Análise salva: conteúdo** | **Decisão completa com dados reais** (parágrafos, tabela de troca, resultado das etapas, selos das citações) | Partes, advogados, juízes, testemunhas, vítimas, terceiros citados, e o usuário | Armazenamento privado do Supabase, **cifrado** (AES-256-GCM, chave sob controle do Ratione) | **Escolhida pela pessoa:** 30 dias, 6 meses, 1 ano ou até excluir; no máximo 10 por usuário; exclusão a qualquer momento |
| **[F5-10] Análise salva: metadados** (`analises_salvas`) | Caminho opaco, tamanho, datas, rótulo opcional dado pela pessoa, **identificadores públicos das citações**; nunca o texto | Usuário | Supabase | Enquanto a análise existir |

**Dados sensíveis possíveis (art. 5º, II).** O Ratione não pede nem busca dado sensível, mas decisões judiciais frequentemente os trazem: **saúde** (ações de saúde, previdenciárias, acidentárias), **vida sexual** (crimes sexuais, violência doméstica), **origem racial ou étnica**, **opinião política**, **filiação sindical** (trabalhista). Também podem vir **dados de crianças e adolescentes**, de **vítimas** e de **processos em segredo de justiça**. O corpus de avaliação já tem casos de violência doméstica e de saúde (os do júri do TJAL tiveram os dados pessoais trocados à mão por marcadores antes de entrar no repositório, que é público).

### 4.2 Metodologia de coleta

- A coleta é **ativa e pelo próprio usuário**: o Ratione não busca decisões nem dados de terceiros. Só trata o que é colado.
- **Sem upload e, por padrão, sem armazenamento do texto.** Não há cache compartilhado do conteúdo (`guardaResultado: false`). **Exceção (F5-10):** a análise que a pessoa decide salvar, com confirmação expressa a cada vez.
- Limite por análise: 70.000 caracteres e 1.500 parágrafos; acima disso, recusa em vez de cortar.

### 4.3 Garantia de segurança das informações (art. 46)

| Medida | Estado |
|---|---|
| Pseudonimização no navegador, antes de qualquer envio, com a tabela de troca só na tela | Feita (`prepararDecisao`, `@ratione/argumenta`) |
| Segunda detecção no servidor, que recusa o texto com dado pessoal detectável | Feita (`validarEntrada`, `temDadoPessoal`) |
| Chave da IA só no servidor; modelo sem ferramentas, sem busca e sem acesso a outra base | Feita (`ferramentas: []`) |
| Só sob demanda e só logado; rota exige sessão (401 sem ela) | Feita |
| Cota por plano e teto de gasto; uma chamada de cada vez | Feita (`ia_reservar`) |
| Sem conteúdo integral em logs, nem no banco: só hashes e metadados | Feita |
| A análise aberta fica só na **memória da aba** do navegador (para as outras ferramentas mostrarem a relação com o caso e a pessoa voltar a ela); nunca em `localStorage`, `sessionStorage`, cookie, URL nem servidor, e some ao fechar a aba ou recarregar | Feita (`lib/caso/memoria.ts`, 05/11/2026) |
| Controle de acesso por linha (RLS) no banco: cada usuário lê o que é seu | Feita **[CONFIRMAR em revisão das políticas RLS de `ia_uso` e `analises`]** |
| Retenção mínima: limpeza diária de 13 meses para uso e análises | Decidida em 25/10/2026; **[CONFIRMAR que o `pg_cron` está agendado em produção]** |
| Criptografia em trânsito (HTTPS) | Padrão do Cloud Run e do Supabase **[CONFIRMAR]** |
| Acesso administrativo registrado | Existe painel administrativo com registro de ações (12 meses) **[CONFIRMAR o escopo do acesso a `ia_uso`]** |
| Resposta só cita parágrafos que existem; saída fora do formato é descartada | Feita (`conferirSaida`); 0 saídas descartadas em 90 chamadas na avaliação de 04/11/2026 |
| **[F5-10]** Análise salva: cifra AES-256-GCM no servidor antes de gravar, chave em segredo próprio, caminho como dado autenticado; armazenamento privado sem política; o banco só guarda metadados; RLS (cada pessoa lê só a própria linha); limite de 10 por usuário imposto também por gatilho no banco; exclusão pela pessoa, antes da exclusão da conta e por faxina agendada dos vencidos; nada em logs; só funciona com a flag `ARGUMENTA_SALVAR_LIGADO=sim` | Feita no código (06/11/2026), **desligada** até a aprovação deste relatório |

## 5. Análise de riscos e mitigação (art. 38, parágrafo único, item 3)

Escala: **probabilidade** (B baixa, M média, A alta) e **gravidade** (B, M, A) para o titular. O risco residual é a avaliação do controlador depois das medidas, e precisa de confirmação do responsável.

| # | Risco | Prob. | Grav. | Medidas atuais | Residual |
|---|---|---|---|---|---|
| R1 | **Nome sem rótulo passa pela pseudonimização** e chega à Anthropic (a detecção é por padrões e rótulos; "não pega todo nome no meio do texto") | M | M | Tela mostra o texto como será enviado; usuário acrescenta nomes a ocultar; segunda detecção no servidor; aviso nas Políticas | **Médio.** O detector auxilia e não garante, e a tela diz isso ao usuário. Medição parcial em 04/11/2026 (seção 7.2): o que sobra no texto enviado são nomes de magistrados, ministros, relatores e doutrinadores (agentes em função pública e autores citados), nomes de lugares e logradouro sem número; a taxa real de nome de parte que passa será medida depois do lançamento, porque o corpus já tem as partes mascaradas à mão |
| R2 | **Dado sensível, de criança ou processo em segredo de justiça** enviado pelo usuário | M | A | Aviso de que não se envia segredo de justiça; Termos transferem a base legal ao usuário; pseudonimização; sem guarda | **Médio.** Reforçar o aviso na tela antes do envio e, no upload, bloquear por padrão (seção 7.1, condição 3) |
| R3 | **Reidentificação por contexto**: pseudonimização não é anonimização, o contexto (fatos, datas, cidade, cargo) pode identificar a pessoa | M | M | Não guardamos o texto; o provedor recebe o texto sem tabela de troca; sem perfil de titular | **Médio.** Tratar o texto enviado como dado pessoal em todo o relatório |
| R4 | Retenção do provedor da API | M | M | Termos comerciais aceitos, sem acordo especial, segundo o responsável. A informação pública menciona até 30 dias com exceções. Ver [política de IA](POLITICA_DE_USO_DE_IA.md). | Pendente de comprovação da conta e das exceções. Não prometer retenção zero. |
| R5 | Transferência internacional | A | M | Pseudonimização no navegador. O DPA público integra os termos comerciais da Anthropic. | Confirmar o mecanismo aplicável ao Brasil, subprocessadores, locais, informações ao titular e instrumentos contratuais. Não presumir equivalência automática de cláusulas estrangeiras. |
| R6 | **Exposição de metadados** (`ia_uso`, `analises`, `rotulo` livre digitado pelo usuário, que pode conter nome) | B | M | RLS; sem texto; hash de 16 hex; limite de 80 caracteres no rótulo; retenção de 13 meses | **Baixo.** Avisar no campo do rótulo para não pôr nome de parte |
| R7 | **Resultado errado** (a IA pode errar, omitir ou inventar, inclusive citações) leva o usuário a erro que prejudica um terceiro | M | M | Aviso de IA em todo resultado; parágrafo de origem; selo das citações; avaliação com 30 decisões (dispositivo 26 a 29 de 30, questões 91 de 101, citações com número ausente em 0,3%) | **Médio.** A ferramenta não decide sobre o titular (não é decisão automatizada, art. 20) |
| R8 | **Acesso indevido** à conta do usuário ou ao painel administrativo | B | M | Sessão obrigatória; acesso administrativo restrito e registrado | **Baixo**, a confirmar |
| R9 | **Incidente de segurança** com dados de usuários | B | M | Metadados mínimos; sem conteúdo guardado; retenção curta | **Baixo.** Falta o procedimento escrito de resposta a incidente e de comunicação à ANPD e ao titular (art. 48), condição 5 da seção 7.1 **[FUTURO]** |
| R10 | **[FUTURO] Upload de arquivos**: guarda do documento integral, com dados pessoais e sensíveis de terceiros, fora do alcance da pseudonimização do navegador | A | A | Cifra AES-256-GCM antes de gravar; bucket privado; retenção de 7 dias; exclusão pelo usuário e antes da exclusão da conta; faxina por agendador (base pronta e desligada) | **Alto até que as cinco condições da seção 7.1 estejam cumpridas; depois, médio** |
| R11 | **[F5-10] Guarda da decisão completa com dados reais**: o Ratione passa a manter, a pedido da pessoa, o texto com nomes e dados de terceiros (partes, vítimas, crianças, dado sensível, processo em segredo de justiça), e o servidor o recebe sem pseudonimização no momento de salvar. É o oposto do desenho original ("a tabela de troca nunca sai do navegador") | M | A | Só por ação expressa e confirmada a cada vez; aviso de que não se salva segredo de justiça nem dado de criança sem base legal; cifra com chave sob controle do Ratione; armazenamento privado; RLS; prazo escolhido pela pessoa e limite de 10; exclusão em um clique, antes da exclusão da conta e por faxina; o conteúdo nunca vai à Anthropic nem a log; papéis sujeitos à avaliação da seção 2 | **Alto até que as condições da seção 7.3 estejam cumpridas; depois, médio.** O prazo "até excluir" é escolha da pessoa e depende da avaliação do advogado sobre os arts. 15 e 16 **[CONFIRMAR]** |

## 6. Conclusão do controlador (rascunho)

Com o tratamento de **hoje** (texto colado, pseudonimizado no navegador, sem guarda do conteúdo, com retenção de 13 meses só para metadados), o risco residual é **médio** e concentrado em três pontos: R1 (nome sem rótulo), R4 e R5 (provedor e transferência). Nenhum deles impede a operação em beta, **desde que** as pendências **[CONFIRMAR]** da seção 8 sejam resolvidas e que o aviso de segredo de justiça e de dado sensível apareça **antes** do envio.

O **upload de arquivos (R10)** só deve ser liberado quando as **cinco condições da seção 7.1** estiverem cumpridas. **Salvar a análise (R11, versão 0.3)** só deve ser liberado quando as **condições da seção 7.3** estiverem cumpridas; é a mudança de maior impacto desta versão, porque o Ratione passa a guardar, a pedido da pessoa, a decisão completa com dados reais. O que está na seção 7.2 (medição do detector e o restante) acompanha o uso e não o impede.

## 7. Condições para liberar o upload (F5-01 e F5-02)

**Revisão de 05/11/2026, por decisão do responsável.** A primeira versão tinha oito condições, e algumas pesavam mais do que a lei e o risco pedem. Agora cada item diz se vem **da lei** ou é **escolha de proteção** do responsável, e só o que a lei exige, mais os itens de baixo custo que mais reduzem o risco, impedem o lançamento.

### 7.1 Condições para ligar o upload (cinco)

| # | Condição | Origem | Estado (05/11/2026) | Quem |
|---|---|---|---|---|
| 1 | **Armazenamento privado e criptografado**, com chave sob controle do Ratione, acesso só do dono e da rotina de exclusão | Lei: medidas de segurança (art. 46) | **Feito.** Cifra AES-256-GCM no servidor antes de gravar (chave no Secret Manager, caminho como dado autenticado), bucket privado sem política, tabela só de metadados (nunca o nome nem o conteúdo). Migração aplicada, segredos criados, permissões dadas e agendador criado; upload **desligado** | Responsável (feito) |
| 2 | **Retenção curta e exclusão pelo usuário** em um clique | Lei: término do tratamento e eliminação dos dados (arts. 15 e 16) | Retenção de **7 dias**, exclusão pela rota `DELETE` e antes da exclusão da conta, faxina de vencidos por agendador a cada hora: **feitos**. **Falta** o botão na tela e o número de dias na Política de Privacidade | Ratione (tela e texto) |
| 3 | **Aviso antes do envio, com confirmação do usuário**: sem segredo de justiça, sem dado de criança, sem dado sensível sem base legal; e o aviso de que o detector de nomes ajuda e não garante | Escolha de proteção. A base legal do conteúdo é do usuário, que é o controlador dele (seção 3); o aviso reduz R2 e registra que ele foi avisado | **Falta** (faz parte da tela de envio) | Ratione (tela) |
| 4 | **DPA e retenção do provedor confirmados** (R4 e R5), com a Anthropic mantida como suboperador listado | Lei: transferência internacional (art. 33) | **Pendente**: conferir no console e nos termos da conta | Responsável |
| 5 | **Encarregado indicado e procedimento de incidente** de uma página (quem decide, quem comunica à ANPD e aos titulares) | Lei: encarregado (art. 41, cujo § 3º permite à ANPD dispensar conforme o porte **[CONFIRMAR com o advogado]**) e comunicação de incidente (art. 48) | **Pendente**: nome e canal do encarregado (seção 8); a página do procedimento é redigida pelo Ratione e aprovada pelo responsável | Responsável e Ratione |

### 7.2 Acompanham o uso, sem impedir o lançamento

- **Cobertura do detector de nomes (R1).** Medir a taxa real de nomes de parte que passam, com decisões brutas e a lista de nomes marcada por jurista; a ferramenta está pronta (`apps/web/scripts/cobertura-detector.ts`) e o resultado entra numa nova versão deste relatório. Enquanto isso, a tela mostra o texto como será enviado e traz o aviso da condição 3. O detector **não mascara magistrados, ministros, relatores nem doutrinadores citados** (decisão de projeto: são agentes públicos em função ou autores), nem logradouro sem número **[CONFIRMAR com o advogado se isso basta]**.
- **Pseudonimização antes da extração.** Feita quando possível. O documento é guardado inteiro e cifrado, e o texto que vai à IA passa pelo mesmo detector; a Política de Privacidade diz isso antes de o upload ligar.
- **Revisão por advogado de direito digital (T-03).** Confere os itens **[CONFIRMAR]** e a aplicação dos dispositivos citados. Esta versão 0.2 já cobre o upload; a aprovação do responsável a conclui.

### 7.3 Condições para ligar "salvar a análise" (F5-10, versão 0.3)

**Decisões do responsável (06/11/2026):** o prazo de retenção é **escolhido pela pessoa** (30 dias, 6 meses, 1 ano ou até excluir), o limite é de **10 análises salvas por usuário** (para salvar outra, exclui-se uma), e o que se guarda é a **decisão completa**. O profissional do Direito não é limitado além disso.

| # | Condição | Origem | Estado (06/11/2026) | Quem |
|---|---|---|---|---|
| 1 | **Armazenamento privado e cifrado, com chave sob controle do Ratione, acesso só do dono, limite imposto no banco e exclusão pela pessoa, antes da conta e por faxina de vencidos** | Lei: segurança (art. 46) e eliminação (arts. 15 e 16) | **Feito no código** e coberto por testes; falta aplicar a migração, criar o segredo da chave e o agendador (docs/deploy/CLOUD_RUN.md). Desligado | Responsável (infraestrutura) |
| 2 | **Aviso e confirmação expressa a cada salvamento**: o que será guardado (a decisão completa, com nomes reais), por quanto tempo (o prazo escolhido), que segredo de justiça e dado de criança não devem ser salvos sem base legal, e como excluir | Escolha de proteção; registra que a pessoa foi avisada (princípios da transparência e da finalidade) | **Falta** (tela de salvar) | Ratione |
| 3 | **Política de Privacidade e Termos atualizados**: o Ratione guarda o conteúdo como operador, só a pedido, pelos prazos que a pessoa escolhe; o que é cifrado; quem acessa (ninguém, salvo ordem legal); como excluir | Lei: transparência (art. 9º) | **Falta** | Ratione, com revisão do advogado |
| 4 | **Encarregado e procedimento de incidente** (condição 5 da seção 7.1), agora com a guarda do conteúdo | Lei: arts. 41 e 48 | **Pendente** | Responsável e Ratione |
| 5 | **Aprovação desta versão 0.3** e conferência, com o advogado, de: papel de operador na guarda; o prazo "até excluir"; guarda de processos em segredo de justiça e de dados de crianças | Responsável | **Pendente** | Responsável e advogado |

Enquanto as condições 2 a 5 não estiverem cumpridas, a flag `ARGUMENTA_SALVAR_LIGADO` fica em `nao` e a tela não mostra o botão.

### 7.4 Evidências locais do Autos (F9-06, 17/12/2026)

Registro técnico separado das decisões de 05 e 06/11. O ensaio usa contas e documentos fictícios em PGlite, objetos privados simulados em memória e chaves aleatórias de teste. A aprovação do texto colado não abrange esse uso. A aplicação publicada não recebeu migração, segredo, rota de gravação, botão de salvamento ou agendador do Autos.

| Condição | Evidência do ensaio | O que continua pendente |
|---|---|---|
| §7.1, itens 1 e 2 · arquivo original | O serviço `enviarDocumento` usa a cifra existente. O teste apaga o original com `apagarDocumento` e verifica o descarte da versão dependente. Vencimento e antecipação do prazo bloqueiam reabertura. | Conferir a infraestrutura autorizada, a exclusão pela interface e a política do novo uso. |
| §7.1, item 3 · aviso de envio | `avisoOriginalAutos` informa a retenção, o descarte dos derivados, as restrições de conteúdo e a limitação do detector. O serviço exige confirmação específica. | Apresentar e validar o aviso antes de qualquer envio real. |
| §7.1, itens 4 e 5 · terceiros e incidente | Nenhum provedor ou serviço remoto participou. | Confirmar contratos, retenção e transferência aplicáveis ao novo uso, responsável, canal e procedimento de incidente. |
| §7.3, item 1 · salvamento | O servidor local cifra o conteúdo da versão com AES-256-GCM. O contexto autenticado inclui proprietário, identificador opaco e versão. A conta lê só metadados por RLS. Houve reabertura após reiniciar o banco, recusa de cifra alterada e teste de nova tentativa de faxina. | Decidir limites de tamanho e quantidade para Autos, custódia e rotação da chave, retenção em backups e execução periódica da limpeza. Validar o ambiente de destino. |
| §7.3, item 2 · confirmação por versão | `avisoAutos` identifica o conteúdo guardado, o prazo e como apagar. Cada versão exige confirmação para aquele identificador e prazo. Confirmar o original não confirma o salvamento. | Conferir apresentação e compreensão na interface. O protocolo local não constitui comprovante de aceite obtido de uma pessoa. |
| §7.3, itens 3 a 5 · governança | A documentação técnica descreve o ensaio. Os termos e a política pública permanecem inalterados. | Revisar política, termos, finalidade, papéis, prazos e condições de exclusão. Obter as aprovações do responsável e do advogado para o novo tratamento. |

**Escopo do descarte.** No ensaio, cada gravação escolhe de um a sete dias. A versão inteira vence no primeiro prazo entre o escolhido e os das fontes vinculadas. O texto extraído, os excertos, as peças normalizadas, os pedidos, as notas e o histórico de revisão fazem parte do mesmo conteúdo cifrado. As apreciações de teses reabrem como rascunho. Não há índice de texto nem exportação persistente do servidor. O teste inspeciona metadados e respostas e observa o console do serviço na falha simulada. Não se verificaram logs de provedores, cópias externas ou eliminação física de backups.

**Revisão de F9-08.** A faxina também elimina os vínculos da versão expirada. Para impedir a reutilização de números de versão após o descarte, a migração local `20261217000002_autos_sequencia.sql` mantém apenas o identificador da conta, o identificador opaco dos autos e o último número usado em `autos_sequencias`. Excluir explicitamente os autos ou a conta remove esse contador. A política de retenção desses metadados continua sujeita à revisão antes de qualquer ativação.

Remover uma pasta ou um favorito solta apenas a referência. Remover um original ou uma análise de decisão vinculada descarta a versão dependente. Apagar os autos não exclui os originais. A exclusão da conta remove as linhas em cascata. Os serviços existentes continuam responsáveis pelos arquivos privados antes de excluir a conta. Os prazos de F5-10 não foram modificados.

**Decisão operacional.** Manter a persistência desligada. A opção de leitura de Autos continua limitada ao exemplo sintético. As evidências acima não autorizam a guarda de autos reais.

### 7.5 Atualização de 17/12/2026 após a publicação da estrutura

A seção 7.4 e as tabelas datadas acima registram o corte dos ensaios anteriores. Para a situação atual da condição 5 do §7.1 e da condição 4 do §7.3, vale a avaliação abaixo. A [PR 265](https://github.com/junior-aguiar-eng/Ratione/pull/265) foi integrada e as duas migrações do Autos foram aplicadas em produção em 17/12. As três tabelas estavam vazias na conferência de metadados, com RLS habilitada. Os buckets de documentos e análises são privados. O piloto e a guarda de versões reais permanecem desligados.

| Condição | Evidência local desta revisão | Estado de liberação |
|---|---|---|
| Atendimento e resposta a incidentes | Canal e designação informados. O responsável confirmou ato de suplência assinado. Há um [roteiro para uma pessoa](RESPOSTA_INCIDENTES.md). | Conferir os atos, avaliar conflito e testar canal e procedimento. A identificação ainda não foi publicada. |
| §7.1 · original | Aviso de retenção e confirmação específica antes da leitura do multipart. Acesso condicionado a sessão identificada e conta ativa. Exclusão antecipada e limpeza separadas da autorização para gravar. | Prévia de interação apenas em desenvolvimento. Não habilitar envio real. |
| §7.3 · gravação | A confirmação do original não autoriza guardar decisão ou versão. O servidor confere finalidade, versão do aviso e prazo. No Autos, também confere identificador e número da versão. | Homologar fim a fim com material sintético. O recibo da interface não comprova sozinho a vontade da pessoa nem resolve a base legal. |
| Guarda e descarte | O responsável escolheu de um a sete dias por versão, com exclusão antecipada e limite pela primeira fonte. A tela da conta oferece inventário e exclusão. Logs estruturados descartam mensagens e pilhas de exceção, referência e caminho concreto. | Um agendador de documentos estava habilitado a cada hora. A ampliação para versões e análises ainda é local. Confirmar execução, tratamento de cópias e descarte após restauração. |
| Contratos e transferências | Aceite comercial e ausência de acordo especial informados. Documentos públicos consultados na data desta revisão. | Obter evidências restritas da conta e completar o [registro por fornecedor](PRIVACIDADE_AUTOS.md). |
| Transparência e governança | Minutas e textos locais atualizados. | Revisão jurídica, adequação da vigência e comunicação da nova versão. O administrador verifica limites de armazenamento, chaves, backups e recuperação. |

**Gestão individual e porte.** A [avaliação do art. 4º da Resolução CD/ANPD 2/2022](PRIVACIDADE_AUTOS.md#avaliação-de-pequeno-porte) considera o uso restrito com possíveis decisões reais identificáveis. A nota de risco residual da seção 6 não decide o enquadramento. O limite econômico parece compatível, mas faltam comprovação e conclusão sobre alto risco. Manter o canal, a indicação e os prazos ordinários. Reavaliar antes de usar processos reais. O responsável pode executar o roteiro e documentar a decisão uma única vez. Manter a revisão T-03 como verificação pontual do projeto.

**Verificação complementar de 18/12/2026.** A F9-10 exercita a sequência de confirmações, a cifra de originais e versões, o isolamento por conta, o reinício de um banco descartável e a exclusão. O [exercício de incidente](RESPOSTA_INCIDENTES.md#exercício-local-de-18122026) cobre a resposta a falha parcial na limpeza. As evidências se limitam a PGlite, armazenamento em memória e sessões simuladas. O ensaio não comprova o prazo de backups dos prestadores, a entrega de mensagens ou a operação em produção.

Aprovação deste novo uso pendente. Não houve ativação, migração remota ou publicação nas etapas F9-09 e F9-10.

## 8. Pendências do responsável

| # | O que decidir ou conferir |
|---|---|
| 1 | Titularidade do serviço (pessoa física ou jurídica) e papel na LGPD (operador ou controlador conjunto) |
| 2 | Conferir os instrumentos existentes e o canal, documentar conflitos e completar a avaliação de porte. Não presumir dispensa nem exigir nova indicação já formalizada. |
| 3 | Arquivar evidência do regime da API e do mecanismo de transferência internacional para a conta em uso (R4 e R5). |
| 4 | Revisão das políticas RLS de `ia_uso` e `analises`, agendamento do `pg_cron` e escopo do acesso administrativo |
| 5 | Prazo de retenção dos arquivos: **decidido, 7 dias** (condição 2 da seção 7.1) |
| 6 | Revisão desta minuta por advogado de direito digital e conferência da redação vigente de cada dispositivo citado antes de publicar |
| 7 | Aprovar a versão 0.2, com as cinco condições da seção 7.1 |
| 8 | **[0.3]** Aprovar "salvar a análise" (F5-10) com as condições da seção 7.3, e decidir com o advogado: o prazo "até excluir", a guarda de processos em segredo de justiça e a redação do aviso antes de salvar |

## 9. Histórico

| Versão | Data | Quem | Mudança |
|---|---|---|---|
| 0.1 | 04/11/2026 | Minuta redigida a partir do código e dos documentos do produto | Primeira versão |
| 0.1 | 04/11/2026 | Responsável | Confirmou o RIPD do Argumenta como está; os itens **[CONFIRMAR]** e a revisão por advogado seguem em aberto (seção 8) |
| 0.2 | 05/11/2026 | Responsável decidiu; minuta ajustada | Seção 7 reescrita: de oito para cinco condições para ligar o upload, cada uma com a origem (lei ou escolha de proteção); a medição do detector e a revisão passam a acompanhar o uso |
| 0.3 | 06/11/2026 | Responsável decidiu; minuta ajustada | Nova finalidade: salvar a análise (F5-10), com a decisão completa, por escolha expressa. Prazo de retenção escolhido pela pessoa, limite de 10 análises, exclusão em um clique. Acrescentados: item 9 do fluxo, linhas da seção 4.1, medida da seção 4.3, risco R11 e seção 7.3. Desligado até a aprovação |
| 0.4 | 17/12/2026 | Minuta técnica | Atualização do Autos, retenção, contato, controles, evidências e pendências (§7.5). |
| 0.5 | 18/12/2026 | Minuta técnica | Gestão individual, avaliação de porte e suplência informada. Preservados os controles e o bloqueio de documentos reais no Autos. |

**Aprovação:** [NOME_RESPONSAVEL] · [DATA]

**Lei lida (versão compilada do Planalto, 04/11/2026):** Lei 13.709/2018, arts. 5º, II, VI, VII e XVII; 6º; 7º, V e §§ 3º e 4º; 15; 16; 20; 33; 38; 41; 46; 48. A redação vigente de cada um deve ser reconferida pelo advogado antes de publicar.
