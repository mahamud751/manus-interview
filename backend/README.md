# Order Management System - Backend

This is the backend for the Order Management System with promotions functionality built with Node.js and NestJS.

## Features

1. **Authentication**

   - JWT-based Authentication with Redis session storage
   - User login and logout endpoints

2. **Product Management**

   - CRUD operations for products
   - Enable/disable functionality for products

3. **Promotion Management**

   - CRUD operations for promotions
   - Three types of promotions: Percentage, Fixed, and Weighted
   - Promotion slabs for weighted promotions

4. **Order Management**
   - Create orders with products and promotions
   - Automatic discount calculation based on promotions
   - Order history tracking

## Tech Stack

- **Framework**: NestJS (Node.js)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Caching**: Redis for session storage
- **Authentication**: JWT-based authentication

## Prerequisites

- Node.js (v16 or higher)
- PostgreSQL database
- Redis server

## Installation

```bash
npm install
```

## Environment Setup

1. Copy `.env.example` to `.env` and update the values
2. Update database connection details in `configs/.env.development`

## Database Setup

Run database migrations:

```bash
npm run migrate:dev
```

Seed the database:

```bash
npm run seed:run
```

## Running the app

```bash
# development
npm run dev

# production mode
npm run start:prod
```

## API Documentation

The API is organized under `/api/v1/` prefix:

### Authentication

- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/logout` - User logout

### Products

- `GET /api/v1/products` - Get all enabled products
- `GET /api/v1/products/all` - Get all products (including disabled)
- `GET /api/v1/products/:id` - Get product by ID
- `POST /api/v1/products` - Create a new product
- `PUT /api/v1/products/:id` - Update a product
- `DELETE /api/v1/products/:id` - Delete a product

### Promotions

- `GET /api/v1/promotions` - Get all enabled promotions
- `GET /api/v1/promotions/all` - Get all promotions (including disabled)
- `GET /api/v1/promotions/:id` - Get promotion by ID
- `POST /api/v1/promotions` - Create a new promotion
- `PUT /api/v1/promotions/:id` - Update a promotion
- `DELETE /api/v1/promotions/:id` - Delete a promotion
- `GET /api/v1/promotions/:id/slabs` - Get promotion slabs
- `POST /api/v1/promotions/slabs` - Create a promotion slab
- `DELETE /api/v1/promotions/slabs/:id` - Delete a promotion slab

### Orders

- `GET /api/v1/orders` - Get all orders
- `GET /api/v1/orders/:id` - Get order by ID
- `POST /api/v1/orders` - Create a new order

## Default User Credentials

- Email: `abir@manush.tech`
- Password: `123456`

## Docker Setup

The application includes Docker configuration for easy deployment:

1. Build and start the application:

   ```bash
   docker-compose up -d
   ```

2. Access the backend API: http://localhost:4000

## Testing

You can test the API endpoints using curl commands or tools like Postman.

Example:

```bash
# Get all products
curl http://localhost:4000/api/v1/products

# Create a new product
curl -X POST http://localhost:4000/api/v1/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Tea","description":"Premium tea leaves","price":150,"weight":250,"enabled":true}'
```

## License

This project is part of the Manush Technologies Full Stack Developer assignment.
