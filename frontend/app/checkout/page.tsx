'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart, useShopSettings } from '@/lib/store';
import { formatMoney } from '@/lib/currency';
import Image from 'next/image';
import Link from 'next/link';
import { Check, AlertCircle, MessageCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const checkoutSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zipCode: z.string().min(5, 'Zip code is required'),
  paymentMethod: z.enum(['card', 'easypaisa', 'jazzcash'], 'Payment method is required'),
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCVC: z.string().optional(),
}).refine(
  (data) => {
    if (data.paymentMethod === 'card') {
      return (
        data.cardNumber?.match(/^\d{16}$/) &&
        data.cardExpiry?.match(/^\d{2}\/\d{2}$/) &&
        data.cardCVC?.match(/^\d{3}$/)
      );
    }
    return true;
  },
  {
    message: 'Valid card details are required',
    path: ['cardNumber'],
  }
);

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'easypaisa' | 'jazzcash'>('card');
  const items = useCart((state) => state.items);
  const getTotalPrice = useCart((state) => state.getTotalPrice);
  const clearCart = useCart((state) => state.clearCart);
  const { settings } = useShopSettings();
  const currency = settings.currency;
  const totalPrice = getTotalPrice();
  const tax = settings.taxRate > 0 ? totalPrice * settings.taxRate : 0;
  const grandTotal = totalPrice + tax;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: 'card',
    },
  });

  const selectedPaymentMethod = watch('paymentMethod');

  const onSubmit = async (data: CheckoutFormData) => {
    try {
      // Generate order number
      const orderNumber = `ORD-${Date.now()}`

      // Map payment method to backend enum
      const paymentMethodMap = {
        'card': 'card',
        'easypaisa': 'transfer',
        'jazzcash': 'transfer',
      }

      // Prepare order data in the format backend expects
      const orderData = {
        orderNumber,
        customerName: `${data.firstName} ${data.lastName}`,
        customerEmail: data.email,
        customerPhone: data.phone,
        items: items.map(item => ({
          productId: item.id,
          productName: item.name,
          quantity: item.quantity,
          price: item.price,
          total: item.price * item.quantity,
        })),
        subtotal: totalPrice,
        tax,
        discount: 0,
        total: grandTotal,
        paymentMethod: paymentMethodMap[data.paymentMethod as keyof typeof paymentMethodMap] || 'cash',
        status: 'pending',
      }

      // Submit to backend API
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Failed to place order')
      }

      // Order created successfully - now send WhatsApp message
      const itemsList = items.map(item => `${item.name} (Qty: ${item.quantity})`).join(', ')
      const whatsappMessage = `🎉 Order Confirmed!\n\nOrder Number: ${orderNumber}\nCustomer: ${data.firstName} ${data.lastName}\nEmail: ${data.email}\nPhone: ${data.phone}\n\nItems: ${itemsList}\n\nTotal: ${formatMoney(grandTotal, currency)}\n\nPayment Method: ${data.paymentMethod}\nAddress: ${data.address}, ${data.city}, ${data.state} ${data.zipCode}\n\nThank you for your order! Our team will contact you soon.`
      
      // Clean phone number for WhatsApp: remove all non-digits
      let whatsappPhone = settings.phone.replace(/\D/g, '')
      // If it starts with 0 and has 11 digits (Pakistani format e.g. 03156849556), convert to country code format (923156849556)
      if (whatsappPhone.startsWith('0') && whatsappPhone.length === 11) {
        whatsappPhone = '92' + whatsappPhone.slice(1)
      }
      // Fallback if settings phone is empty, invalid, or is the default dummy number (+1 555...)
      if (!whatsappPhone || whatsappPhone.length < 10 || whatsappPhone.startsWith('1555')) {
        whatsappPhone = '923156849556'
      }

      const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(whatsappMessage)}`
      window.open(whatsappUrl, '_blank')

      // Show success page and clear cart
      setOrderPlaced(true)
      clearCart()
    } catch (error) {
      console.error('Error placing order:', error)
      alert(error instanceof Error ? error.message : 'Failed to place order')
    }
  };

  if (!items.length && !orderPlaced) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <div className="flex-1 container mx-auto px-4 py-12 text-center">
          <p className="text-muted-foreground mb-4">Your cart is empty</p>
          <Link href="/">
            <Button>Return to Shopping</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <div className="flex-1 container mx-auto px-4 py-12">
          <div className="max-w-md mx-auto text-center">
            <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
              <Check className="size-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Order Placed!</h1>
            <p className="text-muted-foreground mb-6">
              Thank you for your purchase. Your order has been confirmed and will be shipped soon.
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              A confirmation email has been sent to your registered email address.
            </p>
            <Link href="/">
              <Button className="w-full">Continue Shopping</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <div className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-2 space-y-8">
              {/* Shipping Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Shipping Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium block mb-2">First Name</label>
                      <Input
                        {...register('firstName')}
                        placeholder="John"
                        className={errors.firstName ? 'border-red-500' : ''}
                      />
                      {errors.firstName && (
                        <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-2">Last Name</label>
                      <Input
                        {...register('lastName')}
                        placeholder="Doe"
                        className={errors.lastName ? 'border-red-500' : ''}
                      />
                      {errors.lastName && (
                        <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium block mb-2">Email</label>
                    <Input
                      {...register('email')}
                      type="email"
                      placeholder="john@example.com"
                      className={errors.email ? 'border-red-500' : ''}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium block mb-2">Phone</label>
                    <Input
                      {...register('phone')}
                      placeholder="+1 (555) 000-0000"
                      className={errors.phone ? 'border-red-500' : ''}
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium block mb-2">Address</label>
                    <Input
                      {...register('address')}
                      placeholder="123 Main St"
                      className={errors.address ? 'border-red-500' : ''}
                    />
                    {errors.address && (
                      <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium block mb-2">City</label>
                      <Input
                        {...register('city')}
                        placeholder="New York"
                        className={errors.city ? 'border-red-500' : ''}
                      />
                      {errors.city && (
                        <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-2">State</label>
                      <Input
                        {...register('state')}
                        placeholder="NY"
                        className={errors.state ? 'border-red-500' : ''}
                      />
                      {errors.state && (
                        <p className="text-red-500 text-xs mt-1">{errors.state.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-2">Zip Code</label>
                      <Input
                        {...register('zipCode')}
                        placeholder="10001"
                        className={errors.zipCode ? 'border-red-500' : ''}
                      />
                      {errors.zipCode && (
                        <p className="text-red-500 text-xs mt-1">{errors.zipCode.message}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method Selection */}
              <Card>
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {/* Credit Card Option */}
                    <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedPaymentMethod === 'card'
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-border bg-white'
                    }`}>
                      <input
                        type="radio"
                        {...register('paymentMethod')}
                        value="card"
                        className="mr-3"
                      />
                      <div>
                        <p className="font-semibold text-sm">Credit/Debit Card</p>
                        <p className="text-xs text-muted-foreground">Visa, Mastercard</p>
                      </div>
                    </label>

                    {/* Easypaisa Option */}
                    <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedPaymentMethod === 'easypaisa'
                        ? 'border-green-600 bg-green-50'
                        : 'border-border bg-white'
                    }`}>
                      <input
                        type="radio"
                        {...register('paymentMethod')}
                        value="easypaisa"
                        className="mr-3"
                      />
                      <div>
                        <p className="font-semibold text-sm">Easypaisa</p>
                        <p className="text-xs text-muted-foreground">Mobile Wallet</p>
                      </div>
                    </label>

                    {/* JazzCash Option */}
                    <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedPaymentMethod === 'jazzcash'
                        ? 'border-red-600 bg-red-50'
                        : 'border-border bg-white'
                    }`}>
                      <input
                        type="radio"
                        {...register('paymentMethod')}
                        value="jazzcash"
                        className="mr-3"
                      />
                      <div>
                        <p className="font-semibold text-sm">JazzCash</p>
                        <p className="text-xs text-muted-foreground">Mobile Wallet</p>
                      </div>
                    </label>
                  </div>
                </CardContent>
              </Card>

              {/* Card Payment Details */}
              {selectedPaymentMethod === 'card' && (
                <Card>
                  <CardHeader>
                    <CardTitle>Card Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium block mb-2">Card Number</label>
                      <Input
                        {...register('cardNumber')}
                        placeholder="1234 5678 9012 3456"
                        className={errors.cardNumber ? 'border-red-500' : ''}
                      />
                      {errors.cardNumber && (
                        <p className="text-red-500 text-xs mt-1">{errors.cardNumber.message}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium block mb-2">Expiry Date</label>
                        <Input
                          {...register('cardExpiry')}
                          placeholder="MM/YY"
                          className={errors.cardExpiry ? 'border-red-500' : ''}
                        />
                        {errors.cardExpiry && (
                          <p className="text-red-500 text-xs mt-1">{errors.cardExpiry.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="text-sm font-medium block mb-2">CVC</label>
                        <Input
                          {...register('cardCVC')}
                          placeholder="123"
                          className={errors.cardCVC ? 'border-red-500' : ''}
                        />
                        {errors.cardCVC && (
                          <p className="text-red-500 text-xs mt-1">{errors.cardCVC.message}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Easypaisa Instructions */}
              {selectedPaymentMethod === 'easypaisa' && (
                <Card className="border-green-200 bg-green-50">
                  <CardHeader>
                    <CardTitle className="text-green-900">Easypaisa Payment</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-green-900">
                    <p>Click the WhatsApp button below to confirm your order payment details.</p>
                    <div className="bg-white p-3 rounded border border-green-200">
                      <p className="font-semibold mb-2">Payment Amount: {formatMoney(grandTotal, currency)}</p>
                      <p>Our team will send you payment instructions via WhatsApp.</p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* JazzCash Instructions */}
              {selectedPaymentMethod === 'jazzcash' && (
                <Card className="border-red-200 bg-red-50">
                  <CardHeader>
                    <CardTitle className="text-red-900">JazzCash Payment</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-red-900">
                    <p>Click the WhatsApp button below to confirm your order payment details.</p>
                    <div className="bg-white p-3 rounded border border-red-200">
                      <p className="font-semibold mb-2">Payment Amount: {formatMoney(grandTotal, currency)}</p>
                      <p>Our team will send you payment instructions via WhatsApp.</p>
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="flex gap-3">
                <Button type="submit" size="lg" className="flex-1" disabled={isSubmitting}>
                  {isSubmitting ? 'Processing...' : 'Place Order'}
                </Button>
              </div>
            </form>

            {/* Order Summary */}
            <div>
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-2 pb-3 border-b">
                        <div className="relative w-16 h-16 bg-muted rounded flex-shrink-0">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover rounded"
                          />
                        </div>
                        <div className="flex-1 text-sm">
                          <p className="font-semibold line-clamp-1">{item.name}</p>
                          <p className="text-muted-foreground">Qty: {item.quantity}</p>
                          <p className="font-semibold mt-1">{formatMoney(item.price * item.quantity, currency)}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span>{formatMoney(totalPrice, currency)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Shipping</span>
                      <span className="text-green-600">Free</span>
                    </div>
                    {settings.taxRate > 0 && (
                      <div className="flex justify-between text-sm">
                        <span>Tax ({(settings.taxRate * 100).toFixed(0)}%)</span>
                        <span>{formatMoney(tax, currency)}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
                      <span>Total</span>
                      <span>{formatMoney(grandTotal, currency)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
