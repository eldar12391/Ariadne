# ── Stage 1: Build ────────────────────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

# Copy dependency files first (better layer caching)
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci --prefer-offline

# Copy source
COPY . .

# Build
RUN npm run build

# ── Stage 2: Serve ────────────────────────────────────────────────────────────
FROM nginx:stable-alpine AS runner

# Copy built assets
COPY --from=builder /app/dist /usr/share/nginx/html

# Custom nginx config for SPA routing
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

LABEL org.opencontainers.image.title="Ariadne ARG Toolkit"
LABEL org.opencontainers.image.description="Modular web toolkit for ARG and CTF puzzle-solving"
LABEL org.opencontainers.image.source="https://github.com/eldar12391/Ariadne"

CMD ["nginx", "-g", "daemon off;"]
