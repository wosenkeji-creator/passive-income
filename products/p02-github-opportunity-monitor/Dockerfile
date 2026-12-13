FROM apify/actor-node:20
COPY package*.json ./
RUN npm ci --omit=dev
COPY tsconfig.json ./
COPY src ./src
RUN npm run build
CMD ["node", "dist/main.js"]
