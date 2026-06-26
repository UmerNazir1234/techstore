# Project Structure Overview

## Complete Project Architecture

```
project-root/
│
├── 📁 app/                          (Next.js App Router)
│   ├── page.tsx                    (Home page)
│   ├── layout.tsx                  (Root layout)
│   ├── dashboard/
│   │   ├── page.tsx
│   │   └── layout.tsx
│   ├── products/
│   │   ├── page.tsx
│   │   └── layout.tsx
│   ├── pos/
│   │   └── page.tsx               (POS Billing)
│   ├── orders/
│   │   ├── page.tsx
│   │   └── layout.tsx
│   ├── settings/
│   │   └── page.tsx               (Settings with service charges)
│   ├── customers/
│   │   └── page.tsx
│   └── reports/
│       └── page.tsx
│
├── 📁 components/
│   ├── admin-layout.tsx
│   ├── bill-viewer.tsx
│   ├── product-form.tsx
│   ├── sidebar.tsx
│   ├── header.tsx
│   └── ui/                        (shadcn components)
│       ├── button.tsx
│       ├── input.tsx
│       ├── card.tsx
│       └── ...
│
├── 📁 lib/
│   ├── store.ts                   (Zustand state management)
│   ├── schemas.ts                 (Zod validation)
│   └── utils.ts
│
├── 📁 backend/                    ⭐ NEW - PRODUCTION BACKEND
│   ├── 📁 config/
│   │   ├── database.js            (MongoDB connection)
│   │   └── cloudinary.js          (Cloudinary setup)
│   │
│   ├── 📁 models/                 (Mongoose schemas)
│   │   ├── Product.js             (Product schema)
│   │   ├── Order.js               (Order schema)
│   │   ├── Customer.js            (Customer schema)
│   │   └── Settings.js            (Settings schema)
│   │
│   ├── 📁 routes/                 (API endpoints)
│   │   ├── products.js            (6 endpoints)
│   │   ├── orders.js              (5 endpoints)
│   │   ├── customers.js           (5 endpoints)
│   │   └── settings.js            (2 endpoints)
│   │
│   ├── 📁 middleware/
│   │   └── upload.js              (Multer file upload)
│   │
│   ├── 📁 node_modules/           (Dependencies installed)
│   │   └── express, mongoose, cloudinary, ...
│   │
│   ├── index.js                   (Main server entry - 170 lines)
│   ├── package.json               (Dependencies)
│   ├── package-lock.json
│   ├── README.md                  (API documentation)
│   ├── .env.example               (Environment template)
│   └── .env                       (Your credentials - create this)
│
├── 📄 BACKEND_SETUP.md            (Step-by-step setup guide)
├── 📄 QUICK_REFERENCE.md          (Quick API reference)
├── 📄 PROJECT_STRUCTURE.md        (This file)
├── 📄 POS_ENHANCEMENTS.md         (POS features)
│
├── 📁 public/
│   ├── images/
│   └── ...
│
├── package.json                   (Frontend dependencies)
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.ts
└── globals.css
```

---

## Frontend (Next.js 15)

### Pages & Features

| Page | Features | Status |
|------|----------|--------|
| **Dashboard** | Overview stats, charts | ✅ Complete |
| **Products** | CRUD operations, manage inventory | ✅ Complete |
| **POS Billing** | Search, dynamic tax, service charges | ✅ Complete |
| **Orders** | View orders, status management | ✅ Complete |
| **Customers** | Customer list, purchase history | ✅ Complete |
| **Settings** | Shop config, tax, service charges | ✅ Complete |
| **Reports** | Analytics and data visualization | ✅ Complete |

### State Management

- **Zustand** - Local state & caching
- **React Hook Form** - Form management
- **Zod** - Input validation

---

## Backend (Express.js - NEW)

### Core Architecture

**Entry Point:** `backend/index.js`

```
Express Server (Port 5000)
    ├─ CORS Middleware
    ├─ JSON Parser
    ├─ Routes
    │   ├─ /api/products
    │   ├─ /api/orders
    │   ├─ /api/customers
    │   └─ /api/settings
    ├─ Error Handler
    └─ Health Check
```

### API Endpoints (20+)

**Base URL:** `http://localhost:5000/api`

#### Products (6)
- `GET /products` - List all
- `GET /products/:id` - Get one
- `POST /products` - Create
- `PUT /products/:id` - Update
- `DELETE /products/:id` - Delete + remove from Cloudinary
- `POST /products/:id/upload` - Upload images

#### Orders (5)
- `GET /orders` - List all
- `GET /orders/:id` - Get one
- `POST /orders` - Create
- `PUT /orders/:id` - Update
- `DELETE /orders/:id` - Delete

#### Customers (5)
- `GET /customers` - List all
- `GET /customers/:id` - Get one
- `POST /customers` - Create
- `PUT /customers/:id` - Update
- `DELETE /customers/:id` - Delete

#### Settings (2)
- `GET /settings` - Get settings
- `PUT /settings` - Update settings

