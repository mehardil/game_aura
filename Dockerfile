# syntax=docker/dockerfile:1

# ---- Build stage -----------------------------------------------------
FROM node:20-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund --fetch-retries=5 --fetch-retry-maxtimeout=120000

COPY . .

# Vite inlines VITE_* vars at build time, so they must be build args.
ARG VITE_JAZZCASH_PAYMENT_URL=""
ARG VITE_WHATSAPP_NUMBER="923001234567"
ARG VITE_SITE_URL="https://gameaura.pk"
ARG VITE_DEFAULT_TRAILER_ID=""

ENV VITE_JAZZCASH_PAYMENT_URL=$VITE_JAZZCASH_PAYMENT_URL \
    VITE_WHATSAPP_NUMBER=$VITE_WHATSAPP_NUMBER \
    VITE_SITE_URL=$VITE_SITE_URL \
    VITE_DEFAULT_TRAILER_ID=$VITE_DEFAULT_TRAILER_ID

RUN npm run build

# ---- Runtime stage ---------------------------------------------------
FROM nginx:1.27-alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/ >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]
