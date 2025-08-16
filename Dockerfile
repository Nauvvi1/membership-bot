FROM node:20-alpine AS build

WORKDIR /app

COPY package.json ./
COPY package-lock.json* ./
RUN npm install

COPY . .

RUN npm run build

FROM node:20-alpine AS runtime

WORKDIR /app

COPY package.json ./
COPY package-lock.json* ./
RUN npm install --omit=dev

COPY --from=build /app/dist ./dist

CMD ["node", "dist/index.js"]
