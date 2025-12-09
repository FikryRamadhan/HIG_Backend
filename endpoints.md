# API Endpoints Documentation

This document outlines the available API endpoints, including those recently modified to support image uploads, pagination, and search functionalities.

## General Information

*   **Base URL**: `http://localhost:<PORT>/api` (Replace `<PORT>` with your application's port, typically 3000 as configured in `.env` or `src/config/env.ts`)
*   **Authentication**: Most endpoints require a JWT Bearer token in the `Authorization` header.
*   **Response Format**: JSON

## 1. Authentication Endpoints

### `POST /api/auth/login`

*   **Description**: Authenticates a user and returns a JWT token.
*   **Request Body**:
    *   `email` (string, required): User's email.
    *   `password` (string, required): User's password.
*   **Success Response**: `200 OK`
    ```json
    {
      "success": true,
      "message": "Login successful",
      "data": {
        "token": "your_jwt_token_here",
        "user": {
          "id": "uuid_string",
          "name": "User Name",
          "email": "user@example.com",
          "role": "owner" | "staff"
        }
      }
    }
    ```

## 2. User Endpoints

### `GET /api/users`

*   **Description**: Retrieves a list of all users with pagination and search capabilities.
*   **Authentication**: Required (Roles: `owner`, `staff`)
*   **Query Parameters**:
    *   `page` (number, optional): Page number (default: 1).
    *   `pageSize` (number, optional): Number of items per page (default: 10).
    *   `search` (string, optional): Search term to filter users by `name` or `email`.
*   **Success Response**: `200 OK`
    ```json
    {
      "success": true,
      "message": "Users retrieved successfully",
      "data": {
        "users": [
          {
            "id": "uuid_string",
            "name": "User Name",
            "email": "user@example.com",
            "role": "owner" | "staff"
          }
          // ... more users
        ],
        "totalData": 25,
        "page": 1,
        "pageSize": 10
      }
    }
    ```

### `GET /api/users/:id`

*   **Description**: Retrieves a single user by their ID.
*   **Authentication**: Required (Roles: `owner`, `staff`)
*   **URL Parameters**:
    *   `id` (string, required): User ID (UUID string).
*   **Success Response**: `200 OK`
    ```json
    {
      "success": true,
      "message": "User retrieved successfully",
      "data": {
        "id": "uuid_string",
        "name": "User Name",
        "email": "user@example.com",
        "role": "owner" | "staff"
      }
    }
    ```

### `POST /api/users`

*   **Description**: Creates a new user.
*   **Authentication**: None (handled by `createUserValidator`, assuming this is for registration)
*   **Request Body**:
    *   `name` (string, required)
    *   `email` (string, required, must be unique)
    *   `password` (string, required, min 6 characters)
    *   `role` (string, optional): "owner" or "staff" (default: "staff").
*   **Success Response**: `201 Created`
    ```json
    {
      "success": true,
      "message": "User created successfully",
      "data": {
        "id": "uuid_string",
        "name": "New User",
        "email": "newuser@example.com",
        "role": "staff"
      }
    }
    ```

### `PUT /api/users/:id`

*   **Description**: Updates an existing user's information.
*   **Authentication**: Required (Roles: `owner`, `staff`)
*   **URL Parameters**:
    *   `id` (string, required): User ID (UUID string).
*   **Request Body**: (Optional fields, only send what needs to be updated)
    *   `name` (string, optional)
    *   `email` (string, optional)
    *   `password` (string, optional)
    *   `role` (string, optional): "owner" or "staff".
*   **Success Response**: `200 OK`
    ```json
    {
      "success": true,
      "message": "User updated successfully",
      "data": {
        "id": "uuid_string",
        "name": "Updated Name",
        "email": "updated@example.com",
        "role": "owner"
      }
    }
    ```

### `DELETE /api/users/:id`

*   **Description**: Deletes a user by their ID.
*   **Authentication**: Required (Roles: `owner`, `staff`)
*   **URL Parameters**:
    *   `id` (string, required): User ID (UUID string).
*   **Success Response**: `200 OK`
    ```json
    {
      "success": true,
      "message": "User deleted successfully",
      "data": null
    }
    ```

## 3. Product Endpoints

### `GET /api/products`

*   **Description**: Retrieves a list of all active products with pagination and search capabilities. Includes image URLs.
*   **Authentication**: Required
*   **Query Parameters**:
    *   `page` (number, optional): Page number (default: 1).
    *   `pageSize` (number, optional): Number of items per page (default: 10).
    *   `search` (string, optional): Search term to filter products by `name` or `description`.
*   **Success Response**: `200 OK`
    ```json
    {
      "success": true,
      "message": "Products retrieved successfully",
      "data": {
        "products": [
          {
            "id": "uuid_string",
            "name": "Product Name",
            "description": "Product Description",
            "price": 99.99,
            "is_active": true,
            "image": "http://localhost:3000/public/product-1701000000000.jpg"
          }
          // ... more products
        ],
        "totalData": 15,
        "page": 1,
        "pageSize": 10
      }
    }
    ```

### `GET /api/products/:id`

*   **Description**: Retrieves a single active product by its ID. Includes image URL.
*   **Authentication**: Required
*   **URL Parameters**:
    *   `id` (string, required): Product ID (UUID string).
*   **Success Response**: `200 OK`
    ```json
    {
      "success": true,
      "message": "Product retrieved successfully",
      "data": {
        "id": "uuid_string",
        "name": "Product Name",
        "description": "Product Description",
        "price": 99.99,
        "is_active": true,
        "image": "http://localhost:3000/public/product-1701000000000.jpg"
      }
    }
    ```

### `POST /api/products`

*   **Description**: Creates a new product with an image upload.
*   **Authentication**: Required (Roles: `owner`)
*   **Request Body**: (Use `multipart/form-data`)
    *   `name` (string, required)
    *   `price` (number, required, > 0)
    *   `description` (string, optional)
    *   `stock` (number, optional, >= 0)
    *   `image` (file, optional): The image file to upload.
*   **Success Response**: `201 Created`
    ```json
    {
      "success": true,
      "message": "Product created successfully",
      "data": {
        "id": "uuid_string",
        "name": "New Product",
        "description": "Description of new product",
        "price": 12.50,
        "is_active": true,
        "image": "src\\public\\image-1701000000000.png"
      }
    }
    ```

### `PUT /api/products/:id`

*   **Description**: Updates an existing product's information, including optional image upload.
*   **Authentication**: Required (Roles: `owner`)
*   **URL Parameters**:
    *   `id` (string, required): Product ID (UUID string).
*   **Request Body**: (Use `multipart/form-data`, optional fields)
    *   `name` (string, optional)
    *   `price` (number, optional, > 0)
    *   `description` (string, optional)
    *   `image` (file, optional): New image file to upload.
*   **Success Response**: `200 OK`
    ```json
    {
      "success": true,
      "message": "Product updated successfully",
      "data": {
        "id": "uuid_string",
        "name": "Updated Product",
        "description": "Updated description",
        "price": 25.00,
        "is_active": true,
        "image": "src\\public\\image-1701000000000.jpeg"
      }
    }
    ```

### `DELETE /api/products/:id`

*   **Description**: Soft deletes a product by setting `is_active` to `false`.
*   **Authentication**: Required (Roles: `owner`)
*   **URL Parameters**:
    *   `id` (string, required): Product ID (UUID string).
*   **Success Response**: `200 OK`
    ```json
    {
      "success": true,
      "message": "Product deleted successfully",
      "data": null
    }
    ```

## 4. Purchase Endpoints

### `GET /api/purchases`

*   **Description**: Retrieves a list of all purchase orders with pagination and search capabilities. Includes associated product and user details.
*   **Authentication**: Required
*   **Query Parameters**:
    *   `page` (number, optional): Page number (default: 1).
    *   `pageSize` (number, optional): Number of items per page (default: 10).
    *   `search` (string, optional): Search term to filter purchases by `customer_name`.
*   **Success Response**: `200 OK`
    ```json
    {
      "success": true,
      "message": "Purchases retrieved successfully",
      "data": {
        "purchases": [
          {
            "id": "uuid_string",
            "product_id": "uuid_string",
            "quantity": 2,
            "price_at_purchase": 25.00,
            "total_price": 50.00,
            "customer_name": "Customer Name",
            "status": "completed",
            "user_id": "uuid_string",
            "product_name": "Associated Product Name",
            "canceled_by": "Canceling User Name" // null if not canceled
          }
          // ... more purchases
        ],
        "totalData": 10,
        "page": 1,
        "pageSize": 10
      }
    }
    ```

### `POST /api/purchases`

*   **Description**: Creates a new purchase.
*   **Authentication**: Required
*   **Request Body**:
    *   `product_id` (string, required): ID of the product being purchased.
    *   `quantity` (number, required): Number of units purchased.
    *   `customer_name` (string, required): Name of the customer.
    *   `total_price` (number, required): Total price of the purchase.
    *   `price_at_purchase` (number, required): Price of a single unit at the time of purchase.
    *   `user_id` (string, required): ID of the user making the purchase.
*   **Success Response**: `201 Created`
    ```json
    {
      "success": true,
      "message": "Purchase created successfully",
      "data": {
        "id": "uuid_string",
        "product_id": "uuid_string",
        "quantity": 2,
        "total_price": 50.00,
        "customer_name": "John Doe",
        "status": "completed"
      }
    }
    ```

### `PUT /api/purchases/cancel/:id`

*   **Description**: Cancels an existing purchase by setting its status to "canceled".
*   **Authentication**: Required
*   **URL Parameters**:
    *   `id` (string, required): Purchase ID (UUID string).
*   **Request Body**:
    *   `reason` (string, required): Reason for cancellation.
*   **Success Response**: `200 OK`
    ```json
    {
      "success": true,
      "message": "Purchase canceled successfully",
      "data": null
    }
    ```

## 5. Stock Endpoints

### `POST /api/stock/update`

*   **Description**: Updates the stock of a product.
*   **Authentication**: Required (Roles: `owner`)
*   **Request Body**:
    *   `product_id` (string, required): ID of the product whose stock is being updated.
    *   `quantity_change` (number, required): The amount by which to change the stock (positive for inbound, negative for outbound).
    *   `type` (string, required): "inbound" or "outbound".
    *   `remarks` (string, optional): Any remarks regarding the stock update.
*   **Success Response**: `200 OK`
    ```json
    {
      "success": true,
      "message": "Stock updated successfully",
      "data": {
        "product_id": "uuid_string",
        "current_stock": 100
      }
    }
    ```

## 6. Static Files (Image Access)

*   **Description**: Access uploaded images directly via their URL.
*   **Endpoint**: `http://localhost:<PORT>/public/filename.jpg`
    *   `filename.jpg` is the name of the file saved by the Multer middleware (e.g., `image-1701000000000.png`).

---

## 7. Gemini AI Chat Endpoint

### `POST /api/chat`

*   **Description**: Interacts with the Gemini AI model. This endpoint manages chat sessions and returns AI responses.
*   **Authentication**: None (as currently implemented)
*   **Request Body**:
    *   `message` (string, required): The user's message to the AI.
    *   `sessionId` (string, optional): A unique identifier for the chat session. If not provided, a default session is used. This allows for persistent chat context.
*   **Success Response**: `200 OK`
    ```json
    {
      "success": true,
      "message": "AI response retrieved successfully",
      "data": {
        "response": "Hello! How can I assist you today?"
      }
    }
    ```
*   **Allowed Context / System Instruction**:
    *   The AI is configured with a system instruction to act as a "helpful assistant for a product management system. Provide concise and accurate information about products, stock, and purchases." This guides the AI's responses and sets its initial persona.

---
**Note**: This documentation assumes the default port is configured correctly and the application is running. Ensure your database is migrated after the recent model changes.