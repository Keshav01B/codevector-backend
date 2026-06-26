# CodeVector Backend Assignment

## Overview

This project is a backend service built using Node.js, Express.js, PostgreSQL, and Prisma.

It supports:

* Browsing products
* Category filtering
* Cursor-based pagination
* Efficient handling of a large dataset (200,000 products)

## Tech Stack

* Node.js
* Express.js
* PostgreSQL (Neon)
* Prisma ORM
* Faker.js
* Render (Deployment)

## Features

* Generate 200,000 products using a seed script
* Fetch newest products first
* Filter products by category
* Cursor-based pagination
* REST API
* Hosted backend

## API Endpoints

### Get Products

GET /products

### Filter by Category

GET /products?category=Electronics

### Pagination

GET /products?cursor=<cursor>&limit=20

## Installation

```bash
npm install
npx prisma generate
npx prisma db push
node prisma/seed.js
npm start
```

## Deployment

* Backend: Render
* Database: Neon PostgreSQL

## AI Usage

I used ChatGPT to understand Prisma setup, backend architecture, pagination concepts, deployment, and debugging. I reviewed, tested, and integrated the generated code into the project myself.

## Future Improvements

* More robust keyset pagination using both `updatedAt` and `id`
* Request validation
* Unit and integration tests
* Docker support
* API documentation using Swagger
