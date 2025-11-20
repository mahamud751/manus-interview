# Order Management System - Frontend

This is the frontend for the Order Management System with promotions functionality built with ReactJS and Vite.

## Features

1. **Authentication**

   - Sign-In Page with email and password credentials
   - JWT-based Authentication

2. **Dashboard**

   - Overview of products, promotions, orders, and revenue

3. **Product Management**

   - List view of all products
   - Create new products
   - Edit existing products
   - Enable/disable products

4. **Promotion Management**

   - List view of all promotions
   - Create new promotions
   - Enable/disable promotions
   - Edit promotion dates and title

5. **Order Management**
   - List view of all orders
   - Create new orders with product selection
   - Promotion selection for each product
   - Automatic discount calculation
   - Display of subtotal, discounts, and grand total

## Tech Stack

- **Framework**: ReactJS with Vite
- **Language**: JavaScript/JSX
- **UI Library**: Mantine UI Components
- **State Management**: Redux
- **Build Tool**: Vite
- **HTTP Client**: Fetch API

## Prerequisites

- Node.js (v16 or higher)

## Installation

```bash
npm install
```

## Running the app

```bash
# development
npm run dev

# production build
npm run build

# preview production build
npm run preview
```

## Project Structure

```
src/
├── apps/                 # Main application components
├── components/           # Reusable UI components
├── constants/            # Application constants
├── pages/                # Page components
├── store/                # Redux store and reducers
└── utils/                # Utility functions
```

## Available Pages

1. **Sign In** - Authentication page
2. **Dashboard** - Overview of system metrics
3. **Product Management** - CRUD operations for products
4. **Promotion Management** - CRUD operations for promotions
5. **Order Management** - Create and view orders

## API Integration

The frontend connects to the backend API at `http://localhost:4000/api/v1/` by default.

## Docker Setup

The application includes Docker configuration for easy deployment:

1. Build and start the application:

   ```bash
   docker-compose up -d
   ```

2. Access the frontend: http://localhost:3000

## License

This project is part of the Manush Technologies Full Stack Developer assignment.
