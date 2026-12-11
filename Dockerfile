FROM node:latest
WORKDIR /api
COPY . .
RUN npm install 
ENTRYPOINT ["node", "api.js"]
EXPOSE 3000