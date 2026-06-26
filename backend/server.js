import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import dns from "dns";

dns.setServers(["1.1.1.1", "8.8.8.8"])

// Load environment variables FIRST before any imports that use them
console.log('🔄 Loading environment variables...');
dotenv.config();
console.log('✅ Environment variables loaded');

// Verify Cloudinary credentials are available
console.log('\n🔍 Checking Cloudinary configuration...');
console.log('CLOUDINARY_CLOUD_NAME:', process.env.CLOUDINARY_CLOUD_NAME ? '✅ Loaded' : '❌ MISSING');
console.log('CLOUDINARY_API_KEY:', process.env.CLOUDINARY_API_KEY ? '✅ Loaded' : '❌ MISSING');
console.log('CLOUDINARY_API_SECRET:', process.env.CLOUDINARY_API_SECRET ? '✅ Loaded' : '❌ MISSING');
console.log('');

import connectDB from './config/database.js';
import errorHandler from './middleware/errorHandler.js';

import productRoutes from './routes/products.js';
import orderRoutes from './routes/orders.js';
import customerRoutes from './routes/customers.js';
import settingsRoutes from './routes/settings.js';
import adminRoutes from './routes/admin.js';
import dashboardRoutes from './routes/dashboard.js';

const app = express();
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // Connect MongoDB
    await connectDB();
    console.log('✅ MongoDB connection successful');

    // Middleware
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    // CORS
    app.use(
      cors({
        origin: [
          process.env.FRONTEND_URL || 'http://localhost:3000',
          process.env.ADMIN_URL || 'http://localhost:3001',
        ],
        credentials: true,
      })
    );

    // Routes
    app.use('/api/admin', adminRoutes);
    app.use('/api/admin/dashboard', dashboardRoutes);
    app.use('/api/products', productRoutes);
    app.use('/api/orders', orderRoutes);
    app.use('/api/customers', customerRoutes);
    app.use('/api/settings', settingsRoutes);

    // Health Route
    app.get('/api/health', (req, res) => {
      res.status(200).json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString(),
      });
    });

    // Debug endpoint - check environment variables
    app.get('/api/debug/env', (req, res) => {
      res.status(200).json({
        success: true,
        cloudinary: {
          CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || 'MISSING',
          CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY ? 'SET' : 'MISSING',
          CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET ? 'SET' : 'MISSING',
        },
        database: {
          MONGODB_URI: process.env.MONGODB_URI || 'MISSING',
        },
      });
    });

    // 404 Route
    app.use('*', (req, res) => {
      res.status(404).json({
        success: false,
        message: 'Route not found',
      });
    });

    // Error Handler
    app.use(errorHandler);

    const server = app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(
        `📱 Frontend: ${process.env.FRONTEND_URL || 'http://localhost:3000'
        }`
      );
      console.log(
        `🔧 Admin: ${process.env.ADMIN_URL || 'http://localhost:3001'
        }`
      );
    });

    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`\n❌ Port ${PORT} is already in use`);
        console.log(
          `Run: netstat -ano | findstr :${PORT}`
        );
        process.exit(1);
      }

      console.error(err);
      process.exit(1);
    });

    // Graceful shutdown
    process.on('SIGINT', () => {
      console.log('\n🛑 Shutting down server...');
      server.close(() => {
        console.log('✅ Server stopped');
        process.exit(0);
      });
    });

    process.on('SIGTERM', () => {
      console.log('\n🛑 SIGTERM received...');
      server.close(() => {
        console.log('✅ Server stopped');
        process.exit(0);
      });
    });
  } catch (error) {
    console.error('❌ Failed to start server');
    console.error(error);
    process.exit(1);
  }
}

startServer();