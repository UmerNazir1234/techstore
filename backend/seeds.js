import Product from './models/Product.js';
import connectDB from './config/database.js';

const seedProducts = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'Premium wireless headphones with noise cancellation and 30-hour battery life. Experience crystal-clear audio with active noise cancellation technology.',
    price: 99.99,
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500',
      'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=500',
    ],
    rating: 4.5,
    reviews: 128,
    stock: 50,
    isActive: true,
  },
  {
    id: '2',
    name: 'Smart Watch',
    description: 'Feature-rich smartwatch with fitness tracking, heart rate monitoring, and 7-day battery life. Stay connected and healthy on the go.',
    price: 199.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
      'https://images.unsplash.com/photo-1453903542989-aba01c2a5a89?w=500',
      'https://images.unsplash.com/photo-1523277335684-37898b6baf30?w=500',
    ],
    rating: 4.3,
    reviews: 95,
    stock: 40,
    isActive: true,
  },
  {
    id: '3',
    name: 'Wireless Speaker',
    description: 'Powerful wireless speaker with 360-degree sound and waterproof design. Perfect for indoor and outdoor use.',
    price: 79.99,
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1589003077984-894e133814c9?w=500',
    images: [
      'https://images.unsplash.com/photo-1589003077984-894e133814c9?w=500',
      'https://images.unsplash.com/photo-1589003077984-894e133814c9?w=500',
      'https://images.unsplash.com/photo-1589003077984-894e133814c9?w=500',
    ],
    rating: 4.2,
    reviews: 87,
    stock: 60,
    isActive: true,
  },
  {
    id: '4',
    name: 'Digital Camera',
    description: 'Professional digital camera with 24MP sensor and 4K video recording. Capture stunning photos and videos.',
    price: 749.99,
    category: 'Photography',
    image: 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=500',
    images: [
      'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=500',
      'https://images.unsplash.com/photo-1606986628025-35d57e735ae0?w=500',
      'https://images.unsplash.com/photo-1606933248051-5ce98c997b82?w=500',
    ],
    rating: 4.7,
    reviews: 156,
    stock: 25,
    isActive: true,
  },
  {
    id: '5',
    name: 'Laptop',
    description: 'Powerful laptop with Intel i7 processor, 16GB RAM, and 512GB SSD. Ideal for professionals and creators.',
    price: 1299.99,
    category: 'Computers',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500',
    images: [
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500',
      'https://images.unsplash.com/photo-1588872657840-790ff3bda726?w=500',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
    ],
    rating: 4.6,
    reviews: 203,
    stock: 15,
    isActive: true,
  },
  {
    id: '6',
    name: 'USB-C Hub',
    description: 'Multi-port USB-C hub with HDMI, USB 3.0, and SD card reader. Expand your device connectivity.',
    price: 39.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500',
    images: [
      'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500',
      'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500',
      'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500',
    ],
    rating: 4.1,
    reviews: 62,
    stock: 100,
    isActive: true,
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing products
    await Product.deleteMany({});

    // Insert new products
    await Product.insertMany(seedProducts);

    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
