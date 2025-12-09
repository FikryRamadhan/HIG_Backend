# Backend Service for Inventory and Purchase Management

## Overview

This project is a backend service for a simple inventory and purchase management system. It provides RESTful APIs to manage products, track stock, and handle customer purchases. It features a JWT-based authentication system with role-based access control.

## Technologies Used

- **Node.js**: JavaScript runtime environment.
- **Express.js**: Web framework for Node.js.
- **TypeScript**: Superset of JavaScript that adds static typing.
- **Sequelize**: A promise-based Node.js ORM for relational databases.
- **MySQL2**: MySQL client for Node.js.
- **jsonwebtoken**: For generating and verifying JSON Web Tokens.
- **bcryptjs**: For hashing passwords.
- **dotenv**: Module to load environment variables from a `.env` file.
- **ts-node-dev**: A development tool that transpiles TypeScript and restarts the server on file changes.

## Project Structure

The project follows a standard structure for an Express.js application:

```
├───src
│   ├───config/          # Database configuration
│   ├───controllers/     # Request handlers and business logic
│   ├───middleware/      # Custom middleware (authentication, authorization)
│   ├───models/          # Sequelize model definitions
│   ├───routes/          # API route definitions
|   ├───validators/      # for validations endpoint
│   └───Server.ts       # Application entry point
├───.env.example    # Example environment variables
├───package.json
└───tsconfig.json
```

## Database Models

The application uses the following database models managed by Sequelize:

| Model                 | Description                                                                 |
| --------------------- | --------------------------------------------------------------------------- |
| `Users`               | Stores user credentials and roles (`owner`, `staff`). Hashes passwords automatically. |
| `Products`            | Stores product information like name, description, and price.               |
| `ProductStocks`       | Manages the stock quantity for each product.                                |
| `ProductPriceHistorys`| Logs the price change history for each product.                             |
| `Purchases`           | Records customer purchase orders, including product, quantity, and total price. |
| `PurchaseCancelLogs`  | Logs information about canceled purchases.                                  |
| `StockLogs`           | Tracks all stock movements (inbound/outbound) for auditing purposes.        |


## Authentication

All protected API endpoints require a JSON Web Token (JWT) to be included in the `Authorization` header.

**Format**: `Authorization: Bearer <Your_JWT_Token>`

The token is obtained from the `/auth/login` endpoint.

## API Endpoints

### Auth Endpoints

-   **`POST /auth/login`**: Authenticate a user and receive a JWT.
    -   **Body**: `{ "email": "user@example.com", "password": "your_password" }`
-   **`POST /auth/users`**: Create a new user.
    -   **Protection**: Requires authentication.
    -   **Roles**: `owner`
    -   **Body**: `{ "name": "string", "email": "string", "password": "string", "role": "staff" | "owner" }`

### Product Endpoints

-   **`GET /products`**: Get all active products.
    -   **Protection**: Requires authentication.
    -   **Roles**: `owner`, `staff`
-   **`GET /products/:id`**: Get a single product by its ID.
    -   **Protection**: Requires authentication.
    -   **Roles**: `owner`, `staff`
-   **`POST /products`**: Create a new product and its initial stock.
    -   **Protection**: Requires authentication.
    -   **Roles**: `owner`
    -   **Body**: `{ "name": "string", "price": "number", "description": "string", "stock": "number" }`
-   **`PUT /products/:id`**: Update a product's details.
    -   **Protection**: Requires authentication.
    -   **Roles**: `owner`
    -   **Body**: `{ "name": "string", "price": "number", "description": "string" }`
-   **`DELETE /products/:id`**: Soft delete a product (marks it as inactive).
    -   **Protection**: Requires authentication.
    -   **Roles**: `owner`

### Purchase Endpoints

-   **`POST /purchases`**: Create a new purchase order.
    -   **Protection**: Requires authentication.
    -   **Roles**: `owner`, `staff`
    -   **Body**: `{ "product_id": "number", "quantity": "number", "customer_name": "string", "user_id": "number" }`
-   **`PUT /purchases/cancel/:id`**: Cancel a purchase, return stock, and log the cancellation.
    -   **Protection**: Requires authentication.
    -   **Roles**: `owner`, `staff`
    -   **Body**: `{ "reason": "string", "canceled_by": "number" }`

### Stock Endpoints

-   **`POST /stock/update`**: Manually update stock for a product.
    -   **Protection**: Requires authentication.
    -   **Roles**: `owner`
    -   **Body**: `{ "product_id": "number", "quantity": "number", "type": "inbound" | "outbound", "remarks": "string" }`

## Setup and Installation

1.  **Clone the repository** (or download the source code).

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Set up environment variables**:
    Create a `.env` file in the project root by copying the `.env.example` file. Update the variables in the `.env` file with your database credentials and a secure JWT secret.
    ```
    PORT=3000
    DB_HOST=localhost
    DB_USER=your_db_user
    DB_PASS=your_db_password
    DB_NAME=your_db_name
    JWT_SECRET=your_super_secret_and_long_key
    ```

4.  **Run the application**:
    The database tables will be created automatically if they don't exist. The first user (e.g., an 'owner') must be created directly in the database or via a dedicated seeding script (not included).

## Available Scripts

-   **`npm run dev`**: Starts the server in development mode with hot-reloading using `ts-node-dev`.
-   **`npm run build`**: Compiles the TypeScript code to JavaScript in the `dist` folder.
-   **`npm start`**: Starts the server from the compiled code using `nodemon`. Make sure to run `npm run build` first.
