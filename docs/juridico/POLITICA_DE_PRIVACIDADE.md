# POLÍTICA DE PRIVACIDADE — RATIONE

**Versão:** [VERSAO] · **Vigência:** [DATA_VIGENCIA]

> RASCUNHO PARA REVISÃO DO ADVOGADO RESPONSÁVEL. Fundamento: Lei 13.709/2018 (LGPD).
> **Atualizado em 25/10/2026 conforme o código e os documentos do produto** (`docs/produto/PLANOS_E_COBRANCA.md`, `docs/produto/ARGUMENTA.md`, `docs/produto/IA_TAREFAS.md`). Itens marcados **[CONFIRMAR]** dependem de decisão ou de conferência do responsável; **[FUTURO]** descreve o que ainda não está no ar (cobrança, envio de arquivos).

---

## 1. Quem somos
**Controlador dos dados da conta** — José Bonifácio de Aguiar Santos Júnior, responsável pelo Ratione.
**Encarregado pelo tratamento de dados pessoais** — José Bonifácio de Aguiar Santos Júnior. Canal público — contato@nexojuris.ia.br. Descreva seu pedido sem anexar o processo nem credenciais.

## 2. Nossos papéis
| Situação | Nosso papel | Observação |
|---|---|---|
| Dados da sua conta, uso da Plataforma e cobrança | **Controlador** | Definimos finalidades e meios |
| **Documentos e dados que você envia** para análise | **Operador quando atuamos sob instruções do controlador** | Verificar quem define a finalidade e os meios de cada operação. O texto colado no Argumenta não fica salvo pelo Ratione para consulta posterior. O provedor tem prazo próprio. **[CONFIRMAR o enquadramento por finalidade antes do uso real no Autos]** |

## 3. Dados que tratamos
| Categoria | Exemplos | Origem |
|---|---|---|
| Cadastro | Nome, e-mail, senha (armazenada em *hash*), profissão, OAB (opcional), preferências | Você |
| Uso | Cálculos, normas e teses salvas, histórico, configurações | Você / Plataforma |
| Uso de IA | Plano da conta e, por análise ou explicação: ferramenta, data e hora, resultado, tokens, custo, hash do texto enviado, quantidade de parágrafos e nome opcional da análise. **Sem o texto nem o resultado** | Plataforma |
| Conteúdo enviado | Texto de decisão colado para análise por IA, que **pode conter dados pessoais de terceiros**; hoje é pseudonimizado no navegador e **não é guardado**. Envio de arquivos e guarda de versões no Autos **[BLOQUEADOS PARA REVISÃO]** | Você |
| Pagamento | Plano, status, histórico de cobranças, últimos dígitos e bandeira do cartão (tokens do operador) | Operador de pagamento |
| Técnicos | IP, dispositivo, navegador, registros de acesso, erros | Automático |
| Comunicação | Mensagens de suporte e relatos de erro | Você |

**Não coletamos** intencionalmente dados pessoais sensíveis para fins próprios. Documentos enviados por você **podem** conter tais dados; ver itens 2 e 7.

## 4. Finalidades e bases legais (LGPD, art. 7º)
| Finalidade | Base legal |
|---|---|
| Criar e manter a conta; prestar as ferramentas | Execução de contrato (inc. V) |
| Cobrança, emissão de documento fiscal, prevenção de fraude | Execução de contrato; obrigação legal (inc. II); legítimo interesse (inc. IX) |
| Segurança, auditoria e prevenção a abuso | Legítimo interesse (inc. IX) |
| Cota do plano, controle de custo e histórico de uso de IA | Execução de contrato (inc. V) |
| Administração do serviço: totais de uso e custo, lista de contas com e-mail parcialmente oculto, suspensão e reativação (com registro) | Legítimo interesse (inc. IX) **[CONFIRMAR]** |
| Alertas de prazo e comunicações do serviço | Execução de contrato |
| Comunicações de novidades e marketing | **Consentimento** (inc. I), revogável |
| Análises estatísticas e melhoria do produto (agregadas) | Legítimo interesse (inc. IX), com **minimização**; analytics não essencial só com consentimento |
| Cumprimento de ordem legal ou judicial | Obrigação legal (inc. II) |
| Defesa em processos | Exercício regular de direitos (inc. VI) |

## 5. Compartilhamento (operadores e fornecedores)
Compartilhamos dados **somente na medida necessária** com:
- **Banco de dados e login:** Supabase (São Paulo).
- **Hospedagem:** Google Cloud, Cloud Run (São Paulo); registros técnicos por 30 dias, em localização global.
- **E-mail transacional:** Resend. **Encaminhamento do e-mail de contato:** ImprovMX.
- **Provedor de IA** (somente quando você usa recursos de IA): **Anthropic**, conforme a **Política de Uso de IA**. Google e OpenAI **não** são usados.
- **Pagamentos [FUTURO]:** Mercado Pago, quando a cobrança for ligada.
- **Autoridades**, quando exigido por lei.

Não há ferramenta de monitoramento de erros de terceiros nem de estatística de uso. **Não vendemos dados pessoais.**

## 6. Transferência internacional (LGPD, art. 33)
Os prestadores podem tratar dados fora do Brasil. A página de transparência precisa identificar destino, finalidade, duração, compartilhamentos, salvaguardas e responsabilidades de cada operação. **[PENDENTE]** Confirmar os mecanismos aplicáveis e publicar o quadro antes de iniciar o novo tratamento. Consultar [dossiê](PRIVACIDADE_AUTOS.md).

