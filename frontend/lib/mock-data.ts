export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  images: string[];
  description: string;
  rating: number;
  reviews: number;
}

export const sliderImages = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&h=400&fit=crop',
    alt: 'Summer Collection 2024',
    title: 'Summer Collection 2024',
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&h=400&fit=crop',
    alt: 'New Arrivals',
    title: 'New Arrivals',
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200&h=400&fit=crop',
    alt: 'Exclusive Deals',
    title: 'Exclusive Deals - Up to 50% Off',
  },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 99.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop',
    ],
    description: 'Premium wireless headphones with noise cancellation',
    rating: 4.5,
    reviews: 128,
  },
  {
    id: '2',
    name: 'Smart Watch',
    price: 199.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17e?w=400&h=400&fit=crop',
    ],
    description: 'Advanced fitness tracking and notifications',
    rating: 4.7,
    reviews: 256,
  },
  {
    id: '3',
    name: 'Wireless Speaker',
    price: 79.99,
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=400&h=400&fit=crop',
    ],
    description: '360-degree surround sound experience',
    rating: 4.3,
    reviews: 89,
  },
  {
    id: '4',
    name: 'Camera',
    price: 749.99,
    category: 'Photography',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop',
    ],
    description: '4K digital camera with advanced features',
    rating: 4.8,
    reviews: 342,
  },
  {
    id: '5',
    name: 'Smartphone',
    price: 899.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1592286927505-1def25115558?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1592286927505-1def25115558?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=400&h=400&fit=crop',
    ],
    description: 'Latest smartphone with cutting-edge technology',
    rating: 4.6,
    reviews: 512,
  },
  {
    id: '6',
    name: 'Laptop',
    price: 1299.99,
    category: 'Computers',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1588872657840-218e412ee62e?w=400&h=400&fit=crop',
    ],
    description: 'High-performance laptop for professionals',
    rating: 4.7,
    reviews: 287,
  },
];

export const categories = ['All', 'Electronics', 'Audio', 'Photography', 'Computers'];
