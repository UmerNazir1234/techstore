# TechStore Backend API

Express.js and MongoDB backend API for the TechStore e-commerce platform.

## Features

- Product management (CRUD operations)
- Advanced filtering, sorting, and pagination
- Order management
- Order validation with express-validator
- Error handling middleware
- CORS support
- Database seeding

## Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection configuration
├── models/
│   ├── Product.js           # Product schema and model
│   └── Order.js             # Order schema and model
├── routes/
│   ├── products.js          # Product API endpoints
│   └── orders.js            # Order API endpoints
├── middleware/
│   └── errorHandler.js      # Global error handling
├── server.js                # Main server file
├── seeds.js                 # Database seeding script
├── .env                     # Environment variables
└── package.json             # Dependencies
```

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
```

3. Make sure MongoDB is running on your local machine or update the `MONGODB_URI` in `.env`

## Configuration

Update the `.env` file with your configuration:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/techstore
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your_jwt_secret_key_here
```

## Database Seeding

Seed the database with sample products:

```bash
npm run seed
# or create a seed script in package.json:
# "seed": "node seeds.js"
```

## Running the Server

Development mode with auto-reload:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Products

- **GET** `/api/products` - Get all products with filtering, sorting, pagination
  - Query params: `category`, `search`, `sort`, `page`, `limit`
  - Example: `/api/products?category=Electronics&sort=price-low&page=1&limit=8`

- **GET** `/api/products/:id` - Get single product by ID

- **POST** `/api/products` - Create new product (admin)

- **PUT** `/api/products/:id` - Update product (admin)

- **DELETE** `/api/products/:id` - Delete product (admin)

### Orders

- **POST** `/api/orders` - Create new order
  - Body: Shipping info, payment info, order items, pricing

- **GET** `/api/orders` - Get all orders (admin)
  - Query params: `page`, `limit`, `status`

- **GET** `/api/orders/:id` - Get order by MongoDB ID

- **GET** `/api/orders/by-number/:orderNumber` - Get order by order number

- **PUT** `/api/orders/:id` - Update order status (admin)

- **DELETE** `/api/orders/:id` - Delete order (admin)

### Health Check

- **GET** `/api/health` - Server health check

## API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Success message",
  "data": {}
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message"
}
```

## Models

### Product
- `id`: Unique identifier (string)
- `name`: Product name
- `description`: Product description
- `price`: Product price (number)
- `category`: Category (enum)
- `image`: Main product image URL
- `images`: Array of product image URLs
- `rating`: Average rating (0-5)
- `reviews`: Number of reviews
- `stock`: Available stock quantity
- `isActive`: Product status

### Order
- `orderNumber`: Unique order number
- `items`: Array of ordered items
- `shippingInfo`: Customer shipping information
- `paymentInfo`: Payment method and status
- `pricing`: Subtotal, tax, shipping, and total
- `status`: Order status (pending, confirmed, shipped, delivered, cancelled)
- `notes`: Order notes

## Error Handling

The API includes comprehensive error handling for:
- Invalid MongoDB IDs (CastError)
- Duplicate field values (11000)
- JWT errors
- Token expiration
- General validation errors

## CORS Configuration

CORS is enabled with the following settings:
- Allowed Origin: Frontend URL (configurable via `FRONTEND_URL` env var)
- Methods: GET, POST, PUT, DELETE, OPTIONS
- Credentials: Enabled

## Future Enhancements

- User authentication and authorization
- Product reviews and ratings
- Inventory management
- Payment gateway integration (Stripe, Easypaisa, JazzCash)
- Order tracking
- Admin dashboard
- Analytics and reporting

## License

ISC
