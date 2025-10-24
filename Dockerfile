FROM node:18-alpine
RUN apk update && apk upgrade

WORKDIR /app
COPY package.json ./

RUN apk update && apk upgrade
RUN npm install --omit=dev

COPY . .

EXPOSE 3000

CMD ["node", "index.js"]