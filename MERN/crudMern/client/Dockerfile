# /app

# src/
# public/
# package.json

# build/      <-- generated after npm run build
# then folder become  => /app/build

# because React converts:

# src code
# ↓
# npm run build
# ↓
# Optimized HTML + JS + CSS
# ↓
# build folder

# Example:

# build

# index.html
# static/

# static/js/main.js
# static/css/main.css

# Why copy this folder?

# Because Nginx does NOT understand React source code.

# Nginx only serves:

# HTML
# CSS
# JS
# Images

# So we copy:

# from:

# /app/build

# to:

# /usr/share/nginx/html




# Build Stage

FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./       

RUN npm ci

COPY . .

RUN npm run build

# Production Stage

FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx","-g","daemon off;"]