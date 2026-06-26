# Product Backend

## Tech Stack
- Node.js
- Express
- PostgreSQL
- Prisma

## Features
- Browse products
- Category filtering
- Cursor pagination
- Batch seeding (200,000 products)

## Setup
npm install
npx prisma generate
npx prisma db push
node prisma/seed.js
npm run dev

## API

GET /products

GET /products?category=Electronics

GET /products?limit=20

GET /products?cursor=...

## AI Usage
Used ChatGPT to understand cursor pagination, Prisma setup, and project structure. Reviewed and tested all generated code manually.