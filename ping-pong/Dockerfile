FROM node:22-alpine

WORKDIR /app

RUN npm install pg

COPY index.js .

CMD ["node", "index.js"]
