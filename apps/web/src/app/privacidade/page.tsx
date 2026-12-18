import Link from 'next/link';
import PageHeader from '../../components/PageHeader';
import { ContatoDoEncarregado, Destaque, Documento, LinhaDeVersao, Lista, Secao } from '../../components/Documento';
import { ENCARREGADO, RESPONSAVEL } from '../../lib/legal';

export const metadata = { title: 'Privacidade | Ratione' };

const link = 'text-brand-text underline underline-offset-2';

export default function PrivacidadePage() {
  return (
    <div className="mx-auto w-full max-w-[84ch] [overflow-wrap:anywhere]">
      <PageHeader eyebrow="Transparência" title="Privacidade" description="O que o Ratione guarda sobre você, por quê, com quem e como apagar." />
      <Documento>
        <LinhaDeVersao />

        <Secao numero={1} titulo="Quem cuida dos seus dados" id="encarregado">
          <p>
            <Destaque>{RESPONSAVEL.nome}</Destaque>, pessoa física responsável pelo Ratione, é o controlador dos dados da conta e do uso da plataforma.
          </p>
          <div className="rounded-lg border bg-surface p-5">
            <h3 className="font-semibold text-ink">Encarregado pelo tratamento de dados pessoais</h3>
            <p className="mt-2">{ENCARREGADO.nome}</p>
            <ContatoDoEncarregado />
            <p className="mt-2 text-sm text-ink-soft">Para fazer um pedido ou relatar um incidente, descreva o ocorrido sem anexar peças,
              senhas, documentos de identidade ou dados de clientes.</p>
          </div>
        </Secao>

        <Secao numero={2} titulo="O que guardamos e para quê">
          <p>
            Os cálculos do PrazoZero são feitos no seu navegador: o que você digita nele não vai ao servidor, a menos que você escolha salvar
            (item abaixo). A exceção são os recursos de inteligência artificial, descritos no item 3. O uso exige uma conta. Com ela, guardamos:
          </p>
          <Lista>
            <li>
              <Destaque>Conta:</Destaque> e-mail e senha. A senha é guardada de forma criptografada (hash) e nós não a vemos. Para criar e manter
              a conta e permitir o acesso (execução de contrato, LGPD, art. 7º, V). Também guardamos a versão dos Termos que você aceitou e quando (prova do aceite; legítimo interesse e exercício regular de direitos, art. 7º, IX e VI).
            </li>
            <li>
              <Destaque>Perfil (opcional):</Destaque> nome, atuação, número da OAB (declaratório, não verificado), tribunal e UF padrão. Para
              preencher as ferramentas por você; você pode deixar em branco ou apagar.
            </li>
            <li>
              <Destaque>Registros em &ldquo;Meu espaço&rdquo;:</Destaque> título, descrição curta, ferramenta, link interno e data do que você
              salvar. O título pode trazer texto que você digitou (por exemplo, o nome de um ato); <Destaque>não escreva nome de partes, número
              de processo nem dado de cliente</Destaque>.
            </li>
            <li>
              <Destaque>Casos em &ldquo;Meu espaço&rdquo;:</Destaque> o nome que você der a cada pasta e quais registros você pôs em cada uma. Para organizar o
              que você salvou. <Destaque>Use um nome que só você entenda: não escreva nome de parte, número de processo nem dado de cliente.</Destaque>
              O texto das decisões que você analisa não entra no caso.
            </li>
            <li>
              <Destaque>Uso dos recursos de inteligência artificial:</Destaque> o plano da conta e, a cada análise ou explicação, a ferramenta
              usada, a data e a hora, o resultado (gerada, falhou ou recusada), a quantidade de tokens e o custo, um código (hash) do texto
              enviado, a quantidade de parágrafos da decisão e o nome que você der à análise (opcional). <Destaque>O texto da decisão e o
              resultado da análise não ficam guardados.</Destaque> Para aplicar a cota do seu plano e mostrar o seu histórico em &ldquo;Meu
              uso&rdquo; (execução de contrato, art. 7º, V).
            </li>
            <li>
              <Destaque>Avisos por e-mail:</Destaque> o nome que você deu ao aviso, o tribunal, a data do vencimento, quais avisos escolheu
              (3 dias e 1 dia antes) e quando cada e-mail foi enviado. Para enviar o aviso que você pediu.
            </li>
            <li>
              <Destaque>Registros técnicos de acesso:</Destaque> endereço IP, navegador, data, hora e endereço da página acessada, mantidos pelos
              serviços de hospedagem e de login para segurança e para investigar erros (legítimo interesse, art. 7º, IX). Nossos próprios
              registros de erro não incluem corpo de requisição, cookies, e-mail, senha, token nem texto digitado por você.
            </li>
          </Lista>
          <p>
            Não usamos ferramentas de estatística de uso nem de publicidade, não colocamos serviços de terceiros que rastreiam você e não vendemos
            dados pessoais. A pessoa responsável pelo Ratione, em área restrita, vê totais de uso e custo e uma lista de contas com o e-mail
            parcialmente oculto, as datas de cadastro e do último acesso, e pode suspender ou reativar uma conta; essas ações ficam registradas.
            Os resultados de inteligência artificial são sugestões para você conferir, e não tomamos decisões automatizadas sobre você.
          </p>
        </Secao>

        <Secao numero={3} titulo="Inteligência artificial">
          <p>
            Os recursos de inteligência artificial funcionam em tarefas fechadas (sem conversa aberta) e só quando você os aciona. A disponibilidade das tarefas varia por ferramenta. Confira o que será enviado antes de pedir a análise.
          </p>
          <Lista>
            <li>
              <Destaque>Argumenta:</Destaque> o texto que você cola é dividido em parágrafos e, <Destaque>no seu navegador, antes do envio</Destaque>,
              identificadores como CPF, CNPJ, RG, OAB, e-mail, telefone, CEP, endereço, número de processo e nomes de partes e advogados
              indicados por rótulos (&ldquo;Autor:&rdquo;, &ldquo;em face de&rdquo;) são trocados por marcadores. A tabela de troca fica só na sua tela,
              que mostra os dados reais para você, e o servidor recusa o envio se ainda detectar dado pessoal. A detecção é automática e{' '}
              <Destaque>não pega todo nome que aparece no meio do texto</Destaque>: confira o que será enviado, acrescente os nomes que faltarem à
              lista de ocultação e <Destaque>não envie documento em segredo de justiça</Destaque>. A conferência de citações consulta apenas a
              citação na base pública, sem enviar a decisão à IA.
            </li>
            <li>
              <Destaque>Explicação por IA no NormaViva e no TeseMap:</Destaque> para explicar um dispositivo de lei ou
              um precedente, só o texto público da norma ou do precedente vai ao modelo. Nenhum dado seu é enviado; a explicação gerada sobre o
              texto público pode ficar em cache para reutilização em consultas futuras ao mesmo texto.
            </li>
            <li>
              <Destaque>Leitura de intimação no PrazoZero e relação com o caso:</Destaque> quando habilitadas, a leitura de
              intimação colada aplica a mesma pseudonimização no navegador antes do envio e recusa no servidor texto com dado pessoal detectável; a relação
              com o caso envia apenas a questão e a conclusão já pseudonimizadas pela análise do Argumenta junto ao texto público da fonte.
            </li>
            <li>
              O texto que você envia (na decisão colada e, quando habilitados, na intimação ou na questão do caso) serve apenas para gerar a
              resposta. Ele e o resultado não ficam guardados no servidor: ficam só na aba do navegador e podem permanecer durante a navegação interna até você recarregar ou fechar a aba.
              Guardamos só o registro de uso descrito no item 2.
            </li>
          </Lista>
          <p>
            A Anthropic processa os pedidos enviados à API do Claude. O Ratione não possui acordo especial de retenção.
            A <a className={link} href="https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data">política comercial do provedor</a> prevê
            exclusão das entradas e respostas da API em até 30 dias, com exceções, inclusive por obrigação legal ou fiscalização de uso.
            Não presuma retenção zero. Excluir dados no Ratione não antecipa automaticamente o descarte pelo provedor.
          </p>
        </Secao>

        <Secao numero={4} titulo="Com quem compartilhamos">
          <p>Só com os prestadores necessários para o serviço funcionar (operadores):</p>
          <Lista>
            <li>
              <Destaque>Supabase</Destaque> (banco de dados e login): região de São Paulo. Guarda a conta, o perfil, os registros e os avisos.
            </li>
            <li>
              <Destaque>Anthropic</Destaque> (modelos de inteligência artificial): recebe o texto pseudonimizado das decisões que você manda
              analisar e o texto dos dispositivos que você pede para explicar, só para gerar a resposta. Pode processar dados fora do Brasil.
            </li>
            <li>
              <Destaque>Google Cloud</Destaque> (hospedagem do site): servidor em São Paulo. Os registros técnicos de acesso, mantidos por 30 dias,
              ficam em localização global do Google Cloud, que pode ser fora do Brasil.
            </li>
            <li>
              <Destaque>Resend</Destaque> (envio de e-mail): recebe o seu endereço, o assunto e o texto da mensagem para entregar os e-mails de
              confirmação de conta, de nova senha e dos avisos de prazo (o texto do aviso traz o nome que você deu a ele). Pode processar dados
              fora do Brasil.
            </li>
            <li>
              <Destaque>ImprovMX</Destaque> (encaminhamento de e-mail do endereço de contato): recebe e repassa as mensagens que você enviar ao
              canal do titular, com o seu endereço e o que escrever. Pode processar dados fora do Brasil.
            </li>
            <li>Autoridades, quando a lei exigir.</li>
          </Lista>
          <p>
            Para solicitar informações sobre países de destino, prestadores, prazos e garantias contratuais, escreva para <ContatoDoEncarregado />.
            Não inclua o conteúdo de um processo no pedido.
          </p>
        </Secao>

        <Secao numero={5} titulo="Por quanto tempo guardamos" id="retencao">
          <p>
            <Destaque>Autos em demonstração.</Destaque> O exemplo usa material fictício. Não insira dados reais nas notas.
            Os rascunhos ficam na aba e podem sair na impressão. As cópias que você imprimir ou baixar ficam sob seu controle.
          </p>
          <p>
            <Destaque>Arquivos reais e guarda de versões continuam bloqueados para revisão.</Destaque> A proposta prevê
            guardar o original cifrado por até sete dias. O envio do original e a gravação de cada versão exigirão confirmações distintas.
            Sua versão poderá conter nomes, textos extraídos, pedidos, notas e análises.
          </p>
          <p>
            Você poderá escolher de um a sete dias por versão. Vale o prazo que terminar primeiro, incluindo o vencimento das fontes.
            A versão vencida deixa de abrir e entra na limpeza periódica. Excluir uma fonte apaga as versões dependentes.
            Excluir só a pasta mantém os autos. Excluir os autos preserva os originais.
            Até excluir os autos ou a conta, o sistema conserva os identificadores da conta e dos autos e o último número de versão.
            Quando a última versão vencer, esses dados deixam de aparecer na lista. Para pedir a exclusão deles, use o canal do encarregado.
          </p>
          <Lista>
            <li>Conta, perfil e registros salvos: enquanto você não os apagar nem excluir a conta.</li>
            <li>Avisos de prazo: até 30 dias depois do vencimento, quando são apagados automaticamente, ou antes, se você os apagar.</li>
            <li>Registro de uso dos recursos de inteligência artificial e histórico de análises: 13 meses, depois são apagados automaticamente.</li>
            <li>Registro das ações administrativas (suspensão e reativação de contas): 12 meses, depois são apagados automaticamente.</li>
            <li>
              Excluir a conta remove, de uma vez, o cadastro, o perfil, os registros, os avisos e o registro de uso de inteligência artificial. Cópias de segurança do prestador de banco de dados
              podem manter os dados por um período limitado depois disso.
            </li>
            <li>Registros técnicos de acesso do Google Cloud: 30 dias. Registros de login e de e-mail seguem o prazo de cada prestador.</li>
          </Lista>
        </Secao>

        <Secao numero={6} titulo="Seus direitos e como exercê-los">
          <p>A LGPD (art. 18) garante, entre outros, confirmação do tratamento, acesso, correção, eliminação, portabilidade e informação sobre compartilhamento. Em &ldquo;Minha conta&rdquo; você pode, sem falar com ninguém:</p>
          <Lista>
            <li>corrigir o perfil e trocar a senha;</li>
            <li>baixar os dados da conta e um resumo dos arquivos, análises salvas e versões vigentes, sem o conteúdo das peças.
              As versões aparecem agrupadas por autos, com o próximo vencimento de cada grupo.</li>
            <li>ver o histórico de uso de inteligência artificial em &ldquo;Meu uso&rdquo;;</li>
            <li>consultar prazos e solicitar a exclusão antecipada em <Link href="/conta#dados" className={link}>Minha conta</Link>, além de apagar registros e avisos;</li>
            <li>excluir a conta por completo (pede a senha atual e não pode ser desfeito).</li>
          </Lista>
          <p>
            Para outros pedidos, escreva para <ContatoDoEncarregado />. Para confirmação ou acesso, a resposta simplificada é imediata ou a declaração completa é fornecida em até 15 dias a partir do pedido. Você também pode recorrer à ANPD.
          </p>
        </Secao>

        <Secao numero={7} titulo="Segurança">
          <p>
            A conexão com o site é protegida por HTTPS. Cada conta só acessa os próprios dados: o isolamento é feito no banco de dados e testado
            automaticamente. As chaves de acesso aos serviços ficam fora do código. Nenhum sistema é totalmente imune; em caso de incidente
            relevante, comunicaremos você e a ANPD nos termos da LGPD (art. 48).
          </p>
        </Secao>

        <Secao numero={8} titulo="Cookies e armazenamento no seu navegador" id="cookies">
          <p>Usamos só o que o site precisa para funcionar. Nada serve a publicidade ou a medição de uso.</p>
          <Lista>
            <li>
              <Destaque>Cookie de sessão do login</Destaque> (do Supabase, com nome começando por <code>sb-</code>): mantém você conectado até você
              sair. Essencial; sem ele não há como entrar.
            </li>
            <li>
              <Destaque><code>ratione_tema</code></Destaque>: lembra se você escolheu o tema claro ou escuro. Fica neste navegador até você limpar.
            </li>
            <li>
              <Destaque><code>ratione_historico_recente</code></Destaque>: itens que foram salvos neste navegador antes de você ter conta. Se você
              aceitar, eles passam para a conta e são apagados daqui.
            </li>
          </Lista>
          <p>
            Como não usamos cookies de medição nem de publicidade, não há banner de consentimento. Você pode bloquear ou apagar cookies e o
            armazenamento local nas configurações do navegador, mas sem o cookie de sessão não é possível manter o login. As fontes de letra são
            servidas pelo próprio site.
          </p>
        </Secao>

        <Secao numero={9} titulo="Crianças e adolescentes">
          <p>O Ratione é destinado a maiores de 18 anos. Não coletamos dados de menores de propósito; se souber de algum caso, avise.</p>
        </Secao>

        <Secao numero={10} titulo="Mudanças nesta política">
          <p>
            Antes de lançar qualquer funcionalidade que envolva envio de arquivos, cobrança ou outro uso de inteligência artificial além do
            descrito acima, esta política será atualizada com as novas regras (armazenamento, retenção, exclusão e prestadores). Mudanças relevantes serão comunicadas na plataforma
            e por e-mail, e a versão e a data acima serão atualizadas. Os <Link href="/termos" className={link}>Termos de uso</Link> também
            se aplicam.
          </p>
        </Secao>
      </Documento>
    </div>
  );
}
