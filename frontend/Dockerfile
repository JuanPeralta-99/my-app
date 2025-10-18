# frontend/Dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# servidor ligero para servir la build (opcional), pero dejamos la aplicación como_STATIC en /app/dist
FROM node:18-alpine AS serve
WORKDIR /app
COPY --from=build /app/dist /app/dist
# instalar un servidor estático ligero (serve) o usar un servidor node
RUN npm i -g http-server
EXPOSE 4173
CMD ["http-server", "dist", "-p", "5173", "--cors"]
