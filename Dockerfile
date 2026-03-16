# Sahnede hız: Multi-stage build
FROM node:18-slim AS builder
WORKDIR /app
# Bağımlılıkları ayrı katmanda kur (Cache için)
COPY package*.json ./
RUN npm install --prefer-offline --no-audit

# Kodları kopyala ve build al
COPY . .
RUN npm run build

# Final aşaması: Nginx
FROM nginx:alpine
# build çıktısını (out) Nginx'e aktar
COPY --from=builder /app/out /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
