import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('\n🔍 BACKEND DIAGNOSTIC REPORT\n');
console.log('='.repeat(50));

// Check Node version
console.log('\n1️⃣ Node.js Version:');
console.log('   ' + process.version);

// Check environment
console.log('\n2️⃣ Environment Variables:');
const envFile = path.join(__dirname, '.env');
if (fs.existsSync(envFile)) {
  const env = fs.readFileSync(envFile, 'utf-8');
  console.log('   ✅ .env file found');
  console.log('   ' + env.split('\n').filter(l => l).join('\n   '));
} else {
  console.log('   ❌ .env file NOT found');
}

// Check required files
console.log('\n3️⃣ Required Files:');
const files = [
  'server.js',
  'package.json',
  'config/database.js',
  'middleware/errorHandler.js',
  'routes/products.js',
  'routes/orders.js',
  'routes/customers.js',
  'routes/settings.js',
];

files.forEach(file => {
  const fullPath = path.join(__dirname, file);
  if (fs.existsSync(fullPath)) {
    console.log(`   ✅ ${file}`);
  } else {
    console.log(`   ❌ ${file} - MISSING`);
  }
});

// Check models
console.log('\n4️⃣ Models:');
const models = ['Product.js', 'Order.js', 'Customer.js', 'Settings.js'];
models.forEach(model => {
  const fullPath = path.join(__dirname, 'models', model);
  if (fs.existsSync(fullPath)) {
    console.log(`   ✅ ${model}`);
  } else {
    console.log(`   ❌ ${model} - MISSING`);
  }
});

// Check package.json
console.log('\n5️⃣ Package.json:');
const packageJson = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf-8'));
console.log(`   Type: ${packageJson.type}`);
console.log(`   Main: ${packageJson.main}`);
console.log(`   Dev Script: ${packageJson.scripts.dev}`);

// Check dependencies
console.log('\n6️⃣ Dependencies Installed:');
const deps = ['express', 'mongoose', 'dotenv', 'cors', 'express-validator'];
deps.forEach(dep => {
  const depPath = path.join(__dirname, 'node_modules', dep);
  if (fs.existsSync(depPath)) {
    console.log(`   ✅ ${dep}`);
  } else {
    console.log(`   ❌ ${dep} - NOT INSTALLED`);
  }
});

console.log('\n' + '='.repeat(50));
console.log('✅ Diagnostic complete!\n');
