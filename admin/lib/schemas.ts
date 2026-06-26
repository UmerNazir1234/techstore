import { z } from 'zod'

// Product Schemas
export const productSchema = z.object({
  name: z.string().min(2, 'Product name must be at least 2 characters'),
  sku: z.string().optional().or(z.literal('')),
  price: z.coerce.number().min(0, 'Price must be positive'),
  quantity: z.coerce.number().min(0, 'Quantity must be non-negative'),
  category: z.string().min(1, 'Category is required'),
  description: z.string().optional(),
  image: z.string().optional(),
  images: z.array(z.string()).optional(),
  colors: z.array(z.string()).optional(),
  sizes: z.array(z.string()).optional(),
})

export type ProductFormData = z.infer<typeof productSchema>

// Order Schemas
export const orderItemSchema = z.object({
  productId: z.string(),
  productName: z.string(),
  quantity: z.coerce.number().min(1, 'Quantity must be at least 1'),
  price: z.coerce.number().min(0, 'Price must be positive'),
  total: z.coerce.number().min(0),
})

export const orderSchema = z.object({
  customerName: z.string().min(2, 'Customer name is required'),
  customerEmail: z.string().email().optional().or(z.literal('')),
  customerPhone: z.string().optional(),
  items: z.array(orderItemSchema).min(1, 'Order must have at least one item'),
  paymentMethod: z.enum(['cash', 'card', 'transfer']),
  notes: z.string().optional(),
})

export type OrderFormData = z.infer<typeof orderSchema>

// Customer Schemas
export const customerSchema = z.object({
  name: z.string().min(2, 'Customer name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number is required'),
  address: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
})

export type CustomerFormData = z.infer<typeof customerSchema>

// Settings Schemas
export const settingsSchema = z.object({
  shopName: z.string().min(2, 'Shop name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number is required'),
  address: z.string().min(5, 'Address is required'),
  taxRate: z.coerce.number().min(0).max(100),
  currency: z.string().min(1, 'Currency is required'),
  invoiceTemplate: z.enum(['simple', 'detailed', 'compact']),
  serviceCharges: z.coerce.number().min(0).max(100),
  serviceChargesLabel: z.string().min(1, 'Service charges label is required'),
})

export type SettingsFormData = z.infer<typeof settingsSchema>
