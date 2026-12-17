# Privacidade do Autos · Dossiê para revisão

**Corte em 17/12/2026.** Esta minuta prepara a revisão. O uso de documentos reais no Autos permanece bloqueado. O repositório é público. Guardar atos assinados, contratos, evidências de conta, listas de titulares e registros de incidente em arquivo restrito, fora do Git. Aqui ficam somente a situação e as referências públicas.

## Decisões e lacunas

| Assunto | Evidência | Antes de ativar |
|---|---|---|
| Encarregado | O responsável informou designação formal de José Bonifácio de Aguiar Santos Júnior e autorizou a divulgação do canal contato@nexojuris.ia.br. | Conferir data, referência, assinatura, atribuições e disponibilidade do instrumento. Validar recebimento e publicar o contato após a revisão. |
| Ausências | Segundo o responsável, não há substituto. | Designar formalmente um substituto para ausências, impedimentos e vacância. Não atribuir o papel por presunção. |
| Autonomia | A mesma pessoa aparece como responsável pelo serviço e encarregado. | Documentar as decisões de tratamento que a pessoa toma e a análise concreta de conflito. Delegar funções incompatíveis ou rever a indicação se necessário. |
| Prazo | O responsável escolheu de um a sete dias por versão, limitado pelo primeiro vencimento das fontes, com exclusão antecipada. | Confirmar a comunicação desse prazo, a exclusão no ambiente de homologação e o tratamento de backups e contadores. |
| Incidentes | [Procedimento e responsabilidades](RESPOSTA_INCIDENTES.md) preparados. | Aprovar o procedimento e exercitar comunicação e recuperação com dados fictícios. |
| Política e Termos | Texto local 1.3, sem publicação. | Revisar papéis, bases de tratamento, comunicação de mudança, destino das transferências, vigência e arquivo das versões anteriores. |
| Fornecedores | O responsável informou aceite dos termos comerciais da Anthropic sem acordo especial de retenção. | Arquivar evidência da organização efetivamente usada. Obter confirmação do mecanismo de transferência, local de processamento, retenção e subprocessadores. |

## Registro das operações propostas

| Operação | Dados, finalidade e acesso | Retenção e descarte |
|---|---|---|
| Conta e pedidos do titular | Identificação da conta e contatos para autenticação e atendimento. O responsável pelo Ratione decide sobre essas finalidades. | Conferir identidade de modo proporcional. Responder sem anexar peças ao e-mail. Registrar decisão e conclusão no ambiente restrito. |
| Envio de original | Documento pode conter dados de terceiros. Só por solicitação confirmada. A cifra é aplicada antes de guardar. A extração posterior não torna anônimo o original. | Até sete dias ou exclusão anterior. Nunca usar o nome do arquivo como índice. |
| Extração e leitura | Texto, páginas, trechos e tabela de substituições. Uso mínimo para identificar peças. A tabela de substituições da leitura fica no cliente. | Manter o processamento local até aprovação. Descartar cache e resultados temporários no fim. O texto derivado salvo acompanha a versão. |
| Guarda de versão | Texto extraído, pedidos, excertos, notas, apreciações e histórico em conteúdo cifrado. Acesso do proprietário ativo por serviço autorizado. | Prazo escolhido a cada gravação. Apagar uma fonte remove versões dependentes. Apagar só a pasta solta o vínculo. O número da última versão permanece com os identificadores opacos até exclusão dos autos ou da conta. |
| Consulta e impressão | Metadados mínimos para gerir prazos e exclusão. Relatório gerado no navegador, incluindo rascunhos da sessão. | Cópias baixadas ficam sob controle de quem as gerou. O inventário da conta não inclui peças, textos extraídos nem caminho de armazenamento. |
| IA externa | Nenhum envio de arquivo do Autos autorizado. No Argumenta, a decisão colada passa pela pseudonimização no navegador. | Separar os prazos da plataforma dos prazos do provedor. Não prometer exclusão do provedor em sete dias. |

