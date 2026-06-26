# Backend Setup Guide

This guide explains how to set up and run the TechStore backend API.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or pnpm

## Installation Steps

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Create or update the `.env` file in the `backend` directory:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/techstore
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

### 3. MongoDB Setup

**Option A: Local MongoDB**

Make sure MongoDB is running locally:
```bash
mongod
```

**Option B: MongoDB Atlas (Cloud)**

1. Create an account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get the connection string
4. Update `MONGODB_URI` in `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/techstore
```

### 4. Seed the Database

Populate the database with sample products:

```bash
npm run seed
```

This will add 6 sample products to the database.

### 5. Start the Backend Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will be available at: `http://localhost:5000`

## Running Both Frontend and Backend

### Terminal 1 - Frontend (Next.js)
```bash
cd /vercel/share/v0-project
pnpm dev
```
Frontend will be available at: `http://localhost:3000`

### Terminal 2 - Backend (Express)
```bash
cd /vercel/share/v0-project/backend
npm run dev
```
Backend API will be available at: `http://localhost:5000`

## API Endpoints

### Health Check
```
GET http://localhost:5000/api/health
```

### Products

**Get All Products**
```
GET http://localhost:5000/api/products
Query Parameters:
  - category: "All Products", "Electronics", "Audio", "Photography", "Computers"
  - search: Search term for product name/description
  - sort: "featured", "price-low", "price-high", "rating"
  - page: Page number (default: 1)
  - limit: Items per page (default: 8)

Example:
http://localhost:5000/api/products?category=Electronics&sort=price-low&page=1&limit=8
```

**Get Single Product**
```
GET http://localhost:5000/api/products/:id
```

### Orders

**Create New Order**
```
POST http://localhost:5000/api/orders

Body:
{
  "items": [
    {
      "productId": "1",
      "name": "Wireless Headphones",
      "price": 99.99,
      "quantity": 1,
      "image": "image_url"
    }
  ],
  "shippingInfo": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  },
  "paymentInfo": {
    "method": "card", // or "easypaisa", "jazzcash"
    "status": "pending"
  },
  "pricing": {
    "subtotal": 99.99,
    "tax": 10.00,
    "shipping": 0,
    "total": 109.99
  }
}
```

**Get All Orders (Admin)**
```
GET http://localhost:5000/api/orders
Query Parameters:
  - page: Page number (default: 1)
  - limit: Items per page (default: 10)
  - status: Filter by status
```

**Get Order by ID**
```
GET http://localhost:5000/api/orders/:id
```

**Get Order by Order Number**
```
GET http://localhost:5000/api/orders/by-number/:orderNumber
```

**Update Order Status (Admin)**
```
PUT http://localhost:5000/api/orders/:id

Body:
{
  "status": "confirmed", // or "shipped", "delivered", "cancelled"
  "paymentStatus": "completed",
  "notes": "Order notes"
}
```

## Testing with cURL

### Test Health Check
```bash
curl http://localhost:5000/api/health
```

### Get All Products
```bash
curl "http://localhost:5000/api/products?limit=2"
```

### Get Single Product
```bash
curl http://localhost:5000/api/products/1
```

### Create Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [{"productId": "1", "name": "Wireless Headphones", "price": 99.99, "quantity": 1, "image": "url"}],
    "shippingInfo": {"firstName": "John", "lastName": "Doe", "email": "john@example.com", "phone": "1234567890", "address": "123 Main St", "city": "New York", "state": "NY", "zipCode": "10001"},
    "paymentInfo": {"method": "card"},
    "pricing": {"subtotal": 99.99, "tax": 10.00, "shipping": 0, "total": 109.99}
  }'
```

## Connecting Frontend to Backend

Update your frontend API calls to point to the backend:

In your Next.js components, use:
```typescript
const API_URL = 'http://localhost:5000/api';

// Fetch products
const response = await fetch(`${API_URL}/products`);

// Create order
const response = await fetch(`${API_URL}/orders`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(orderData),
});
```

## Database Schema

### Product Collection
```
{
  _id: ObjectId,
  id: String (unique),
  name: String,
  description: String,
  price: Number,
  category: String (enum),
  image: String (URL),
  images: [String] (URLs),
  rating: Number (0-5),
  reviews: Number,
  stock: Number,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Order Collection
```
{
  _id: ObjectId,
  orderNumber: String (unique),
  items: [{productId, name, price, quantity, image}],
  shippingInfo: {firstName, lastName, email, phone, address, city, state, zipCode},
  paymentInfo: {method, status, transactionId},
  pricing: {subtotal, tax, shipping, total},
  status: String (enum),
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running: `mongod`
- Check `MONGODB_URI` in `.env` file
- For Atlas, ensure IP whitelist includes your current IP

### CORS Error
- Check `FRONTEND_URL` in `.env` matches your frontend URL
- Clear browser cache and restart both servers

### Port Already in Use
- Change `PORT` in `.env` to an available port
- Or kill the process using port 5000:
  ```bash
  # macOS/Linux
  lsof -ti:5000 | xargs kill -9
  
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  ```

### Module Not Found
- Delete `node_modules` folder
- Run `npm install` again

## Next Steps

1. Connect frontend to backend API
2. Add user authentication
3. Implement payment gateway integration
4. Add order tracking
5. Build admin dashboard
6. Add product reviews

## Support

For issues or questions, refer to:
- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
