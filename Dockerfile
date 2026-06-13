# Build stage
FROM node:20-alpine AS build

WORKDIR /app

# Install dependencies for both client and server
COPY package.json .
COPY package-lock.json .
COPY client/package.json ./client/
COPY server/package.json ./server/

RUN npm install
RUN cd client && npm install
RUN cd server && npm install

# Copy source code
COPY . .

# Generate Prisma Client
RUN cd server && npx prisma generate

# Build client
RUN cd client && npm run build

# Build server
RUN cd server && npm run build

# Production stage
FROM node:20-alpine

WORKDIR /app

COPY --from=build /app/server/dist ./dist
COPY --from=build /app/server/package.json ./
COPY --from=build /app/server/package-lock.json ./
COPY --from=build /app/server/prisma ./prisma
COPY --from=build /app/client/dist ./public

RUN npm install --production
RUN npx prisma generate

EXPOSE 5000

CMD ["npm", "start"]
