# Product API

A simple REST API built with Node.js, TypeScript, and Express for managing products. The project follows a basic layered architecture with controllers, services, repositories, and models.

## Overview

This application exposes endpoints to:

- List all products
- Retrieve a product by ID
- Create a new product
- Delete a product

The data is currently stored in memory, so products are reset when the server restarts.

## Technologies

- Node.js
- TypeScript
- Express
- CORS
- tsx
- tsup

## Project Structure

```text
src/
  app.ts              # Express app configuration
  routes.ts           # Route definitions
  server.ts           # Server entry point
  controllers/        # HTTP request handlers
  services/           # Business logic
  repositories/       # Data access layer
  models/             # Type definitions
  utils/              # Helper functions
```

## Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root with the server port:

```env
PORT=3000
```

## Running the Project

### Development mode

```bash
npm run start:dev
```

### Watch mode

```bash
npm run start:watch
```

### Production build

```bash
npm run dist
npm run start:dist
```

## API Endpoints

The API is mounted under `/api`.

### Get all products

- Method: `GET`
- Route: `/api/products`

### Get a product by ID

- Method: `GET`
- Route: `/api/products/:id`

### Create a product

- Method: `POST`
- Route: `/api/products`

Example body:

```json
{
  "id": 6,
  "name": "Notebook Gamer",
  "description": "Notebook com processador i7 e 16GB de RAM",
  "price": 4999.9,
  "stock": 10,
  "category": "Informática"
}
```

### Delete a product

- Method: `DELETE`
- Route: `/api/products/:id`

## Product Model

```ts
interface ProductModel {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
}
```

## Architecture Notes

The project uses a simple separation of concerns:

- Controllers receive HTTP requests and return responses.
- Services contain the business rules.
- Repositories handle data operations.
- Models define the shape of the data.

## Notes

- The current persistence layer is in-memory, so all changes are lost on restart.
- The update (patch) route is working now.

## License

This project is licensed under ISC.
