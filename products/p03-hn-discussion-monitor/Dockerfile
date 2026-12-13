FROM node:20-slim
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build && npm prune --omit=dev
COPY .actor ./.actor
COPY README.md ./README.md
CMD ["node", "dist/main.js"]
