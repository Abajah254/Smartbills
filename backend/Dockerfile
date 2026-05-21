FROM node:20 AS builder
WORKDIR /usr/src/app

# Install all dependencies (including dev) for building
COPY package*.json ./
RUN npm install

# Copy source and build
COPY . .
RUN npm run build

FROM node:20-slim
WORKDIR /usr/src/app

# Install only production dependencies
COPY package*.json ./
RUN npm ci --omit=dev

# Copy built artifacts
COPY --from=builder /usr/src/app/dist ./dist

EXPOSE 5000

# Start production server
CMD ["node", "dist/server.js"]
