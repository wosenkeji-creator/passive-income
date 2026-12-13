FROM node:20-slim
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci --omit=dev
COPY dist ./dist
COPY .actor ./.actor
COPY README.md ./README.md
CMD ["node", "dist/main.js"]
