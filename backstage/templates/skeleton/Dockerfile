# Stage 1: Build
FROM node:16 AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install --only=production

COPY . .

RUN npm run build

# Stage 2: Production
FROM node:16-slim

ARG APP_NAME=${{ values.name }}

ENV NODE_ENV=production \
    PORT=7007 \
    APP_NAME=${APP_NAME}

WORKDIR /app

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules

RUN useradd -m appuser && chown -R appuser:appuser /app

USER appuser

EXPOSE $PORT

CMD ["node", "dist/index.js"]