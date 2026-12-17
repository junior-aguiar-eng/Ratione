# Imagem do site (apps/web) para o Cloud Run. Build a partir da raiz do monorepo:
#   docker build -t ratione-web \
#     --build-arg NEXT_PUBLIC_SUPABASE_URL=... --build-arg NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=... .
# As NEXT_PUBLIC_* são públicas e entram no JavaScript do navegador no build; a chave de serviço
# (SUPABASE_SERVICE_ROLE_KEY) NUNCA entra na imagem: o Cloud Run a injeta do Secret Manager ao rodar.

# A imagem-base é fixada pelo digest (node:26-slim em 05/11/2026): a mesma imagem em todo build. O Dependabot propõe a troca (docker, mensal).
FROM node:26-slim@sha256:abe7e5a82b61a8ef67b315b85497c9e65173387ccf2f4a029248184b8e020be5 AS build
WORKDIR /repo
# Mesma versão do pnpm fixada em package.json ("packageManager")
RUN npm install -g pnpm@11.19.0
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY apps/web/package.json apps/web/
COPY packages/argumenta/package.json packages/argumenta/
COPY packages/autos/package.json packages/autos/
COPY packages/core/package.json packages/core/
COPY packages/db/package.json packages/db/
COPY packages/normaviva/package.json packages/normaviva/
COPY packages/prazozero/package.json packages/prazozero/
COPY packages/tesemap/package.json packages/tesemap/
RUN pnpm install --frozen-lockfile
COPY . .
ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
# "sim" mostra o botão da explicação por IA; o servidor também precisa estar ligado (docs/produto/EXPLICACAO_IA.md)
ARG NEXT_PUBLIC_IA_EXPLICACAO
# "sim" mostra a análise de decisão por IA no Argumenta; o servidor também precisa de IA_ARGUMENTA_LIGADA=sim (ou IA_EXPLICACAO_LIGADA=sim)
ARG NEXT_PUBLIC_ARGUMENTA_IA_LIGADA
# "sim" mostra o botão "Relacionar com a minha questão"; o servidor também precisa de IA_RELACAO_LIGADA=sim (docs/produto/IA_TAREFAS.md)
ARG NEXT_PUBLIC_IA_RELACAO
# "sim" mostra o campo "Colar a intimação" no PrazoZero; o servidor também precisa de IA_INTIMACAO_LIGADA=sim (docs/produto/IA_TAREFAS.md)
ARG NEXT_PUBLIC_IA_INTIMACAO
# "sim" mostra o botão "Explicar com IA" no TeseMap; o servidor também precisa de IA_PRECEDENTE_LIGADA=sim (docs/produto/IA_TAREFAS.md)
ARG NEXT_PUBLIC_IA_PRECEDENTE
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm --filter web build

FROM node:26-slim@sha256:abe7e5a82b61a8ef67b315b85497c9e65173387ccf2f4a029248184b8e020be5
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=8080
COPY --from=build --chown=node:node /repo/apps/web/.next/standalone ./
COPY --from=build --chown=node:node /repo/apps/web/.next/static ./apps/web/.next/static
USER node
EXPOSE 8080
CMD ["node", "apps/web/server.js"]
