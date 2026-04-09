# ─── Stage 1: Build React app ─────────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# ─── Stage 2: Serve with lightweight static server ────────────────────────────
FROM node:20-alpine

RUN npm install -g serve

COPY --from=builder /app/build /app

EXPOSE 3000

# -s: single-page app mode (fallback to index.html for client-side routing)
CMD ["serve", "-s", "/app", "-l", "3000"]
