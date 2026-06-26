# Backend API Overview

Complete Express.js & MongoDB backend for TechStore e-commerce platform.

## What's Included

### ✅ Backend Infrastructure
- **Express.js Server** - Fast, lightweight Node.js framework
- **MongoDB & Mongoose** - Document database with schema validation
- **CORS** - Cross-origin resource sharing for frontend communication
- **Error Handling** - Comprehensive error management middleware
- **Input Validation** - Request validation with express-validator

### ✅ Product Management
- Get all products with advanced filtering
- Search by product name or description
- Filter by category (Electronics, Audio, Photography, Computers)
- Sort by featured, price (low to high or high to low), rating
- Pagination support (customizable page size)
- Get single product details

### ✅ Order Management
- Create orders with complete validation
- Auto-generated unique order numbers (e.g., ORD-20240621-1234)
- Support for 3 payment methods: Card, Easypaisa, JazzCash
- Order tracking with status updates (pending → confirmed → shipped → delivered)
- Get orders by ID or order number
- Full order history for admin

### ✅ Database Models

**Product Schema**
```
{
  id, name, description, price, category,
  image, images[], rating, reviews, stock,
  isActive, timestamps
}
```

**Order Schema**
```
{
  orderNumber, items[], shippingInfo {},
  paymentInfo {method, status}, pricing {},
  status, notes, timestamps
}
```

### ✅ Sample Data
- 6 pre-built products with images
- Ready to seed database with `npm run seed`

## API Endpoints Summary

### Products (5 endpoints)
| Method | URL | Purpose |
|--------|-----|---------|
| GET | `/api/products` | List all products |
| GET | `/api/products/:id` | Get product details |
| POST | `/api/products` | Create product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

### Orders (6 endpoints)
| Method | URL | Purpose |
|--------|-----|---------|
| GET | `/api/orders` | List all orders |
| GET | `/api/orders/:id` | Get order by ID |
| GET | `/api/orders/by-number/:orderNumber` | Get by order number |
| POST | `/api/orders` | Create order |
| PUT | `/api/orders/:id` | Update order |
| DELETE | `/api/orders/:id` | Delete order |

### Health (1 endpoint)
| Method | URL | Purpose |
|--------|-----|---------|
| GET | `/api/health` | Check server status |

## File Structure

```
backend/
├── config/
│   └── database.js           ← MongoDB connection
├── models/
│   ├── Product.js            ← Product schema & model
│   └── Order.js              ← Order schema & model
├── routes/
│   ├── products.js           ← Product API endpoints
│   └── orders.js             ← Order API endpoints
├── middleware/
│   └── errorHandler.js       ← Error handling
├── server.js                 ← Main Express app
├── seeds.js                  ← Database seeder
├── .env                      ← Environment config
├── package.json              ← Dependencies
├── .gitignore                ← Git ignore rules
├── README.md                 ← Full documentation
├── QUICKSTART.md             ← Quick start
└── API_EXAMPLES.md           ← API examples
```

## Installation & Setup

### 1️⃣ Prerequisites
- Node.js v14+
- MongoDB (local or Atlas)

### 2️⃣ Install Dependencies
```bash
cd backend
npm install
```

### 3️⃣ Configure .env
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/techstore
FRONTEND_URL=http://localhost:3000
```

### 4️⃣ Start MongoDB
```bash
mongod
```

### 5️⃣ Seed Database
```bash
npm run seed
```

### 6️⃣ Start Server
```bash
npm run dev
```

Server running at: `http://localhost:5000`

## Documentation Files

📖 **backend/README.md**
- Complete API reference
- Detailed endpoint documentation
- Request/response examples
- Error handling guide

📖 **backend/QUICKSTART.md**
- Fast setup (3 steps)
- Common commands
- Quick testing guide

📖 **backend/API_EXAMPLES.md**
- Complete cURL examples
- JavaScript fetch examples
- Real-world usage patterns
- Integration examples

📖 **BACKEND_SETUP.md** (in root)
- Detailed installation guide
- MongoDB configuration
- Troubleshooting section
- Full API documentation

## Key Features

### Query Parameters Support
```
?category=Electronics      # Filter by category
?search=headphones        # Search products
?sort=price-low           # Sort by price (low to high)
?page=1&limit=8          # Pagination
```

### Payment Methods
- Card (Visa, Mastercard)
- Easypaisa (Pakistani mobile wallet)
- JazzCash (Pakistani mobile wallet)

### Validation
- Email format validation
- Required field validation
- Price/quantity validation
- Shipping address validation

### Error Handling
- Invalid MongoDB IDs
- Duplicate entries
- Missing required fields
- Server errors

## Quick Testing

```bash
# Health check
curl http://localhost:5000/api/health

# Get products
curl http://localhost:5000/api/products

# Get single product
curl http://localhost:5000/api/products/1

# Create order
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"items": [...], "shippingInfo": {...}, ...}'
```

## Frontend Integration

Frontend is pre-configured to connect to backend:
```javascript
const API_URL = 'http://localhost:5000/api';

// Fetch products
fetch(`${API_URL}/products`);

// Create order
fetch(`${API_URL}/orders`, {method: 'POST', body: orderData});
```

## Next Steps

1. ✅ Backend setup complete
2. ✅ 6 sample products ready
3. ⬜ Connect frontend (already configured)
4. ⬜ Test API endpoints
5. ⬜ Add authentication
6. ⬜ Integrate payment gateways
7. ⬜ Build admin dashboard

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **ORM:** Mongoose
- **Validation:** express-validator
- **Package Manager:** npm

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| PORT | 5000 | Server port |
| MONGODB_URI | localhost:27017 | Database URL |
| FRONTEND_URL | http://localhost:3000 | CORS origin |
| NODE_ENV | development | Environment mode |
| JWT_SECRET | (required) | JWT signing key |

## Support

- 📖 Read the documentation files in `backend/` folder
- 🔍 Check `API_EXAMPLES.md` for usage examples
- ❓ Common issues in `BACKEND_SETUP.md`

---

**Backend API Ready! 🚀**

Run `npm run dev` in the `backend` folder to start.