## 7. Documentos enviados e recursos de IA
- Antes do envio ao provedor de IA, a **pseudonimização é feita no seu navegador**: identificadores formatados (CPF, CNPJ, RG, OAB, e-mail, telefone, CEP, endereço, número de processo) e nomes de partes e advogados indicados por rótulos viram marcadores; o servidor **recusa** o envio se ainda detectar dado pessoal. Ela **reduz, mas não elimina** riscos: **não pega todo nome** no meio do texto.
- O Ratione não guarda o texto colado e o resultado de uma análise transitória. A gravação futura de uma decisão ou de uma versão dos Autos exige ação e confirmação próprias. Um original pode conter nomes reais mesmo se uma cópia de leitura for pseudonimizada.
- A API comercial da Anthropic tem regime próprio de retenção e exceções. A conta não tem acordo especial de retenção. Ver a seção 4 da Política de Uso de IA.
- **Você** deve ter base legal para enviar dados de terceiros e **não deve enviar** documentos em segredo de justiça ou sob sigilo sem autorização.
- Não registramos o **conteúdo integral** dos documentos em logs.

## 8. Retenção
| Dado | Prazo |
|---|---|
| Conta, itens salvos e casos (pastas de Meu espaço) | Enquanto a conta estiver ativa; exclusão em até [30] dias após o pedido |
| **Registro de uso de IA e histórico de análises** | **13 meses**, depois apagados automaticamente (e antes, com a exclusão da conta) |
| Avisos de prazo | Até 30 dias depois do vencimento, ou antes, se você os apagar |
| Registro das ações administrativas (suspensão e reativação) | **12 meses**; se a conta é excluída antes, o registro fica sem a identificação dela |
| Avisos de pagamento do operador (Mercado Pago) **[FUTURO]** | 90 dias; servem só para não processar o mesmo aviso duas vezes |
| Arquivo original, quando habilitado | Até sete dias ou exclusão antecipada. Cifrado antes de guardar. |
| Versão de Autos, quando habilitada | Um a sete dias, escolhidos por gravação, ou até o primeiro vencimento ou exclusão de uma fonte vinculada. Inclui textos extraídos, pedidos, análises derivadas e notas. A exclusão da pasta não apaga os autos. A exclusão dos autos preserva os originais. |
| Contador das versões | Identificadores opacos de conta e autos e último número usado até exclusão explícita dos autos ou da conta. |
| Decisão individual salva no Argumenta, quando habilitada | 30, 183 ou 365 dias ou até exclusão, conforme a escolha da pessoa para aquela análise. Independente do prazo dos Autos. |
| Cobrança e documentos fiscais | Enquanto a conta existir, você vê e baixa suas cobranças. **Depois da exclusão da conta, guardamos só o registro financeiro de cada cobrança (identificador do pagamento, valor, situação, meio de pagamento, datas e plano), sem ligá-lo a você, por 5 anos [CONFIRMAR o prazo com o contador]**, por obrigação legal (LGPD, art. 16, I). Depois, apagamos automaticamente. **[PUBLICAR em versão própria com a ativação da cobrança.]** |
| Registros de acesso | **Prazo legal aplicável** (Marco Civil da Internet) |
| Backups | Até [X] dias após a exclusão |

## 9. Seus direitos (LGPD, art. 18)
Você pode, a qualquer tempo e mediante requisição a contato@nexojuris.ia.br: confirmar a existência de tratamento; **acessar**; **corrigir**; **anonimizar, bloquear ou eliminar**; pedir **portabilidade**; obter informação sobre **compartilhamento**; saber das consequências de **não consentir**; **revogar o consentimento**; **opor-se** a tratamento em desconformidade; e **peticionar à ANPD**.
Em Minha conta, consulte os prazos e a exclusão antecipada. O download inclui dados cadastrais e de uso e um resumo dos arquivos, análises salvas e versões vigentes, sem o conteúdo das peças. As versões aparecem agrupadas por autos, com o próximo vencimento. Vencida a última versão, o contador remanescente fica fora da lista. Para pedir sua exclusão, use o canal de privacidade.

Para confirmação ou acesso, a resposta simplificada é imediata ou a declaração completa é fornecida em até 15 dias do pedido. Quando operador, o Ratione encaminha a demanda ao controlador competente e documenta a assistência.

## 10. Segurança
Adotamos medidas técnicas e organizacionais, incluindo: **criptografia em trânsito e em repouso**, controle de acesso por usuário (isolamento de dados), senhas com *hash*, **segredos fora do código**, monitoramento, **backups** e revisão de dependências. Nenhum sistema é totalmente imune; em caso de **incidente relevante**, comunicaremos a **ANPD** e os titulares nos termos da LGPD (art. 48).

## 11. Crianças e adolescentes
A Plataforma é destinada a **maiores de 18 anos**. Não coletamos intencionalmente dados de menores.

## 12. Decisões automatizadas
Não tomamos decisões **exclusivamente automatizadas** que afetem seus direitos (LGPD, art. 20). Resultados de IA são **sugestões** sujeitas à sua revisão.

## 13. Cookies
Ver **Política de Cookies**.

## 14. Alterações
Alterações relevantes serão comunicadas com antecedência razoável por e-mail e na Plataforma.

## 15. Contato
contato@nexojuris.ia.br · [ENDERECO]
