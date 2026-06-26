import { v2 as cloudinary } from 'cloudinary';

console.log('\n🔧 Initializing Cloudinary Config...');

// Check if environment variables exist
const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

console.log('Environment Variables:');
console.log('  CLOUDINARY_CLOUD_NAME:', cloudName ? `✅ "${cloudName}"` : '❌ MISSING');
console.log('  CLOUDINARY_API_KEY:', apiKey ? `✅ "${apiKey}"` : '❌ MISSING');
console.log('  CLOUDINARY_API_SECRET:', apiSecret ? `✅ "${apiSecret}"` : '❌ MISSING');

if (!cloudName || !apiKey || !apiSecret) {
  console.error('\n🚨 CRITICAL ERROR: Cloudinary credentials missing!');
  console.error('Please ensure .env file has:');
  console.error('  CLOUDINARY_CLOUD_NAME=your_value');
  console.error('  CLOUDINARY_API_KEY=your_value');
  console.error('  CLOUDINARY_API_SECRET=your_value');
}

// Configure Cloudinary
cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
  secure: true,
});

console.log('✅ Cloudinary configured\n');

export default cloudinary;
