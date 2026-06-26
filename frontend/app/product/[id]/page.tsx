'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { frontendProductsAPI } from '@/lib/api'
import { useCart, useShopSettings } from '@/lib/store'
import { formatMoney } from '@/lib/currency'
import Link from 'next/link'

interface Product {
  _id: string
  name: string
  sku: string
  price: number
  quantity: number
  category: string
  description?: string
  image?: string
  images?: string[]
  rating?: number
  reviews?: number
}

export default function ProductPage() {
  const params = useParams()
  const router = useRouter()
  const productId = params.id as string
  const addToCart = useCart((state) => state.addToCart)
  const currency = useShopSettings((state) => state.settings.currency)
  
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await frontendProductsAPI.getById(productId)
        setProduct(data)
      } catch (error) {
        console.error('Error loading product:', error)
      } finally {
        setLoading(false)
      }
    }

    if (productId) {
      loadProduct()
    }
  }, [productId])

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Loading product...</p>
        </div>
        <Footer />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <div className="flex-1 flex flex-col items-center justify-center">
          <p className="text-muted-foreground mb-4">Product not found</p>
          <Link href="/">
            <Button>Back to Products</Button>
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  const images = product.images && product.images.length > 0 ? product.images : (product.image ? [product.image] : [])
  const currentImage = images[selectedImageIndex]

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <div className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-8 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <span>/</span>
            <span>{product.name}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Images Section */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="aspect-square rounded-lg overflow-hidden bg-muted border border-border">
                {currentImage ? (
                  <img
                    src={currentImage}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    No image available
                  </div>
                )}
              </div>

              {/* Thumbnail Images */}
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImageIndex === index
                          ? 'border-primary'
                          : 'border-border hover:border-muted-foreground'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details Section */}
            <div className="space-y-6">
              {/* Header */}
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">{product.name}</h1>
              </div>

              {/* Rating and Reviews */}
              <div className="flex items-center gap-4">
                <div className="flex items-center">
                  <span className="text-lg font-semibold text-foreground">{product.rating || 4.5}</span>
                  <span className="ml-2 text-muted-foreground">({product.reviews || 0} reviews)</span>
                </div>
              </div>

              {/* Category Badge */}
              <Badge className="w-fit">{product.category}</Badge>

              {/* Price */}
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Price</p>
                <p className="text-4xl font-bold text-primary">{formatMoney(product.price, currency)}</p>
              </div>

              {/* Stock Status */}
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Stock Status</p>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      product.quantity > 0 ? 'bg-green-500' : 'bg-red-500'
                    }`}
                  />
                  <p className={product.quantity > 0 ? 'text-green-600' : 'text-red-600'}>
                    {product.quantity > 0
                      ? 'In Stock'
                      : 'Out of stock'}
                  </p>
                </div>
              </div>

              {/* Description */}
              {product.description && (
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Description</p>
                  <p className="text-foreground leading-relaxed">{product.description}</p>
                </div>
              )}

              {/* Add to Cart Section */}
              <div className="space-y-3 pt-4 border-t border-border">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Quantity</p>
                    <div className="flex items-center border border-border rounded-lg">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-4 py-2 text-foreground hover:bg-muted transition-colors"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-16 text-center bg-transparent border-0 text-foreground focus:outline-none"
                        min="1"
                        max={product.quantity}
                      />
                      <button
                        onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
                        className="px-4 py-2 text-foreground hover:bg-muted transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => {
                    if (product && quantity > 0) {
                      addToCart({
                        id: product._id,
                        name: product.name,
                        price: product.price,
                        quantity: quantity,
                        image: currentImage || product.image || '/placeholder.png',
                      })
                      router.push('/cart')
                    }
                  }}
                  className="w-full py-3 text-lg"
                  disabled={product.quantity === 0}
                >
                  {product.quantity > 0 ? 'Add to Cart' : 'Out of Stock'}
                </Button>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Category</p>
                  <p className="text-foreground font-medium">{product.category}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">SKU</p>
                  <p className="text-foreground font-medium">{product.sku}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