#### Health (1)
- `GET /health` - Check status

### Database Models

#### Product
```javascript
{
  name: String (required)
  sku: String (unique, required)
  price: Number (required)
  quantity: Number (required)
  category: String (required)
  description: String
  image: String (main image)
  images: [{url, cloudinaryId}]
  colors: [String]
  sizes: [String]
  createdAt, updatedAt
}
```

#### Order
```javascript
{
  orderNumber: String (unique, auto)
  customerName: String (required)
  items: [{productId, productName, quantity, price, total}]
  subtotal: Number
  tax: Number
  serviceCharges: Number
  total: Number
  status: String (pending/completed/cancelled)
  paymentMethod: String (cash/card/transfer)
  createdAt, updatedAt
}
```

#### Customer
```javascript
{
  name: String (required)
  email: String
  phone: String (required)
  totalSpent: Number
  orderCount: Number
  createdAt, updatedAt
}
```

#### Settings
```javascript
{
  shopName: String
  email: String
  phone: String
  address: String
  taxRate: Number
  currency: String
  invoiceTemplate: String
  serviceCharges: Number
  serviceChargesLabel: String
  createdAt, updatedAt
}
```

---

## Database (MongoDB)

### Connection
- **Atlas** (Cloud - Recommended)
- **Local MongoDB** (Optional)

### Collections (4)
1. **products** - Product inventory
2. **orders** - Customer orders
3. **customers** - Customer database
4. **settings** - Shop configuration

### Auto-Generated
- `_id` (MongoDB ObjectId)
- `createdAt` (timestamp)
- `updatedAt` (timestamp)

---

## Storage (Cloudinary)

### Purpose
- Store product images
- CDN delivery
- Automatic cleanup on delete

### Folder Structure
```
cloudinary/
└── products/
    ├── product-1.jpg
    ├── product-2.jpg
    └── ...
```

---

## Environment Variables

### Frontend (in root)
```env
# Next.js specific
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Backend (in /backend)
```env
# MongoDB
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/admin-dashboard

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Server
PORT=5000
NODE_ENV=development

# CORS
FRONTEND_URL=http://localhost:3000
```

---

## Deployment Structure

### Frontend
- Deploy to Vercel (automatic)
- Build: `npm run build`
- Production: `npm start`

### Backend
- Deploy to Heroku / AWS / DigitalOcean
- Build: `npm install`
- Start: `npm start`
- Port: 5000

### Database
- MongoDB Atlas (Free tier available)

### Images
- Cloudinary (Free tier available)

---

## Development Workflow

### Terminal 1: Frontend
```bash
cd /vercel/share/v0-project
npm run dev
# Runs on http://localhost:3000
```

### Terminal 2: Backend
```bash
cd /vercel/share/v0-project/backend
npm run dev
# Runs on http://localhost:5000
```

### API Calls
Frontend → `http://localhost:5000/api/...`

---

## File Statistics

### Frontend
- **Pages:** 7
- **Components:** 15+
- **Utilities:** 2
- **State Management:** Zustand

### Backend
- **Models:** 4
- **Routes:** 4 files
- **Endpoints:** 20+
- **Middleware:** 1 (file upload)
- **Config:** 2 (database, cloudinary)

### Documentation
- **BACKEND_SETUP.md** - Setup guide
- **QUICK_REFERENCE.md** - API reference
- **backend/README.md** - Backend docs

---

## Technology Stack

### Frontend
- Next.js 15
- React 19
- Tailwind CSS v4
- TypeScript
- Zustand
- React Hook Form
- Zod

### Backend
- Node.js
- Express.js
- Mongoose
- Cloudinary SDK
- Multer

### Database
- MongoDB (Atlas)

### Hosting
- Images: Cloudinary (CDN)
- Database: MongoDB Atlas
- Frontend: Vercel
- Backend: Heroku/AWS/DigitalOcean

---

## Key Features

### POS Billing
- ✅ Product search (by name/SKU)
- ✅ Dynamic tax calculation
- ✅ Configurable service charges
- ✅ Multiple payment methods
- ✅ Bill generation

### Product Management
- ✅ Full CRUD operations
- ✅ Image uploads to Cloudinary
- ✅ Inventory tracking
- ✅ Category management

### Order Management
- ✅ Order creation & tracking
- ✅ Auto-generated order numbers
- ✅ Customer auto-creation
- ✅ Status management

### Customer Tracking
- ✅ Customer database
- ✅ Purchase history
- ✅ Total spending calculation
- ✅ Order count tracking

### Settings Management
- ✅ Shop configuration
- ✅ Tax settings
- ✅ Service charges
- ✅ Currency selection

---

## Summary

**Frontend:** Complete Next.js admin dashboard with 7 pages and full UI

**Backend:** Production-ready Express.js API with 20+ endpoints

**Database:** MongoDB with 4 models for products, orders, customers, settings

**Storage:** Cloudinary for image hosting with automatic CDN delivery

**State:** Zustand for local state + MongoDB for persistence

**Status:** ✅ Fully functional and ready for production!
