'use client'

import React, { useState, useRef, useMemo, useEffect } from 'react'
import { Plus, Trash2, X, ShoppingCart, Search } from 'lucide-react'
import { useProductStore, useOrderStore, useSettingsStore } from '@/lib/store'
import ProtectedLayout from '@/components/protected-layout'
import { Button } from '@/components/ui/button'
import BillViewer from '@/components/bill-viewer'
import { formatMoney, normalizeRate } from '@/lib/currency'

interface CartItem {
  productId: string
  productName: string
  quantity: number
  price: number
  total: number
}

export default function POSPage() {
  const { products, fetchProducts } = useProductStore()
  const { addOrder } = useOrderStore()
  const { settings, fetchSettings } = useSettingsStore()
  const [cart, setCart] = useState<CartItem[]>([])
  const [customerName, setCustomerName] = useState('')
  const [discount, setDiscount] = useState(0)
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>('percentage')
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'transfer'>('cash')
  const [showCheckout, setShowCheckout] = useState(false)
  const [currentOrder, setCurrentOrder] = useState<any>(null)
  const [showBillViewer, setShowBillViewer] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const printRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetchProducts()
    fetchSettings()
  }, [fetchProducts, fetchSettings])

  const currency = settings.currency
  const taxRate = normalizeRate(settings.taxRate)
  const serviceChargesRate = normalizeRate(settings.serviceCharges)
  const showTax = taxRate > 0
  const showServiceCharges = serviceChargesRate > 0

  const getProductId = (product: { id?: string; _id?: string }) => product._id || product.id || ''

  // Filter products based on search
  const filteredProducts = useMemo(() => {
    if (!searchTerm) return products
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchTerm.toLowerCase()),
    )
  }, [products, searchTerm])

  const addToCart = (product: any) => {
    const productId = getProductId(product)
    const existingItem = cart.find((item) => item.productId === productId)
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.productId === productId
            ? {
              ...item,
              quantity: item.quantity + 1,
              total: (item.quantity + 1) * item.price,
            }
            : item,
        ),
      )
    } else {
      setCart([
        ...cart,
        {
          productId,
          productName: product.name,
          quantity: 1,
          price: product.price,
          total: product.price,
        },
      ])
    }
  }

  const removeFromCart = (productId: string) => {
    setCart(cart.filter((item) => item.productId !== productId))
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCart(
      cart.map((item) =>
        item.productId === productId
          ? { ...item, quantity, total: quantity * item.price }
          : item,
      ),
    )
  }

  const subtotal = cart.reduce((sum, item) => sum + item.total, 0)
  const discountAmount = discountType === 'percentage' ? (subtotal * discount) / 100 : discount
  const discountedSubtotal = subtotal - discountAmount
  const tax = showTax ? discountedSubtotal * taxRate : 0
  const serviceChargesAmount = showServiceCharges
    ? (discountedSubtotal + tax) * serviceChargesRate
    : 0
  const total = discountedSubtotal + tax + serviceChargesAmount

  const handleCheckout = async () => {
    if (cart.length === 0 || !customerName.trim()) {
      alert('Please add items and enter customer name')
      return
    }

    const newOrder = {
      customerName,
      items: cart as any,
      subtotal,
      discount: discountAmount,
      tax,
      serviceCharges: serviceChargesAmount,
      total,
      status: 'completed' as const,
      paymentMethod,
    }

    try {
      const createdOrder = await addOrder(newOrder)
      // Refetch products to update stock counts in UI instantly
      fetchProducts()

      setCurrentOrder(createdOrder)
      setShowBillViewer(true)
      setCart([])
      setCustomerName('')
      setDiscount(0)
      setShowCheckout(false)
    } catch {
      alert('Failed to save order. Please try again.')
    }
  }

  const handlePrint = () => {
    if (printRef.current) {
      const printWindow = window.open('', '', 'height=600,width=800')
      if (printWindow) {
        printWindow.document.write(printRef.current.innerHTML)
        printWindow.document.close()
        printWindow.print()
      }
    }
  }

  return (
    <ProtectedLayout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
        {/* Products Section */}
        <div className="lg:col-span-2 space-y-4 overflow-y-auto">
          <div className="sticky top-0 bg-background py-2 space-y-3">
            <h2 className="text-2xl font-bold text-foreground">Available Products</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products by name or SKU..."
                className="w-full bg-input border border-border rounded-lg px-3 py-2 pl-10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map((product) => (
              <button
                key={getProductId(product)}
                onClick={() => addToCart(product)}
                disabled={product.quantity === 0}
                className="bg-card rounded-lg p-4 border border-border hover:border-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed text-left"
              >
                <p className="font-semibold text-foreground text-sm truncate">{product.name}</p>
                <p className="text-xs text-muted-foreground mb-2">{product.sku}</p>
                <div className="flex items-center justify-between">
                  <p className="font-bold text-primary">{formatMoney(product.price, currency)}</p>
                  <span
                    className={`text-xs px-2 py-1 rounded ${product.quantity > 0
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-red-500/20 text-red-400'
                      }`}
                  >
                    {product.quantity > 0 ? `${product.quantity}` : 'Out'}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Cart Section */}
        <div className="flex flex-col bg-card rounded-xl border border-border overflow-hidden">
          {/* Cart Header */}
          <div className="p-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingCart size={20} className="text-primary" />
              <h3 className="font-bold text-foreground">Cart ({cart.length})</h3>
            </div>
            {cart.length > 0 && (
              <button
                onClick={() => setCart([])}
                className="p-1 hover:bg-muted rounded text-muted-foreground hover:text-foreground"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cart.length === 0 ? (
              <p className="text-center text-muted-foreground text-sm py-8">Cart is empty</p>
            ) : (
              cart.map((item) => (
                <div key={item.productId} className="bg-muted/30 rounded-lg p-3">
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-medium text-foreground text-sm">{item.productName}</p>
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="p-1 hover:bg-destructive/20 rounded text-destructive"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="w-6 h-6 bg-primary/20 rounded text-primary text-xs font-bold hover:bg-primary/30"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.productId, parseInt(e.target.value))}
                      className="w-10 h-6 bg-input border border-border rounded text-center text-xs text-foreground"
                    />
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="w-6 h-6 bg-primary/20 rounded text-primary text-xs font-bold hover:bg-primary/30"
                    >
                      +
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      {formatMoney(item.price, currency)} × {item.quantity}
                    </span>
                    <span className="font-bold text-primary">{formatMoney(item.total, currency)}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Summary */}
          {cart.length > 0 && (
            <div className="p-4 border-t border-border space-y-3">
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Subtotal:</span>
                  <span>{formatMoney(subtotal, currency)}</span>
                </div>
                {showTax && (
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>Tax ({(taxRate * 100).toFixed(1)}%):</span>
                    <span>{formatMoney(tax, currency)}</span>
                  </div>
                )}
                {showServiceCharges && serviceChargesAmount > 0 && (
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>{settings.serviceChargesLabel} ({(serviceChargesRate * 100).toFixed(1)}%):</span>
                    <span>{formatMoney(serviceChargesAmount, currency)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between font-bold text-foreground border-t border-border pt-2">
                  <span>Total:</span>
                  <span className="text-lg text-primary">{formatMoney(total, currency)}</span>
                </div>
              </div>

              <Button
                onClick={() => setShowCheckout(true)}
                className="w-full gap-2"
              >
                <ShoppingCart size={16} />
                Checkout
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-xl border border-border p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-foreground mb-4">Complete Purchase</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Customer Name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-input border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter customer name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Payment Method
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value as any)}
                  className="w-full bg-input border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="cash">Cash</option>
                  <option value="card">Card</option>
                  <option value="transfer">Transfer</option>
                </select>
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-medium text-foreground">Discount</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={discount}
                    onChange={(e) => setDiscount(Math.max(0, parseFloat(e.target.value) || 0))}
                    min="0"
                    className="flex-1 bg-input border border-border rounded-lg px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder={discountType === 'percentage' ? 'Enter percentage' : 'Enter amount'}
                  />
                  <select
                    value={discountType}
                    onChange={(e) => setDiscountType(e.target.value as any)}
                    className="bg-input border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="percentage">%</option>
                    <option value="fixed">Fixed</option>
                  </select>
                </div>
              </div>

              <div className="bg-muted/30 rounded-lg p-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span>{formatMoney(subtotal, currency)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Discount:</span>
                    <span className="text-green-500">-{formatMoney(discountAmount, currency)}</span>
                  </div>
                )}
                {showTax && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Tax ({(taxRate * 100).toFixed(1)}%):</span>
                    <span>{formatMoney(tax, currency)}</span>
                  </div>
                )}
                {showServiceCharges && serviceChargesAmount > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{settings.serviceChargesLabel}:</span>
                    <span>{formatMoney(serviceChargesAmount, currency)}</span>
                  </div>
                )}
                <div className="border-t border-border pt-2 flex items-center justify-between font-bold">
                  <span>Total:</span>
                  <span className="text-primary text-lg">{formatMoney(total, currency)}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowCheckout(false)}
                  className="flex-1 px-4 py-2 border border-border rounded-lg text-foreground hover:bg-muted transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCheckout}
                  className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all"
                >
                  Complete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Receipt Reference */}
      <div className="hidden" ref={printRef}>
        <div style={{ padding: '20px', fontFamily: 'monospace', fontSize: '12px' }}>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <h2>RECEIPT</h2>
            <p>{new Date().toLocaleString()}</p>
          </div>
          <div>
            {cart.map((item) => (
              <div key={item.productId} style={{ marginBottom: '8px' }}>
                <div>{item.productName}</div>
                <div>
                  {item.quantity} × {formatMoney(item.price, currency)} = {formatMoney(item.total, currency)}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid #000', marginTop: '10px', paddingTop: '10px' }}>
            <div>TOTAL: {formatMoney(total, currency)}</div>
          </div>
        </div>
      </div>

      {/* Bill Viewer Modal */}
      {showBillViewer && currentOrder && (
        <BillViewer order={currentOrder} onClose={() => setShowBillViewer(false)} />
      )}
    </ProtectedLayout>
  )
}
