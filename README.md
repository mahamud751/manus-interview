# Order Management System with Promotions

This is a full-stack Order Management System with promotions functionality built with ReactJS for the frontend, Node.js (NestJS) for the backend, and PostgreSQL as the database.

## Features

1. **Authentication**

   - Sign-In Page (users will use email and password as credentials)
   - JWT-based Authentication

2. **Product Management**

   - List view
   - Create product (Name, description, price, weight)
   - Edit product (Will be able to edit everything, enable/disable product)
   - Disabled products will not show in order page

3. **Promotion Management**

   - List/Table view
   - Create promotions
   - Disable/enable promotions (Disabled promotions will not be shown in the order page)
   - Edit promotions (Can only edit promotion dates and title)

4. **Order Management**
   - List/Table view
   - Create order (Order should show total, sub total, discounts and grand total)
   - Order cart should show individual products discounts

## Promotion Types

1. **Percentage discounts** - Calculated based on a specified percentage
2. **Fixed discounts** - Apply a set fixed amount to the product price
3. **Weighted promotions** - Discounts calculated based on the product's weight with slabs

## Tech Stack

- **Frontend**: ReactJS with Vite, Mantine UI Components
- **Backend**: Node.js with NestJS Framework
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT-based authentication with Redis for token storage

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL database
- Redis server

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables:

   - Copy `.env.example` to `.env` and update the values
   - Update database connection details in `configs/.env.development`

4. Run database migrations:

   ```bash
   npm run migrate:dev
   ```

5. Seed the database:

   ```bash
   npm run seed:run
   ```

6. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication

- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/logout` - User logout

### Products

- `GET /api/v1/products` - Get all products
- `GET /api/v1/products/all` - Get all products (including disabled)
- `GET /api/v1/products/:id` - Get product by ID
- `POST /api/v1/products` - Create a new product
- `PUT /api/v1/products/:id` - Update a product
- `DELETE /api/v1/products/:id` - Delete a product

### Promotions

- `GET /api/v1/promotions` - Get all promotions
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

## Docker Setup (Bonus)

The application includes Docker configuration for easy deployment:

1. Build and start the application:

   ```bash
   docker-compose up -d
   ```

2. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:4000

Note: The Docker setup includes:

- PostgreSQL database (port 5433)
- Redis server (port 6379)
- Backend service (port 4000)
- Frontend service (port 3000)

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

## Video Demo

A video demo of the application is available at: [Insert YouTube link here after recording]

## Submission

This project is submitted as part of the Manush Technologies Full Stack Developer Level 2 assignment.
