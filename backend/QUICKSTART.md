# Backend Quick Start

Get the backend API running in 3 steps.

## 1. Install Dependencies

```bash
cd backend
npm install
```

## 2. Start MongoDB

Make sure MongoDB is running:

```bash
mongod
```

Or use MongoDB Atlas cloud service.

## 3. Start the Server

Development mode:
```bash
npm run dev
```

The backend will be available at: **http://localhost:5000**

## Seed Sample Data

In a new terminal, seed the database with products:

```bash
cd backend
npm run seed
```

## Test the API

Open your browser or use curl:

```bash
# Health check
curl http://localhost:5000/api/health

# Get all products
curl "http://localhost:5000/api/products"

# Get single product
curl http://localhost:5000/api/products/1
```

## Connect Frontend

The frontend at `http://localhost:3000` is already configured to connect to `http://localhost:5000/api`.

## Project Structure

```
backend/
├── config/database.js       # MongoDB connection
├── models/                  # Database schemas
│   ├── Product.js          # Product model
│   └── Order.js            # Order model
├── routes/                 # API endpoints
│   ├── products.js         # Product routes
│   └── orders.js           # Order routes
├── middleware/
│   └── errorHandler.js     # Error handling
├── server.js               # Main Express app
├── seeds.js                # Database seeding
├── .env                    # Environment variables
└── package.json            # Dependencies
```

## Common Commands

| Command | Description |
|---------|-------------|
| `npm start` | Run in production mode |
| `npm run dev` | Run in development with auto-reload |
| `npm run seed` | Seed database with sample products |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get single product |
| POST | `/api/orders` | Create new order |
| GET | `/api/orders` | Get all orders |

## Configuration

Edit `.env` to change settings:

```env
PORT=5000                           # Server port
MONGODB_URI=mongodb://localhost:27017/techstore  # Database URL
FRONTEND_URL=http://localhost:3000  # Frontend URL for CORS
```

## Next Steps

- Read [BACKEND_SETUP.md](../BACKEND_SETUP.md) for detailed setup instructions
- Read [README.md](./README.md) for complete API documentation
- Connect your frontend to the backend API
- Test with sample products

Enjoy building!
