# API Examples

Complete examples for all API endpoints.

## Products API

### Get All Products

Basic request:
```bash
curl http://localhost:5000/api/products
```

With filtering and sorting:
```bash
curl "http://localhost:5000/api/products?category=Electronics&sort=price-low&page=1&limit=8"
```

With search:
```bash
curl "http://localhost:5000/api/products?search=headphones&limit=5"
```

JavaScript/Fetch:
```javascript
// Get all products
const response = await fetch('http://localhost:5000/api/products');
const data = await response.json();
console.log(data.products);

// With query parameters
const params = new URLSearchParams({
  category: 'Electronics',
  sort: 'price-low',
  page: 1,
  limit: 8
});
const response = await fetch(`http://localhost:5000/api/products?${params}`);
const data = await response.json();
```

Response:
```json
{
  "success": true,
  "count": 8,
  "total": 50,
  "pages": 7,
  "currentPage": 1,
  "products": [
    {
      "_id": "...",
      "id": "1",
      "name": "Wireless Headphones",
      "description": "...",
      "price": 99.99,
      "category": "Audio",
      "image": "https://...",
      "images": ["https://...", "https://..."],
      "rating": 4.5,
      "reviews": 128,
      "stock": 50,
      "isActive": true,
      "createdAt": "2024-06-21T...",
      "updatedAt": "2024-06-21T..."
    }
  ]
}
```

### Get Single Product

```bash
curl http://localhost:5000/api/products/1
```

JavaScript:
```javascript
const response = await fetch('http://localhost:5000/api/products/1');
const data = await response.json();
console.log(data.product);
```

Response:
```json
{
  "success": true,
  "product": {
    "_id": "...",
    "id": "1",
    "name": "Wireless Headphones",
    "description": "Premium wireless headphones...",
    "price": 99.99,
    "category": "Audio",
    "image": "https://...",
    "images": ["https://..."],
    "rating": 4.5,
    "reviews": 128,
    "stock": 50,
    "isActive": true
  }
}
```

## Orders API

### Create New Order

cURL:
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "productId": "1",
        "name": "Wireless Headphones",
        "price": 99.99,
        "quantity": 1,
        "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
      },
      {
        "productId": "3",
        "name": "Wireless Speaker",
        "price": 79.99,
        "quantity": 2,
        "image": "https://images.unsplash.com/photo-1589003077984-894e133814c9?w=500"
      }
    ],
    "shippingInfo": {
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "address": "123 Main Street",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001"
    },
    "paymentInfo": {
      "method": "card",
      "status": "pending"
    },
    "pricing": {
      "subtotal": 259.97,
      "tax": 26.00,
      "shipping": 0,
      "total": 285.97
    }
  }'
```

JavaScript/Fetch:
```javascript
const orderData = {
  items: [
    {
      productId: "1",
      name: "Wireless Headphones",
      price: 99.99,
      quantity: 1,
      image: "https://..."
    }
  ],
  shippingInfo: {
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    phone: "+1234567890",
    address: "123 Main Street",
    city: "New York",
    state: "NY",
    zipCode: "10001"
  },
  paymentInfo: {
    method: "card", // or "easypaisa", "jazzcash"
    status: "pending"
  },
  pricing: {
    subtotal: 99.99,
    tax: 10.00,
    shipping: 0,
    total: 109.99
  }
};

const response = await fetch('http://localhost:5000/api/orders', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(orderData)
});

const data = await response.json();
console.log(data.order);
```

Response:
```json
{
  "success": true,
  "message": "Order created successfully",
  "order": {
    "_id": "...",
    "orderNumber": "ORD-20240621-1234",
    "items": [
      {
        "productId": "1",
        "name": "Wireless Headphones",
        "price": 99.99,
        "quantity": 1,
        "image": "https://..."
      }
    ],
    "shippingInfo": {
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "address": "123 Main Street",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001"
    },
    "paymentInfo": {
      "method": "card",
      "status": "pending"
    },
    "pricing": {
      "subtotal": 99.99,
      "tax": 10.00,
      "shipping": 0,
      "total": 109.99
    },
    "status": "pending",
    "createdAt": "2024-06-21T09:50:00Z",
    "updatedAt": "2024-06-21T09:50:00Z"
  }
}
```

### Get All Orders (Admin)

```bash
curl "http://localhost:5000/api/orders?page=1&limit=10&status=pending"
```

JavaScript:
```javascript
const response = await fetch('http://localhost:5000/api/orders?page=1&limit=10');
const data = await response.json();
console.log(data.orders);
```

### Get Order by ID

```bash
curl http://localhost:5000/api/orders/507f1f77bcf86cd799439011
```

JavaScript:
```javascript
const response = await fetch('http://localhost:5000/api/orders/507f1f77bcf86cd799439011');
const data = await response.json();
console.log(data.order);
```

### Get Order by Order Number

```bash
curl http://localhost:5000/api/orders/by-number/ORD-20240621-1234
```

JavaScript:
```javascript
const response = await fetch('http://localhost:5000/api/orders/by-number/ORD-20240621-1234');
const data = await response.json();
console.log(data.order);
```

### Update Order Status

```bash
curl -X PUT http://localhost:5000/api/orders/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "confirmed",
    "paymentStatus": "completed",
    "notes": "Order confirmed and payment received"
  }'
```

JavaScript:
```javascript
const response = await fetch('http://localhost:5000/api/orders/507f1f77bcf86cd799439011', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    status: 'confirmed',
    paymentStatus: 'completed',
    notes: 'Order confirmed'
  })
});

const data = await response.json();
console.log(data.order);
```

## Health Check

```bash
curl http://localhost:5000/api/health
```

Response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-06-21T09:50:00.000Z"
}
```

## Error Responses

### Validation Error

```json
{
  "success": false,
  "message": "Validation errors",
  "errors": [
    {
      "msg": "First name is required",
      "param": "shippingInfo.firstName",
      "location": "body"
    }
  ]
}
```

### Not Found

```json
{
  "success": false,
  "message": "Product not found"
}
```

### Server Error

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

## Query Parameters

### Products Endpoint

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| category | string | - | Filter by category |
| search | string | - | Search in name/description |
| sort | string | featured | Sort order |
| page | number | 1 | Page number |
| limit | number | 8 | Items per page |

Sort options: `featured`, `price-low`, `price-high`, `rating`

### Orders Endpoint

| Parameter | Type | Default | Description |
| page | number | 1 | Page number |
| limit | number | 10 | Items per page |
| status | string | - | Filter by status |

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 404 | Not Found |
| 500 | Server Error |

## Integration with Frontend

In your React/Next.js components:

```typescript
const API_URL = 'http://localhost:5000/api';

// Fetch products
async function fetchProducts(filters: any) {
  const params = new URLSearchParams(filters);
  const res = await fetch(`${API_URL}/products?${params}`);
  return res.json();
}

// Create order
async function createOrder(orderData: any) {
  const res = await fetch(`${API_URL}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData),
  });
  return res.json();
}
```
