# Database Schema for Kirana Store

This document outlines the database schema for the Kirana store application, designed for a MySQL database.

**Engine:** InnoDB
**Character Set:** utf8mb4

---

## `products` Table

Stores information about each product available in the store.

| Column      | Type          | Null | Default | Extra          | Description                   |
|-------------|---------------|------|---------|----------------|-------------------------------|
| `id`        | INT           | NO   |         | AUTO_INCREMENT | Primary Key                   |
| `name`      | VARCHAR(255)  | NO   |         |                | Product name                  |
| `price`     | DECIMAL(10, 2)| NO   |         |                | Price per unit                |
| `category`  | VARCHAR(100)  | YES  | NULL    |                | Product category              |
| `stock`     | INT           | NO   | 0       |                | Available quantity in stock   |
| `image_url` | VARCHAR(2048) | YES  | NULL    |                | URL of the product image      |

### SQL Definition

```sql
CREATE TABLE `products` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `price` DECIMAL(10, 2) NOT NULL,
  `category` VARCHAR(100) DEFAULT NULL,
  `stock` INT NOT NULL DEFAULT 0,
  `image_url` VARCHAR(2048) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

---

## `bills` Table

Stores a record for each bill generated.

| Column        | Type           | Null | Default           | Description                                  |
|---------------|----------------|------|-------------------|----------------------------------------------|
| `id`          | INT            | NO   | AUTO_INCREMENT    | Primary Key                                  |
| `bill_number` | VARCHAR(50)    | NO   |                   | Unique identifier for the bill (e.g., INV-202405-001) |
| `subtotal`    | DECIMAL(10, 2) | NO   |                   | Total before discount and taxes              |
| `discount`    | DECIMAL(10, 2) | NO   | 0.00              | Discount amount applied                      |
| `tax`         | DECIMAL(10, 2) | NO   |                   | Tax amount applied                           |
| `total_amount`| DECIMAL(10, 2) | NO   |                   | Final bill amount                            |
| `created_at`  | TIMESTAMP      | NO   | CURRENT_TIMESTAMP | Timestamp of bill creation                   |

### SQL Definition

```sql
CREATE TABLE `bills` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `bill_number` VARCHAR(50) NOT NULL UNIQUE,
  `subtotal` DECIMAL(10, 2) NOT NULL,
  `discount` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  `tax` DECIMAL(10, 2) NOT NULL,
  `total_amount` DECIMAL(10, 2) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

---

## `bill_items` Table

Stores the individual items associated with each bill. This creates a many-to-many relationship between bills and products.

| Column        | Type          | Null | Default | Description                                  |
|---------------|---------------|------|---------|----------------------------------------------|
| `id`          | INT           | NO   | AUTO_INCREMENT | Primary Key                          |
| `bill_id`     | INT           | NO   |         | Foreign key referencing `bills.id`           |
| `product_id`  | INT           | NO   |         | Foreign key referencing `products.id`        |
| `quantity`    | INT           | NO   |         | Quantity of the product purchased            |
| `price_at_sale`|DECIMAL(10, 2)| NO   |         | The price of the product at the time of sale |

### SQL Definition

```sql
CREATE TABLE `bill_items` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `bill_id` INT NOT NULL,
  `product_id` INT NOT NULL,
  `quantity` INT NOT NULL,
  `price_at_sale` DECIMAL(10, 2) NOT NULL,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`bill_id`) REFERENCES `bills`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`product_id`) REFERENCES `products`(`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```
