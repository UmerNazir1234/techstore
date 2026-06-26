import express from 'express';
import Product from '../models/Product.js';
import upload from '../middleware/upload.js';
import cloudinary from '../config/cloudinary.js';
import { Readable } from 'stream';

const router = express.Router();

// Ensure Cloudinary is configured at route level
console.log('\n🔧 Configuring Cloudinary in products route...');
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
console.log('✅ Cloudinary reconfigured in products route\n');

// Get all products with filtering, sorting, and pagination
router.get('/', async (req, res, next) => {
  try {
    const { category, search, sort, page = 1, limit = 8 } = req.query;

    let filter = { isActive: true };

    // Category filter
    if (category && category !== 'All Products') {
      filter.category = category;
    }

    // Search filter
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Sorting
    let sortObj = { createdAt: -1 };
    if (sort === 'price-low') {
      sortObj = { price: 1 };
    } else if (sort === 'price-high') {
      sortObj = { price: -1 };
    } else if (sort === 'rating') {
      sortObj = { rating: -1 };
    }

    // Pagination
    const pageNum = parseInt(page, 10) || 1;
    const pageSize = parseInt(limit, 10) || 8;
    const skip = (pageNum - 1) * pageSize;

    // Execute parallel queries for better performance
    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort(sortObj)
        .skip(skip)
        .limit(pageSize)
        .lean(),
      Product.countDocuments(filter),
    ]);

    // Add caching headers for client-side caching
    res.set('Cache-Control', 'public, max-age=30');

    res.status(200).json({
      success: true,
      count: products.length,
      total,
      pages: Math.ceil(total / pageSize),
      currentPage: pageNum,
      products,
    });
  } catch (error) {
    next(error);
  }
});

// Get single product
router.get('/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).lean();

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    // Add caching headers
    res.set('Cache-Control', 'public, max-age=60');

    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    next(error);
  }
});

// Upload helper function - uploads buffer to Cloudinary
const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    try {
      console.log('  🔐 Reconfiguring Cloudinary for upload...');
      
      // Reconfigure Cloudinary with current environment
      cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
      });

      console.log('  ✅ Cloudinary reconfigured');
      console.log('  📤 Creating upload stream...');

      const stream = cloudinary.uploader.upload_stream(
        {
          resource_type: 'image',
          folder: 'ecommerce/products',
        },
        (error, result) => {
          if (error) {
            console.error('  🔴 Upload error:', error.message);
            console.error('  Error code:', error.http_code);
            reject(error);
          } else {
            console.log('  ✅ Uploaded:', result.secure_url);
            resolve(result.secure_url);
          }
        }
      );

      console.log('  🔗 Piping buffer to stream...');
      
      // Handle stream errors
      stream.on('error', (error) => {
        console.error('  🔴 Stream error:', error.message);
        reject(error);
      });

      const readable = Readable.from(buffer);
      readable.pipe(stream);
    } catch (error) {
      console.error('  🔴 Exception in uploadToCloudinary:', error.message);
      reject(error);
    }
  });
};

// Create product (for admin) with file upload
router.post('/', upload.array('images', 5), async (req, res, next) => {
  try {
    console.log('\n========== CREATE PRODUCT START ==========');
    console.log('📥 Creating product...');
    console.log('Files received:', req.files?.length || 0);
    console.log('Body fields:', Object.keys(req.body));
    console.log('Body data:', req.body);

    let images = [];
    let primaryImage = null;

    // Upload files to Cloudinary if provided
    if (req.files && req.files.length > 0) {
      try {
        console.log('\n🖼️ Starting image upload to Cloudinary...');
        console.log('Total files to upload:', req.files.length);
        
        images = await Promise.all(
          req.files.map((file, index) => {
            console.log(`  File ${index + 1}: ${file.originalname} (${file.size} bytes)`);
            return uploadToCloudinary(file.buffer);
          })
        );
        
        console.log('✅ All images uploaded successfully!');
        console.log('Image URLs:', images);
        primaryImage = images[0]; // First image is the primary
      } catch (uploadError) {
        console.error('\n❌ Image upload failed!');
        console.error('Upload error:', uploadError.message);
        console.error('Error stack:', uploadError.stack);
        
        return res.status(400).json({
          success: false,
          message: 'Failed to upload images to Cloudinary',
          error: uploadError.message,
        });
      }
    } else {
      console.log('⚠️ No files received - proceeding without images');
    }

    const productData = {
      ...req.body,
      isActive: req.body.isActive !== undefined ? req.body.isActive : true,
      images: images.length > 0 ? images : (req.body.images ? (Array.isArray(req.body.images) ? req.body.images : [req.body.images]) : []),
      image: primaryImage || req.body.image || null,
    };

    if (!productData.sku || (typeof productData.sku === 'string' && productData.sku.trim() === '')) {
      productData.sku = undefined;
    }

    console.log('\n💾 Saving to MongoDB...');
    console.log('Product data:', productData);
    
    const product = await Product.create(productData);

    console.log('✅ Product created successfully!');
    console.log('Product ID:', product._id);
    console.log('========== CREATE PRODUCT END ==========\n');
    
    res.status(201).json({
      success: true,
      product,
    });
  } catch (error) {
    console.error('\n❌ Create product error!');
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    console.log('========== CREATE PRODUCT END (ERROR) ==========\n');
    next(error);
  }
});

// Update product (for admin) with optional file upload
router.put('/:id', upload.array('images', 5), async (req, res, next) => {
  try {
    console.log('\n========== UPDATE PRODUCT START ==========');
    console.log('📝 Updating product:', req.params.id);
    console.log('Files received:', req.files?.length || 0);

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    let images = product.images || [];
    let primaryImage = product.image;

    // Upload new files to Cloudinary if provided
    if (req.files && req.files.length > 0) {
      try {
        console.log('🖼️ Uploading new images...');
        const newImages = await Promise.all(
          req.files.map((file, index) => {
            console.log(`  File ${index + 1}: ${file.originalname}`);
            return uploadToCloudinary(file.buffer);
          })
        );
        // Replace old images or append based on req.body.replaceImages flag
        images = req.body.replaceImages === 'true' ? newImages : [...images, ...newImages];
        primaryImage = images[0]; // Update primary image
        console.log('✅ Images uploaded successfully!');
      } catch (uploadError) {
        console.error('❌ Upload error:', uploadError.message);
        return res.status(400).json({
          success: false,
          message: 'Failed to upload images to Cloudinary',
          error: uploadError.message,
        });
      }
    }

    const updateData = {
      ...req.body,
      images: images.length > 0 ? images : undefined,
      image: primaryImage || undefined,
    };

    const unsetData = {};
    if (updateData.sku === '' || (typeof updateData.sku === 'string' && updateData.sku.trim() === '')) {
      unsetData.sku = 1;
      delete updateData.sku;
    }

    // Remove undefined values
    Object.keys(updateData).forEach(key => updateData[key] === undefined && delete updateData[key]);

    console.log('💾 Updating in MongoDB...');
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      Object.keys(unsetData).length > 0 ? { ...updateData, $unset: unsetData } : updateData,
      { new: true, runValidators: true }
    );

    console.log('✅ Product updated successfully!');
    console.log('========== UPDATE PRODUCT END ==========\n');

    res.status(200).json({
      success: true,
      product: updatedProduct,
    });
  } catch (error) {
    console.error('❌ Update error:', error.message);
    console.log('========== UPDATE PRODUCT END (ERROR) ==========\n');
    next(error);
  }
});

// Delete product (for admin)
router.delete('/:id', async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (error) {
    next(error);
  }
});

export default router;
