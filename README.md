# Asik-Games-Public
# Asik Games API

API documentation for Asik Games  
Version: 1.0.0

## Authentication

All authenticated endpoints require a JWT token sent as a Bearer token in the Authorization header.

## Endpoints

### Authentication

#### Login a user
`POST /api/login`

Authenticate a user and return a JWT token.

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Responses:**

| Status | Description | Schema |
|--------|-------------|---------|
| 200 | Successful login | `{ "message": "string", "access_token": "string" }` |
| 401 | Invalid email/password | - |

#### Register a user
`POST /api/register`

Register a user and return the user object.

**Request Body:**
```json
{
  "username": "string",
  "email": "string",
  "password": "string"
}
```

**Responses:**

| Status | Description | Schema |
|--------|-------------|---------|
| 201 | Successful registration | `{ "message": "string", "user": User }` |
| 400 | Invalid data | - |

### Products

#### Get all products
`GET /api/products`

**Responses:**

| Status | Description | Schema |
|--------|-------------|---------|
| 200 | List of products | `Array<Product>` |

#### Get product by slug
`GET /api/products/{slug}`

**Parameters:**

| Name | In | Type | Required | Description |
|------|----|----|----------|-------------|
| slug | path | string | Yes | The slug of the product |

**Responses:**

| Status | Description | Schema |
|--------|-------------|---------|
| 200 | Successful request | Product |
| 404 | Product not found | - |

#### Create a new product
`POST /api/products`

**Authentication required**

**Request Body:**
```json
{
  "name": "string",
  "description": "string",
  "price": "number",
  "imageUrl": "string (optional)",
  "category": "string (optional)"
}
```

**Responses:**

| Status | Description | Schema |
|--------|-------------|---------|
| 201 | Product created successfully | Product |

### Wishlists

#### Get user wishlists
`GET /api/wishlists`

**Authentication required**

**Responses:**

| Status | Description | Schema |
|--------|-------------|---------|
| 200 | List of wishlists | `Array<Wishlist>` |

## Models

### Product
```json
{
  "_id": "string",
  "name": "string",
  "description": "string",
  "price": "number",
  "imageUrl": "string",
  "category": "string",
  "slug": "string",
  "createdAt": "date-time",
  "updatedAt": "date-time"
}
```

### Wishlist
```json
{
  "_id": "string",
  "userId": "string",
  "gameId": "string",
  "createdAt": "date-time",
  "updatedAt": "date-time"
}
```

### User
```json
{
  "_id": "string",
  "username": "string",
  "email": "string"
}
```
