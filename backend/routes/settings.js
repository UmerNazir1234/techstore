import express from 'express';
import Settings from '../models/Settings.js';
import upload from '../middleware/upload.js';
import { v2 as cloudinary } from 'cloudinary';
import { Readable } from 'stream';

const router = express.Router();

// Upload helper function - uploads buffer to Cloudinary
const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    try {
      // Reconfigure Cloudinary with current environment
      cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
      });

      const stream = cloudinary.uploader.upload_stream(
        {
          resource_type: 'image',
          folder: 'ecommerce/settings',
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result.secure_url);
          }
        }
      );

      const readable = Readable.from(buffer);
      readable.pipe(stream);
    } catch (error) {
      reject(error);
    }
  });
};

// GET settings
router.get('/', async (req, res) => {
  try {
    let settings = await Settings.findOne();
    
    // If no settings exist, create defaults
    if (!settings) {
      settings = new Settings({
        shopName: 'My Shop',
        email: 'info@myshop.com',
        phone: '+1 (555) 123-4567',
        address: '123 Business St, City',
        taxRate: 0,
        currency: 'USD',
        invoiceTemplate: 'detailed',
        serviceCharges: 0,
        serviceChargesLabel: 'Service Charges',
      });
      await settings.save();
    }
    
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE settings
router.put('/', upload.single('logo'), async (req, res) => {
  try {
    let settings = await Settings.findOne();
    
    // If a logo file was uploaded, upload to Cloudinary and set URL
    if (req.file) {
      const logoUrl = await uploadToCloudinary(req.file.buffer);
      req.body.shopLogo = logoUrl;
    }
    
    if (!settings) {
      settings = new Settings(req.body);
    } else {
      Object.assign(settings, req.body);
    }
    
    await settings.save();
    res.json(settings);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
