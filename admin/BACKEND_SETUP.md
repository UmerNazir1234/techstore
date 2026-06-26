# Backend Setup Guide - Express.js + MongoDB + Cloudinary

This guide walks you through setting up the Express.js backend with MongoDB and Cloudinary integration.

## Architecture Overview

```
Frontend (Next.js 15)
      ↓
  (HTTP API Calls)
      ↓
Backend (Express.js on port 5000)
      ↓
  ├─ MongoDB (Database)
  ├─ Cloudinary (Image Storage)
  └─ Local File System (Temporary)
```

## Step 1: MongoDB Setup (Cloud)

### Using MongoDB Atlas (FREE)

1. **Create MongoDB Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Click "Sign Up"
   - Complete registration

2. **Create Cluster**
   - Click "Create" → "Build a Cluster"
   - Select "FREE" tier
   - Choose region closest to you
   - Click "Create Cluster"
   - Wait 2-3 minutes for creation

3. **Create Database User**
   - In "Security" → "Database Access"
   - Click "Add New Database User"
   - Username: any name (e.g., `admin`)
   - Password: Generate secure password (save it!)
   - Click "Add User"

4. **Get Connection String**
   - Go to "Databases" → "Connect"
   - Select "Connect your application"
   - Copy connection string
   - Replace `<password>` with your password
   - Replace `myFirstDatabase` with `admin-dashboard`
   
   Example:
   ```
   mongodb+srv://admin:MyPassword123@cluster.mongodb.net/admin-dashboard?retryWrites=true&w=majority
   ```

5. **Whitelist IP** (Important!)
   - Go to "Network Access"
   - Click "Add IP Address"
   - Select "Allow access from anywhere" (for development)
   - Click "Confirm"

## Step 2: Cloudinary Setup

1. **Create Cloudinary Account**
   - Go to https://cloudinary.com/
   - Click "Sign Up For Free"
   - Complete registration with email

2. **Get Credentials**
   - Go to Dashboard
   - Copy these values:
     - Cloud Name
     - API Key
     - API Secret (keep this secret!)

## Step 3: Backend Configuration

### Create .env File

In `/backend` folder, create `.env`:

```env
# MongoDB - Copy from MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://admin:PASSWORD@cluster-name.mongodb.net/admin-dashboard?retryWrites=true&w=majority

# Cloudinary - Copy from Cloudinary Dashboard
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Server
PORT=5000
NODE_ENV=development

# Frontend URL for CORS
FRONTEND_URL=http://localhost:3000
```

Replace with your actual credentials!

### Install Dependencies

```bash
cd backend
npm install
```

## Step 4: Start Backend Server

### Development Mode (with hot reload)

```bash
cd backend
npm run dev
```

You should see:
```
Backend server running on port 5000
CORS enabled for: http://localhost:3000
MongoDB connected successfully
```

### Check Backend Health

Open in browser: http://localhost:5000/api/health

Should return: `{"status":"Backend is running"}`

## Step 5: Frontend Integration (Next)

Once backend is running, the frontend needs to use the API endpoints.

### Key Changes Needed:

1. **Update API Calls**
   - Currently: Data stored in Zustand only
   - Now: Call backend API to persist data
   - Backend URL: `http://localhost:5000/api`

2. **Image Uploads**
   - Frontend uploads files to backend
   - Backend uploads to Cloudinary
   - URL stored in MongoDB

## Folder Structure

```
project/
├── frontend/                 (Next.js - port 3000)
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── package.json
│
├── backend/                  (Express.js - port 5000)
│   ├── config/
│   │   ├── database.js
│   │   └── cloudinary.js
│   ├── models/
│   │   ├── Product.js
│   │   ├── Order.js
│   │   ├── Customer.js
│   │   └── Settings.js
│   ├── routes/
│   │   ├── products.js
│   │   ├── orders.js
│   │   ├── customers.js
│   │   └── settings.js
│   ├── middleware/
│   │   └── upload.js
│   ├── index.js
│   ├── package.json
│   ├── .env
│   └── .env.example
```

## API Endpoints

### Base URL: `http://localhost:5000/api`

### Products
```
GET    /products              - Get all products
GET    /products/:id          - Get single product
POST   /products              - Create product
PUT    /products/:id          - Update product
DELETE /products/:id          - Delete product
POST   /products/:id/upload   - Upload images
```

### Orders
```
GET    /orders                - Get all orders
GET    /orders/:id            - Get single order
POST   /orders                - Create order
PUT    /orders/:id            - Update order
DELETE /orders/:id            - Delete order
```

### Customers
```
GET    /customers             - Get all customers
GET    /customers/:id         - Get single customer
POST   /customers             - Create customer
PUT    /customers/:id         - Update customer
DELETE /customers/:id         - Delete customer
```

### Settings
```
GET    /settings              - Get settings
PUT    /settings              - Update settings
```

## Running Multiple Services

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

## Troubleshooting

### MongoDB Connection Error

**Error:** `connect ECONNREFUSED 127.0.0.1:27017`

**Solution:**
- Check MongoDB URI in `.env`
- Verify connection string is correct
- Ensure IP whitelist includes your IP in MongoDB Atlas
- Test with `mongosh` if local MongoDB

### Cloudinary Upload Failed

**Error:** `Authentication failed`

**Solution:**
- Verify Cloudinary credentials in `.env`
- Check API Secret (copy carefully, no extra spaces)
- Ensure image file size < 5MB
- Use valid image format (JPEG, PNG, GIF, WebP)

### CORS Error in Browser Console

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
- Check `FRONTEND_URL` in backend `.env`
- Ensure it matches your frontend URL
- Restart backend server after changing

### Backend Won't Start

**Solution:**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Ensure Node.js version >= 14
- Check port 5000 not in use

## Security Notes

🔒 **Important:**
- Never commit `.env` file to git
- Use `.env.example` as template
- Keep `CLOUDINARY_API_SECRET` secret
- Use strong MongoDB password
- Rotate API keys regularly

## Next Steps

1. ✅ MongoDB configured
2. ✅ Cloudinary configured
3. ✅ Backend running
4. ⏭️ Connect frontend to API
5. ⏭️ Test data persistence
6. ⏭️ Deploy backend

## Support

For issues:
1. Check console logs for error messages
2. Verify environment variables
3. Test API endpoints with curl/Postman
4. Check MongoDB Atlas status
5. Verify Cloudinary credentials

