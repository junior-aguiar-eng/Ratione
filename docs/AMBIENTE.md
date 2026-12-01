# Ambiente na nuvem (Claude Code na web)

Configure em claude.ai/code → seletor de ambiente → editar ambiente. Esta página não contém valores secretos.

## 1. Script de setup
Cole no campo de setup do ambiente. Ele roda antes de cada sessão e é idempotente.

```bash
#!/usr/bin/env bash
set -euo pipefail
# Node 26 (o CI usa 26); instala via nvm se a imagem trouxer outra versão
if ! node --version 2>/dev/null | grep -q '^v26'; then
  export NVM_DIR="$HOME/.nvm"
  [ -s "$NVM_DIR/nvm.sh" ] || curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
  . "$NVM_DIR/nvm.sh" && nvm install 26 && nvm alias default 26
fi
# pnpm fixado em package.json
npm install -g pnpm@11.19.0
pnpm install --frozen-lockfile
# Tipos de rota do Next, exigidos pelo typecheck
pnpm --filter web exec next typegen
# O oráculo do PrazoZero usa só a biblioteca padrão do Python 3;
# o fetch_oficial.py (verificação de fontes) precisa destas dependências
python3 -m pip install --quiet -r scripts/requirements.txt
```

## 2. Variáveis de ambiente de teste
Os testes (`pnpm test`) não precisam de nenhuma. Cadastre só se for rodar a aplicação ou scripts de carga, e só com valores de **teste** (projeto Supabase de desenvolvimento, nunca o de produção):

| Variável | Para que serve |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL do projeto Supabase de teste |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | chave pública do Supabase de teste |
| `SUPABASE_URL` | URL usada pelos scripts de carga |
| `SUPABASE_SERVICE_ROLE_KEY` | só se for testar carga no Supabase de teste |
| `SITE_URL` | origem da aplicação (ex.: `http://localhost:3000`) |
| `RATIONE_ORIGEM_PUBLICA`, `RATIONE_HOSTS_CONFIADOS` | origem pública e hosts aceitos |
| `NEXT_PUBLIC_IA_EXPLICACAO`, `NEXT_PUBLIC_IA_RELACAO`, `NEXT_PUBLIC_IA_PRECEDENTE`, `NEXT_PUBLIC_IA_INTIMACAO`, `NEXT_PUBLIC_ARGUMENTA_IA_LIGADA` | chaves que ligam recursos de IA; deixe desligadas |
| `ANTHROPIC_API_KEY` | só se for testar a IA; prefira deixar vazia |

Não cadastre `RESEND_API_KEY`, `LEMBRETES_SEGREDO`, `DOCUMENTOS_LIMPEZA_SEGREDO` nem `RATIONE_ADMIN_USUARIO_IDS` de produção.

## 3. Acesso à rede
Nível recomendado: **restrito (padrão)**, com os registros de pacotes:
- `registry.npmjs.org` (pnpm e dependências), `pypi.org` e `files.pythonhosted.org` (dependências do `fetch_oficial.py`), `nodejs.org` e `raw.githubusercontent.com` (só se o setup precisar instalar o Node 26).
- Os testes não chamam APIs externas. Para coletas (`pnpm coletar`, `coletar:stj`, `importar:stf`) e para verificar fontes com `scripts/fetch_oficial.py`, seriam necessários `www.planalto.gov.br`, `legis.senado.leg.br`, `*.stj.jus.br` e `portal.stf.jus.br`; libere só numa sessão que for coletar.

## 4. Checklist de verificação
- [ ] Abrir uma sessão na nuvem neste repositório, no ambiente configurado.
- [ ] O setup terminou sem erro (ver o log do início da sessão).
- [ ] `/skills` lista `etapa`, `passagem`, `revisar` e `atualizar-projeto`.
- [ ] `/agents` lista `revisor` e `depurador`.
- [ ] `/plugin` mostra `context7` e `frontend-design` habilitados.
- [ ] `/etapa --teste` lê o PLANO e o PROGRESSO e apresenta o plano sem editar nada.
- [ ] `pnpm typecheck && pnpm test` roda na sessão.
