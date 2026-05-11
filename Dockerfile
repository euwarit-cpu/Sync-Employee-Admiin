FROM node:22-alpine3.21 AS production-dependencies-env
# Install pnpm
RUN npm install -g pnpm
COPY ./package.json pnpm-lock.yaml /app/
WORKDIR /app
RUN pnpm install --prod --frozen-lockfile

FROM node:22-alpine3.21 AS build-env
# Install pnpm
RUN npm install -g pnpm
WORKDIR /app
# Copy manifests first so the install layer is cached independently of source changes
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
# Accept build arguments for Vite environment variables
ARG VITE_API_URL
ARG VITE_APP_NAME
ARG VITE_CLIENT_ID
ARG VITE_MODE
# Set environment variables for the build
ENV VITE_API_URL=$VITE_API_URL
ENV VITE_APP_NAME=$VITE_APP_NAME
ENV VITE_CLIENT_ID=$VITE_CLIENT_ID
ENV VITE_MODE=$VITE_MODE
# Copy source after installing deps to preserve install layer cache
COPY . .
RUN pnpm run build

FROM node:22-alpine3.21
# Update packages to fix vulnerabilities and add security patches (only here — this OS layer ships in the final image)
RUN apk update && apk upgrade && apk add --no-cache dumb-init
# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && adduser -S reactuser -u 1001
COPY ./package.json pnpm-lock.yaml /app/
COPY --from=production-dependencies-env /app/node_modules /app/node_modules
COPY --from=build-env /app/build /app/build
WORKDIR /app
# Change ownership to non-root user
RUN chown -R reactuser:nodejs /app
USER reactuser
EXPOSE 3000
ENTRYPOINT ["dumb-init", "--"]
CMD ["npm", "run", "start"]