Para cada finalidade envolvendo terceiros, confirmar antes da liberação quem decide os fins e os meios, quais instruções regem o serviço, quais categorias de titulares e dados são necessárias e a hipótese legal correspondente. A confirmação de uma operação na tela não resolve a base legal para dados de terceiros. A relação de operador do conteúdo é uma hipótese de trabalho sujeita a revisão.

## Evidência contratual a reunir

- **Anthropic.** O [DPA público](https://www.anthropic.com/legal/data-processing-addendum) integra os [termos comerciais](https://www.anthropic.com/legal/commercial-terms). As cláusulas europeias ali referidas não comprovam sozinhas a adoção das cláusulas da ANPD. Confirmar o instrumento aplicável ao Brasil, inclusive o papel de suboperador, os países e os canais de incidente. O centro de privacidade informa exclusão em até 30 dias na API, com exceções. A documentação técnica distingue modelos e recursos. Não há evidência de retenção zero na conta.
- **Supabase.** Projeto em São Paulo, RLS nas tabelas e buckets privados conferidos por metadados. Conferir [DPA](https://supabase.com/legal/dpa), região de suporte e subprocessadores, [backups](https://supabase.com/docs/guides/platform/backups), retenção e descarte após restauração. Uma restauração deve reaplicar vencimentos e exclusões antes de reabrir o acesso.
- **Google Cloud.** Registrar a adesão e o enquadramento nos termos brasileiros do [adendo de tratamento](https://cloud.google.com/terms/data-processing-addendum). Conferir região, suporte, retenção de logs e acesso administrativo. O bucket de logs padrão indicou 30 dias. Esse valor não certifica todos os destinos de logs.
- **Resend e ImprovMX.** Conferir contratos, países, destinatários, retenção, suporte e canal de incidentes. Não incluir nomes de partes ou peças em notificações e pedidos por e-mail.

### Mensagem para conferência com o provedor de IA

> Para a organização que opera a API do Ratione, solicitamos confirmação escrita do DPA aplicável, dos países de tratamento e subprocessadores, do instrumento utilizado para transferências internacionais originadas no Brasil e da retenção efetiva de mensagens, respostas, registros de segurança e cópias de segurança. Favor esclarecer exceções, uso para treinamento, procedimentos de exclusão e prazos e canal para notificar incidentes ao cliente. Não encaminharemos documentos judiciais nesta consulta.

## Modelos internos para preencher fora do repositório

**Suplência.** O agente de tratamento [identificação] designa [nome ou razão social e pessoa responsável] para substituir o encarregado nas ausências, impedimentos e vacância, a partir de [data]. Atribuições incluem atender titulares e a ANPD, orientar as equipes, assessorar a análise de incidentes e documentar as providências. Terá acesso restrito aos recursos necessários e autonomia técnica. Registrar canal, forma de acionamento, vigência, data e assinaturas do responsável e do substituto.

**Conflito de interesses.** Registrar atividades acumuladas, poder decisório sobre finalidades, meios, fornecedores e retenção, riscos à independência, medidas de segregação, quem decide na hipótese de impedimento, conclusão fundamentada, responsável pela avaliação e data de revisão. Não declarar ausência de conflito sem essa avaliação.

**Pedido de titular.** Protocolo, data do pedido, canal, verificação mínima de identidade, finalidade e papel do Ratione, dados buscados, ação, prazo, destinatário autorizado, resposta e conclusão. Para confirmação ou acesso, observar a alternativa de resposta imediata simplificada ou declaração completa em até 15 dias. Para conteúdo de cliente na condição de operador, avisar o controlador e documentar a assistência. Não solicitar o processo inteiro para identificar o pedido.

**Incidente.** Identificador, data da descoberta e da ciência do controlador, natureza, categorias e população afetada, avaliação de risco, medidas, responsável, decisão, teor e meios das comunicações, protocolos, justificativa de eventual atraso ou não comunicação, encerramento e data de revisão do registro.

**Referências** — [Registro de leitura oficial](../produto/VERIFICACAO_FONTES.md#29-privacidade-do-autos), [RIPD](RIPD_ARGUMENTA.md) e [procedimento de incidentes](RESPOSTA_INCIDENTES.md).
