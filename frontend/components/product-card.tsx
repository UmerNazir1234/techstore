'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart, useShopSettings } from '@/lib/store';
import { formatMoney } from '@/lib/currency';
import Link from 'next/link';
import { Star, ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: any;
}

export function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const addToCart = useCart((state) => state.addToCart);
  const currency = useShopSettings((state) => state.settings.currency);

  // Handle both API (_id) and mock data (id) structures
  const productId = product._id || product.id;
  const productImage = product.images?.[0] || product.image || '/placeholder.png';
  const productRating = product.rating || 4.5;
  const productStock = product.quantity || 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      id: productId,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: productImage,
    });
    router.push('/cart');
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
      <Link href={`/product/${productId}`} className="flex-1">
        <CardContent className="p-0 relative overflow-hidden bg-muted h-64">
          <Image
            src={productImage}
            alt={product.name}
            fill
            className="object-cover hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              // Fallback for broken images
              e.currentTarget.src = '/placeholder.png';
            }}
          />
          <Badge className="absolute top-3 left-3">
            {product.category}
          </Badge>
          {productStock < 20 && productStock > 0 && (
            <Badge className="absolute top-3 right-3 bg-yellow-500">
              Low Stock
            </Badge>
          )}
          {productStock === 0 && (
            <Badge className="absolute top-3 right-3 bg-red-500">
              Out of Stock
            </Badge>
          )}
        </CardContent>

        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-semibold text-sm line-clamp-2 mb-2">{product.name}</h3>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              <Star className="size-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{productRating}</span>
            </div>
            <span className="text-xs text-muted-foreground">({product.reviews || 0})</span>
          </div>

          {/* Price */}
          <div className="mb-4">
            <p className="text-lg font-bold text-primary">{formatMoney(product.price, currency)}</p>
          </div>
        </div>
      </Link>

      {/* Add to Cart Button */}
      <div className="p-4 pt-0">
        <Button
          size="sm"
          className="w-full"
          onClick={handleAddToCart}
        >
          <ShoppingCart className="size-4 mr-2" />
          Add to Cart
        </Button>
      </div>
    </Card>
  );
}
