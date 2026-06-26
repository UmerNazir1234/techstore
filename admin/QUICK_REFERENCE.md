# Quick Reference - Backend Setup & API

## ⚡ 5-Minute Setup

### 1. Create Backend Config
```bash
cd backend
cp .env.example .env
# Edit .env with your credentials
```

### 2. Start Backend
```bash
cd backend
npm run dev
```
Runs on: `http://localhost:5000`

### 3. Test Health
```bash
curl http://localhost:5000/api/health
# Response: {"status":"Backend is running"}
```

---

## 📋 Environment Variables

Add to `backend/.env`:

```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/admin-dashboard
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

---

## 🔌 API Endpoints Quick List

**Base URL:** `http://localhost:5000/api`

### Products
- `GET /products` - Get all
- `POST /products` - Create
- `PUT /products/:id` - Update
- `DELETE /products/:id` - Delete
- `POST /products/:id/upload` - Upload images

### Orders
- `GET /orders` - Get all
- `POST /orders` - Create
- `PUT /orders/:id` - Update
- `DELETE /orders/:id` - Delete

### Customers
- `GET /customers` - Get all
- `POST /customers` - Create
- `PUT /customers/:id` - Update
- `DELETE /customers/:id` - Delete

### Settings
- `GET /settings` - Get
- `PUT /settings` - Update

### Health
- `GET /health` - Status check

---

## 📝 Example API Calls

### Create Product
```javascript
const response = await fetch('http://localhost:5000/api/products', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Laptop',
    sku: 'LAP-001',
    price: 999,
    quantity: 10,
    category: 'Electronics',
    description: 'High-performance laptop'
  })
});
const product = await response.json();
```

### Upload Images
```javascript
const formData = new FormData();
formData.append('images', file1);
formData.append('images', file2);

const response = await fetch(
  `http://localhost:5000/api/products/${productId}/upload`,
  {
    method: 'POST',
    body: formData
  }
);
```

### Create Order
```javascript
const response = await fetch('http://localhost:5000/api/orders', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    customerName: 'John Doe',
    items: [...cartItems],
    subtotal: 100,
    tax: 10,
    total: 110,
    paymentMethod: 'card'
  })
});
```

---

## 📁 Folder Structure

```
project/
├── backend/                    ← Express.js server
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
└── (frontend files)
```

---

## 🚀 Running Both Frontend & Backend

### Terminal 1: Frontend
```bash
cd /vercel/share/v0-project
npm run dev
# http://localhost:3000
```

### Terminal 2: Backend
```bash
cd /vercel/share/v0-project/backend
npm run dev
# http://localhost:5000
```

---

## 🔧 Commands

### Start Backend
```bash
npm run dev          # Development (hot reload)
npm start            # Production
npm install          # Install dependencies
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB Connection Failed | Check .env MONGODB_URI |
| Cloudinary Upload Failed | Verify API credentials |
| CORS Error | Check FRONTEND_URL in .env |
| Port 5000 in use | Kill process: `lsof -i :5000` |
| Module not found | Run: `npm install` |

---

## 📚 Documentation

- **Full Backend Docs:** `backend/README.md`
- **Setup Guide:** `BACKEND_SETUP.md`

---

## ✅ Verification Checklist

- [ ] .env file created with credentials
- [ ] MongoDB connection working
- [ ] Cloudinary credentials valid
- [ ] Backend starts without errors
- [ ] Health check returns status
- [ ] Frontend can reach backend API
- [ ] Images upload to Cloudinary
- [ ] Data persists in MongoDB

---

## 🔐 Security

- Keep .env out of git
- Use strong passwords
- Rotate API keys regularly
- Use HTTPS in production
- Validate all inputs

---

**Ready to go!** Start backend, create .env, and connect frontend to API.
