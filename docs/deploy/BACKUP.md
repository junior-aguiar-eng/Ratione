# Recuperação do banco do Ratione · F9-11

**Operação em 18/12/2026.** Após a integração da [PR #269](https://github.com/junior-aguiar-eng/Ratione/pull/269) e autorização específica, o operador ativou a cópia diária do banco em máquina local. A publicação do site e o agendamento na máquina são independentes. O repositório mantém um modelo de tarefa desabilitado para novas instalações. Não há sincronização com Drive.

### Como conferir a instalação existente

No perfil do operador, abrir o Agendador de Tarefas e localizar a tarefa diária do Ratione. Conferir a ação, o diretório de trabalho, o último resultado e a próxima execução. Na pasta de trabalho ficam `execucoes.log` (horário UTC e código), `ultima-copia.json` (último sucesso), o diretório `copias` e a instalação isolada da ferramenta. Não publicar esses arquivos. Um recibo antigo não comprova a execução de hoje. Não criar outra tarefa nem gerar outra chave para a instalação atual.

- O leitor dedicado usa TLS com verificação do servidor, transação somente leitura por padrão e acesso entre contas para a cópia. O PostgreSQL exige leitura das tabelas mesmo para obter o bloqueio de leitura das quatro que fornecem apenas a estrutura. A checagem confirmou leitura das 26 tabelas, nenhuma concessão de escrita nelas e ausência de leitura de `auth.users` e `storage.objects`. A conta pode consultar as colunas cifradas, mas não recebeu as chaves da aplicação.
- O acesso local à pasta foi restrito ao operador. Credencial e chave ficam protegidas pelo Windows no contexto do usuário. A ação prepara a chave para o processo e fecha o arquivo temporário ao terminar. Preservar o perfil e suas chaves de proteção. A recuperação após perda da máquina depende de custódia independente da chave e das cópias. Essa recuperação não foi demonstrada.
- Uma execução direta e outra iniciada pelo Agendador geraram arquivos distintos. Ambos foram reabertos, autenticados e lidos integralmente pelo `pg_restore` com a saída descartada. Conferiram-se 22 entradas de dados e a exclusão das quatro tabelas temporárias. A restauração em outro banco usou somente dados sintéticos.

## Repetir o ensaio

Na raiz, com as dependências do projeto instaladas, Docker local e a imagem `postgres:18-alpine` já disponível, use clientes PostgreSQL 18 no PATH. No Windows, se necessário, acrescente a pasta `bin` da instalação à sessão.

~~~powershell
$env:Path = "C:\Program Files\PostgreSQL\18\bin;$env:Path"
pnpm --filter @ratione/db exec tsx --test src/backup/backup.test.ts
pnpm --filter @ratione/db homologar:backup
~~~

O segundo comando de teste cria um contêiner temporário com porta aleatória em loopback e senha aleatória. Não baixa imagens. Aplica as migrações ao banco de origem e prepara outro banco com os mesmos usuários fictícios, os papéis de teste e a extensão `unaccent`. A chave de ensaio, a cópia e o contêiner são descartáveis. A suíte normal de testes dispensa Docker.

O ensaio executa o comando da tarefa sem registrá-la. Inclui 100 itens de maior volume além dos dois usados na conferência de acesso por conta. Compara os dados recuperados, o inventário de tabelas e os sinalizadores de RLS. Confere a preservação do contador de versões e a ausência das linhas de guarda curta. Exige a recusa de arquivo truncado e destino ocupado. Uma tabela nova ou a ausência de `cobrancas` deve impedir a publicação de outra cópia e preservar a anterior.

## O que é recuperável

- O `pg_dump` em formato customizado inclui o esquema `public`, seus dados persistentes, funções, sequências, políticas e permissões. Inclui dados pessoais como perfis, itens salvos, casos e históricos. A cópia requer controle de acesso mesmo cifrada.
- Excluem-se as **linhas** de `documentos`, `analises_salvas`, `autos_versoes` e `autos_referencias`, inclusive descendentes. Sem os objetos não se devem restaurar caminhos ou vínculos órfãos. Preserva-se `autos_sequencias` para evitar reutilização de números. Uma mudança no conjunto de tabelas interrompe a cópia. Ao alterar o esquema, revisar a classificação em [operacao.ts](../../packages/db/src/backup/operacao.ts) e repetir a homologação.
- Ficam fora os buckets, o conteúdo dos Autos, o Auth, os gatilhos em `auth.users`, papéis globais, extensões externas ao esquema, agendamentos, segredos e configurações do provedor. O Ratione depende do [procedimento do Supabase](https://supabase.com/docs/guides/platform/backups) e de recuperação independente das identidades com os UUIDs compatíveis. Esta cópia isolada não recompõe o serviço inteiro nem permite voltar a qualquer instante (PITR).
- O arquivo usa AES-256-GCM com IV aleatório de 96 bits, nome autenticado e tag de 128 bits. **Preserve o nome exato** inclusive ao recuperar da lixeira. O programa limita o dump a 512 MiB e usa várias vezes esse volume em RAM. Se exceder, a execução falha. Não grava dump em claro. Proteja também o disco, a paginação e a conta do Windows.

## Preparação operacional em ambiente autorizado

1. Usar um checkout estável e revisado. Criar pasta exclusiva e vazia para as cópias, fora do repositório, em disco local, inicialmente fora de qualquer sincronização. Restringir a pasta e os segredos ao operador. O programa não detecta se uma pasta já está sincronizada.
2. Gerar **uma única vez** 32 bytes aleatórios binários para a chave, sem exibi-los. Guardar separadamente em cofre e manter cópia de recuperação offline, testada. Usar arquivo com extensão `.rtn-chave` fora do projeto e de toda árvore sincronizada. Não reutilizar a chave do Argumenta. A perda da chave inviabiliza a recuperação. Na troca, usar outra pasta e preservar a chave anterior até revisar e expirar suas cópias.
3. Configurar no contexto do operador os caminhos absolutos `RATIONE_BACKUP_PASTA` e `RATIONE_BACKUP_CHAVE`, além de `PGHOST`, `PGPORT`, `PGUSER` e `PGDATABASE`. Usar usuário de leitura com acesso suficiente a todas as linhas e [arquivo de senha do PostgreSQL](https://www.postgresql.org/docs/18/libpq-pgpass.html) restrito ao operador. Não colocar senhas em argumentos, scripts, XML ou logs. Deixar `PGSERVICE` e `PGHOSTADDR` ausentes. A tarefa herda o ambiente do usuário, não as variáveis temporárias de um terminal.
4. Por padrão a origem deve ser `127.0.0.1`. Origem remota exige autorização separada, validação de custo e privacidade, certificado confiável, `PGSSLMODE=verify-full` e opção explícita `RATIONE_BACKUP_REMOTO=autorizado`. Usar conexão direta ou pool de sessão compatível. Não apontar o ensaio à produção.
5. Em ambiente de teste configurado, `pnpm --filter @ratione/db backup copiar` confere o índice de 26 tabelas e os dados previstos para 22 delas. O `pg_restore` lê o corpo completo e descarta o SQL sem executá-lo. Só então a rotina grava o arquivo cifrado `.rtn` e autentica sua leitura antes da rotação. A saída informa nome, bytes e quantidade removida. Um erro retorna código 1 sem reproduzir stderr do banco.

Se houver falha, conferir acesso e versão dos clientes, permissões, cobertura, integridade, memória e espaço. Uma cópia vencida que não puder ser autenticada permanece para inspeção. A rotina tenta remover as demais vencidas e informa a rotação incompleta no final. A nova cópia já existe nesse caso e cada repetição pode gerar outro arquivo. Investigar arquivos `.parcial` sem tratá-los como restauráveis.

Para gerar a chave **apenas no preparo autorizado**, após configurar o caminho privado e restringir o diretório, este exemplo não imprime a chave e falha se o arquivo já existir.

~~~powershell
node -e "const fs=require('node:fs'); fs.writeFileSync(process.env.RATIONE_BACKUP_CHAVE,require('node:crypto').randomBytes(32),{flag:'wx',mode:0o600})"
~~~

### Agendamento no Windows

~~~powershell
$tarefa = & ./scripts/backup-tarefa.ps1
$tarefa.Settings | Format-List Enabled,StartWhenAvailable,RestartCount,MultipleInstances
$tarefa.Triggers | Format-List StartBoundary,DaysInterval
~~~

O script apenas monta a definição em memória. O horário é 04h30 locais, diário, com sessão interativa, privilégios limitados, recuperação de horário perdido e duas novas tentativas a intervalos de 15 minutos. Ignora sobreposição e limita a execução a uma hora. A definição nasce desabilitada. Na instalação existente, a ação local fornece as credenciais protegidas antes de chamar o mesmo comando do modelo.

Conferir diariamente o último resultado, a existência de uma cópia válida com menos de 24 horas e o espaço livre. Tratar atraso ou erro como incidente. O objetivo de perda máxima de 24 horas depende de execuções bem-sucedidas. Computador desligado ou sem sessão pode ampliar a perda. Não há alerta remoto. Repetir o ensaio mensalmente e após mudanças de versão ou de chave.

### Recuperação em quarentena

1. Isolar o destino, sem aplicativo, envio de e-mails, cobranças ou tarefas. Usar apenas arquivos de origem confiável. Um dump pode executar SQL. Preservar os originais, conferir o nome e selecionar a chave correspondente.
2. Preparar um banco local novo, esquema público vazio, papéis, extensões, funções do Auth e identidades correspondentes. Usar `PGHOST=127.0.0.1`, porta local sem túnel, banco `ratione_restauro_<sufixo>` e usuário restrito a essa instância. Sem os UUIDs de origem, as chaves estrangeiras podem impedir a restauração.
3. Rodar `pnpm --filter @ratione/db backup restaurar "CAMINHO_ABSOLUTO_DA_COPIA"`. Após a autenticação completa, o `psql` confere se há relações, funções ou tipos em `public` e recusa o destino ocupado. Manter acesso exclusivo durante a conferência e a restauração. O [pg_restore](https://www.postgresql.org/docs/18/app-pgrestore.html) executa uma transação sem limpeza, com os objetos criados sob o usuário da restauração. Em falha, manter o acesso fechado e investigar em outro banco vazio.
4. Comparar contagens, permissões, políticas, proprietários das funções privilegiadas, relações, gatilhos externos, sequências, extensões e versões de migração. Conferir isolamento por conta e reconstituir integrações externas em procedimento separado. Não habilitar acesso com a identidade do operador de restauração.
5. Antes de qualquer retorno, reconciliar exclusões posteriores à cópia com registros independentes, reaplicar os vencimentos e a limpeza por prazo e validar que registros excluídos não reapareceram. Sem evidência dessas exclusões, manter a quarentena. Revisar com o responsável conforme [privacidade do Autos](../juridico/PRIVACIDADE_AUTOS.md). Não há promoção automática.

## Espaço e custo incremental

Premissas de 18/12/2026. Uma cópia diária, sem repetições. A rotina remove arquivos autenticados da mesma chave com sete dias ou mais após verificar a cópia nova. Planejar folga para a oitava cópia, falhas e rotação. No [Drive para computador](https://support.google.com/drive/answer/10838124?hl=pt-BR), mudanças podem se propagar. A [lixeira](https://support.google.com/drive/answer/2375102?hl=pt-BR) pode reter arquivos por mais 30 dias consumindo quota. Isso não garante eliminação em sete dias nem proteção contra exclusão sincronizada.

| Arquivo diário | 7 ativos | 7 ativos + 30 na lixeira | Saída mensal se o banco enviar o mesmo volume por dia |
|---:|---:|---:|---:|
| 50 MB | 350 MB | 1,85 GB | 1,5 GB |
| 100 MB | 700 MB | 3,7 GB | 3 GB |
| 500 MB | 3,5 GB | 18,5 GB | 15 GB |

**Local** — R$ 0 de contratação adicional com equipamento e disco existentes. Energia, rede, operação e cofre não foram cotados. **Drive** — incremento de R$ 0 dentro da quota contratada, se futuramente autorizado. Não sincronizar chaves, credenciais ou o projeto. Confirmar adequação contratual, acesso, lixeira, retenção e risco de propagação antes de enviar qualquer dado. A quota do Google One vale para Drive, Gmail e Fotos. Os [créditos mensais de desenvolvedor](https://developers.google.com/profile/help/benefits) são separados e não entram neste cálculo.

**Supabase** — usar a [saída sem cache](https://supabase.com/docs/guides/platform/manage-your-usage/egress) observada, que pode superar o arquivo comprimido. A franquia é compartilhada com outros usos. Free oferece 5 GB e está sujeito a restrições em caso de excesso. Pro inclui 250 GB e, quando faturável, cobra US$ 0,09/GB adicional. Com 15 GB de saída adicional e 5 GB remanescentes no Pro, a estimativa é US$ 0,90. Sem franquia restante seriam US$ 1,35. Nenhum crédito Google abate a conta do Supabase. Não se mediram produção ou franquia restante. O orçamento deve ser revisto antes de conectar a origem.
