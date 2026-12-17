FROM oven/bun:1.4.5-debian AS builder
WORKDIR /app
COPY . .
RUN bun install --frozen-lockfile
RUN bun run build

FROM oven/bun:1.4.5-debian
WORKDIR /app
COPY --from=builder /app/.next/standalone .
COPY --from=builder /app/public public/
COPY --from=builder /app/.next/static .next/static
CMD [ "bun", "server.js" ]
