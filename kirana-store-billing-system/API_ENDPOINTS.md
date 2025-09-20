# Kirana Store Backend API Endpoints

This document specifies the RESTful API endpoints required for the Kirana Store Billing System.

**Base URL:** `/api`

## Products API

Handles CRUD operations for products.

---

### 1. Get All Products

- **Endpoint:** `GET /products`
- **Description:** Retrieves a list of all products.
- **Success Response (200 OK):**
  ```json
  [
    {
      "id": 1,
      "name": "Parle-G Biscuits",
      "price": 10.00,
      "category": "Biscuits",
      "stock": 100,
      "imageUrl": "https://example.com/parleg.jpg"
    }
  ]
  ```

---

### 2. Create a New Product

- **Endpoint:** `POST /products`
- **Description:** Adds a new product to the inventory.
- **Request Body:**
  ```json
  {
    "name": "New Product",
    "price": 99.99,
    "category": "New Category",
    "stock": 50,
    "imageUrl": "https://example.com/new.jpg"
  }
  ```
- **Success Response (201 Created):** The newly created product object.
  ```json
  {
    "id": 16,
    "name": "New Product",
    "price": 99.99,
    "category": "New Category",
    "stock": 50,
    "imageUrl": "https://example.com/new.jpg"
  }
  ```

---

### 3. Update an Existing Product

- **Endpoint:** `PUT /products/{id}`
- **Description:** Updates the details of a specific product.
- **Request Body:**
  ```json
  {
    "name": "Updated Product Name",
    "price": 109.99,
    "category": "Updated Category",
    "stock": 45,
    "imageUrl": "https://example.com/updated.jpg"
  }
  ```
- **Success Response (200 OK):** The updated product object.
- **Error Response (404 Not Found):** If product with the given `id` doesn't exist.

---

### 4. Delete a Product

- **Endpoint:** `DELETE /products/{id}`
- **Description:** Removes a product from the inventory.
- **Success Response (204 No Content):**
- **Error Response (404 Not Found):** If product with the given `id` doesn't exist.

---

## Billing API

Handles the billing process and stock updates.

---

### 1. Process a Bill

- **Endpoint:** `POST /billing/process`
- **Description:** Processes a customer's bill. This should be an atomic transaction that:
    1. Validates stock for all items.
    2. Creates a new record in the `bills` table.
    3. Creates records in the `bill_items` table for each item in the cart.
    4. Decrements the stock for each product sold in the `products` table.
- **Request Body:** An object containing the cart items and discount.
  ```json
  {
    "items": [
      { "productId": 1, "quantity": 2 },
      { "productId": 7, "quantity": 5 }
    ],
    "discount": 10.00
  }
  ```
- **Success Response (200 OK):** A confirmation message and the details of the created bill.
  ```json
  {
    "success": true,
    "message": "Bill processed successfully. Stock updated.",
    "bill": {
        "id": 101,
        "billNumber": "INV-202405-001",
        "totalAmount": 150.50,
        "createdAt": "2024-05-21T10:00:00Z"
    }
  }
  ```
- **Error Response (400 Bad Request):** If stock is insufficient for any item.
  ```json
  {
    "success": false,
    "message": "Insufficient stock for Parle-G Biscuits.",
    "productId": 1
  }
  ```
