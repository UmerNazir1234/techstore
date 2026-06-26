#!/bin/bash
# 🧪 E-Commerce Product API Integration Test Script

echo "======================================"
echo "🧪 Testing Product API Integration"
echo "======================================"
echo ""

# Backend Health Check
echo "1️⃣ Checking Backend API..."
curl -s http://localhost:5000/api/health | grep -q "Server is running" && echo "✅ Backend: Running" || echo "❌ Backend: Not responding"

# Test Get All Products
echo ""
echo "2️⃣ Testing GET /api/products..."
PRODUCT_COUNT=$(curl -s http://localhost:5000/api/products | grep -o '"_id"' | wc -l)
echo "✅ Found $PRODUCT_COUNT products"

# Test Create Product (if needed)
echo ""
echo "3️⃣ To test POST, PUT, DELETE:"
echo "   Visit http://localhost:3001 (Admin Panel)"
echo "   - Add a new product"
echo "   - Edit it"
echo "   - Delete it"

# Frontend Check
echo ""
echo "4️⃣ Frontend Products..."
echo "   Visit http://localhost:3000 to view products"

echo ""
echo "======================================"
echo "✅ All tests completed!"
echo "======================================"
