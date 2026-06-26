# Product API Integration Setup Guide

## ✅ What's Been Fixed

### 1. **Backend API**
- ✅ Product CRUD endpoints (Create, Read, Update, Delete)
- ✅ MongoDB integration
- ✅ Error handling and validation
- ✅ Cloudinary configuration ready

### 2. **Admin Panel**
- ✅ Connected to backend API (not local store)
- ✅ Real-time product management
- ✅ Add, Edit, Delete products
- ✅ Multi-image upload support
- ✅ Loading states and error handling

### 3. **Frontend**
- ✅ API integration for product fetching
- ✅ Filtering, searching, and pagination support
- ✅ Responsive product display

---

## 🚀 How to Use

### Step 1: Start the Backend Server
```bash
cd D:\Ecommerace_umer\backend
npm run dev
```
✅ Server will run on http://localhost:5000

### Step 2: Start the Admin Panel
```bash
cd D:\Ecommerace_umer\admin
npm run dev
```
✅ Admin will run on http://localhost:3001

### Step 3: Start the Frontend
```bash
cd D:\Ecommerace_umer\frontend
npm run dev
```
✅ Frontend will run on http://localhost:3000

---

## 📝 Testing Product Management

### Test 1: Add a Product (Admin)
1. Go to http://localhost:3001
2. Click "Products" → "Add Product"
3. Fill in:
   - **Name**: Test Product
   - **SKU**: TEST-001
   - **Price**: 29.99
   - **Quantity**: 50
   - **Category**: Electronics
   - **Description**: This is a test product
4. Upload images (drag & drop)
5. Click "Add Product"

**Expected Result**: 
- Product appears in admin table
- API call to: `POST /api/products`
- Data saved to MongoDB

---

### Test 2: View Products (Frontend)
1. Go to http://localhost:3000
2. You should see the products you added in admin
3. Click on a product to view details

**Expected Result**:
- Products fetched from API
- API call to: `GET /api/products`
- Images display from the API

---

### Test 3: Edit a Product (Admin)
1. Go to Admin → Products
2. Click the edit icon on any product
3. Change some details
4. Click "Update Product"

**Expected Result**:
- Product updated in database
- API call to: `PUT /api/products/:id`
- Changes visible immediately

---

### Test 4: Delete a Product (Admin)
1. Go to Admin → Products
2. Click the delete icon
3. Confirm deletion

**Expected Result**:
- Product removed from database
- API call to: `DELETE /api/products/:id`
- Product disappears from list

---

## 🖼️ Image Upload Setup (Cloudinary)

### To Enable Cloudinary Image Uploads:

1. **Sign up for Cloudinary** (free): https://cloudinary.com
2. **Get your credentials**:
   - Cloud Name
   - API Key
   - API Secret

3. **Update .env file**:
```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

4. **Create Upload Preset**:
   - Go to Cloudinary Dashboard → Settings → Upload
   - Create unsigned preset (for browser uploads)
   - Update `lib/api.ts` with preset name

---

## 🔗 API Endpoints Reference

| Method | Endpoint | Purpose |
|--------|----------|---------|
| `GET` | `/api/products` | Get all products (with filters) |
| `GET` | `/api/products/:id` | Get single product |
| `POST` | `/api/products` | Create new product |
| `PUT` | `/api/products/:id` | Update product |
| `DELETE` | `/api/products/:id` | Delete product |
| `GET` | `/api/health` | Check server status |

---

## 📊 Query Parameters for GET /api/products

```
?category=Electronics      # Filter by category
&search=headphones         # Search products
&sort=price-low           # Sort (price-low, price-high, rating)
&page=1                   # Page number
&limit=8                  # Items per page
```

### Example:
```
GET http://localhost:5000/api/products?category=Electronics&sort=price-high&page=1&limit=10
```

---

## 🛠️ Troubleshooting

### Issue: "Failed to fetch products"
**Solution**: 
- Check backend is running on port 5000
- Check `.env.local` files in admin/frontend have correct API_URL
- Check CORS is enabled in server.js

### Issue: Images not uploading
**Solution**:
- For now, images are stored as base64 in MongoDB
- To use Cloudinary, configure credentials in .env
- Update upload preset in `lib/api.ts`

### Issue: "Port 5000 already in use"
**Solution**:
```powershell
# Kill the process
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

---

## 📁 File Structure

```
backend/
  ├── routes/products.js          # Product endpoints
  ├── models/Product.js           # MongoDB schema
  ├── config/cloudinary.js        # Cloudinary setup
  └── .env                        # Configuration

admin/
  ├── lib/api.ts                  # API service
  ├── lib/store.ts                # Zustand store (now uses API)
  ├── app/products/page.tsx       # Products page
  └── .env.local                  # Environment vars

frontend/
  ├── lib/api.ts                  # API service
  ├── app/product/[id]/page.tsx   # Product detail
  └── .env.local                  # Environment vars
```

---

## ✨ Features Working

✅ **Admin Panel**
- Add products with images
- Edit product details
- Delete products
- Real-time updates

✅ **Frontend**
- Display products from API
- Filter by category
- Search functionality
- Pagination
- Product details view

✅ **Database**
- MongoDB integration
- Product persistence
- Image storage (base64 or Cloudinary URLs)

---

## 🔄 Data Flow

```
Admin (Add Product)
    ↓
API Service (lib/api.ts)
    ↓
Express API (POST /api/products)
    ↓
MongoDB (Save Product)
    ↓
Zustand Store (Update products)
    ↓
Admin Table (Display)

Frontend (View Products)
    ↓
API Service (lib/api.ts)
    ↓
Express API (GET /api/products)
    ↓
MongoDB (Fetch Products)
    ↓
Product List (Display)
```

---

## 📞 Need Help?

If products don't appear:
1. Check backend server is running
2. Verify MongoDB is running
3. Check browser console for errors
4. Check terminal for API errors
5. Ensure .env files are configured

---

**Happy Coding! 🚀**
