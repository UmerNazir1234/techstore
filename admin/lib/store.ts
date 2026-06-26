'use client'

import { create } from 'zustand'
import { productsAPI, ordersAPI, settingsAPI } from './api'

// Product Store
export interface Product {
  id?: string
  _id?: string
  name: string
  sku: string
  price: number
  quantity: number
  category: string
  image?: string
  images?: string[]
  colors?: string[]
  sizes?: string[]
  description?: string
  isActive?: boolean
  createdAt?: Date | string
}

export interface ProductStore {
  products: Product[]
  loading: boolean
  error: string | null
  fetchProducts: () => Promise<void>
  addProduct: (product: Omit<Product, 'id' | '_id' | 'createdAt'>, files?: File[]) => Promise<void>
  updateProduct: (id: string, product: Partial<Product>, files?: File[]) => Promise<void>
  deleteProduct: (id: string) => Promise<void>
  getProductById: (id: string) => Product | undefined
}

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],
  loading: false,
  error: null,

  fetchProducts: async () => {
    set({ loading: true, error: null })
    try {
      const products = await productsAPI.getAll()
      set({ products: products || [], loading: false })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch products'
      set({ error: message, loading: false })
    }
  },

  addProduct: async (product, files) => {
    set({ loading: true, error: null })
    try {
      const newProduct = await productsAPI.create(product as any, files)
      set((state) => ({
        products: [...state.products, newProduct],
        loading: false,
      }))
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to add product'
      set({ error: message, loading: false })
      throw error
    }
  },

  updateProduct: async (id, updates, files) => {
    set({ loading: true, error: null })
    try {
      const updated = await productsAPI.update(id, updates as any, files)
      set((state) => ({
        products: state.products.map((p) => (p.id === id || p._id === id ? updated : p)),
        loading: false,
      }))
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update product'
      set({ error: message, loading: false })
      throw error
    }
  },

  deleteProduct: async (id) => {
    set({ loading: true, error: null })
    try {
      await productsAPI.delete(id)
      set((state) => ({
        products: state.products.filter((p) => p.id !== id && p._id !== id),
        loading: false,
      }))
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete product'
      set({ error: message, loading: false })
      throw error
    }
  },

  getProductById: (id) => {
    const state = get()
    return state.products.find((p) => p.id === id || p._id === id)
  },
}))

// Order Store
export interface OrderItem {
  productId: string
  productName: string
  quantity: number
  price: number
  total: number
}

export interface Order {
  id: string
  orderNumber: string
  items: OrderItem[]
  customerName: string
  customerEmail?: string
  customerPhone?: string
  subtotal: number
  discount: number
  tax: number
  serviceCharges: number
  total: number
  status: 'pending' | 'processing' | 'completed' | 'shipped' | 'delivered' | 'cancelled'
  paymentMethod: 'cash' | 'card' | 'transfer'
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export interface OrderStore {
  orders: Order[]
  loading: boolean
  error: string | null
  fetchOrders: () => Promise<void>
  addOrder: (order: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt'>) => Promise<Order>
  updateOrder: (id: string, order: Partial<Order>) => void
  deleteOrder: (id: string) => void
  getOrderById: (id: string) => Order | undefined
  getOrdersByStatus: (status: Order['status']) => Order[]
}

function mapOrderFromApi(order: Record<string, unknown>): Order {
  const id = (order._id || order.id) as string
  return {
    id,
    orderNumber: order.orderNumber as string,
    items: (order.items as OrderItem[]) || [],
    customerName: order.customerName as string,
    customerEmail: order.customerEmail as string | undefined,
    customerPhone: order.customerPhone as string | undefined,
    subtotal: order.subtotal as number,
    discount: (order.discount as number) || 0,
    tax: order.tax as number,
    serviceCharges: (order.serviceCharges as number) || 0,
    total: order.total as number,
    status: order.status as Order['status'],
    paymentMethod: order.paymentMethod as Order['paymentMethod'],
    notes: order.notes as string | undefined,
    createdAt: new Date(order.createdAt as string),
    updatedAt: new Date((order.updatedAt as string) || (order.createdAt as string)),
  }
}

export const useOrderStore = create<OrderStore>((set, get) => ({
  orders: [],
  loading: false,
  error: null,

  fetchOrders: async () => {
    set({ loading: true, error: null })
    try {
      const orders = await ordersAPI.getAll(500)
      set({
        orders: orders.map((o: Record<string, unknown>) => mapOrderFromApi(o)),
        loading: false,
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch orders'
      set({ error: message, loading: false })
    }
  },

  addOrder: async (order) => {
    set({ loading: true, error: null })
    try {
      const orderNumber = `ORD-${Date.now()}`
      const saved = await ordersAPI.create({
        ...order,
        orderNumber,
      } as Parameters<typeof ordersAPI.create>[0])
      const newOrder = mapOrderFromApi(saved)
      set((state) => ({
        orders: [newOrder, ...state.orders],
        loading: false,
      }))
      return newOrder
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create order'
      set({ error: message, loading: false })
      throw error
    }
  },
  updateOrder: (id, updates) =>
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === id ? { ...o, ...updates, updatedAt: new Date() } : o,
      ),
    })),
  deleteOrder: (id) =>
    set((state) => ({
      orders: state.orders.filter((o) => o.id !== id),
    })),
  getOrderById: (id) => get().orders.find((o) => o.id === id),
  getOrdersByStatus: (status) => get().orders.filter((o) => o.status === status),
}))

// Customer Store
export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  address?: string
  city?: string
  country?: string
  totalOrders: number
  totalSpent: number
  createdAt: Date
}

export interface CustomerStore {
  customers: Customer[]
  addCustomer: (customer: Omit<Customer, 'id' | 'totalOrders' | 'totalSpent' | 'createdAt'>) => void
  updateCustomer: (id: string, customer: Partial<Customer>) => void
  deleteCustomer: (id: string) => void
  getCustomerById: (id: string) => Customer | undefined
}

export const useCustomerStore = create<CustomerStore>((set, get) => ({
  customers: [],
  addCustomer: (customer) =>
    set((state) => ({
      customers: [
        ...state.customers,
        {
          ...customer,
          id: Math.random().toString(36).substr(2, 9),
          totalOrders: 0,
          totalSpent: 0,
          createdAt: new Date(),
        },
      ],
    })),
  updateCustomer: (id, updates) =>
    set((state) => ({
      customers: state.customers.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    })),
  deleteCustomer: (id) =>
    set((state) => ({
      customers: state.customers.filter((c) => c.id !== id),
    })),
  getCustomerById: (id) => get().customers.find((c) => c.id === id),
}))

// Settings Store
export interface ShopSettings {
  shopName: string
  shopLogo?: string
  email: string
  phone: string
  address: string
  taxRate: number
  currency: string
  invoiceTemplate: 'simple' | 'detailed' | 'compact'
  serviceCharges: number
  serviceChargesLabel: string
}

export interface SettingsStore {
  settings: ShopSettings
  loading: boolean
  fetchSettings: () => Promise<void>
  updateSettings: (settings: Partial<ShopSettings>, file?: File) => Promise<void>
  getSettings: () => ShopSettings
}

export const useSettingsStore = create<SettingsStore>((set, get) => ({
  settings: {
    shopName: 'My Shop',
    email: 'info@myshop.com',
    phone: '+1 (555) 123-4567',
    address: '123 Business St, City',
    taxRate: 0,
    currency: 'USD',
    invoiceTemplate: 'detailed',
    serviceCharges: 0,
    serviceChargesLabel: 'Service Charges',
  },
  loading: false,

  fetchSettings: async () => {
    set({ loading: true })
    try {
      const data = await settingsAPI.get()
      if (data) {
        set({
          settings: {
            shopName: data.shopName,
            shopLogo: data.shopLogo,
            email: data.email,
            phone: data.phone,
            address: data.address,
            taxRate: data.taxRate ?? 0,
            currency: data.currency || 'USD',
            invoiceTemplate: data.invoiceTemplate || 'detailed',
            serviceCharges: data.serviceCharges ?? 0,
            serviceChargesLabel: data.serviceChargesLabel || 'Service Charges',
          },
          loading: false,
        })
      } else {
        set({ loading: false })
      }
    } catch {
      set({ loading: false })
    }
  },

  updateSettings: async (updates, file) => {
    const current = get().settings
    const merged = { ...current, ...updates }
    const saved = await settingsAPI.update(merged as Record<string, unknown>, file)
    set({
      settings: {
        shopName: saved.shopName,
        shopLogo: saved.shopLogo,
        email: saved.email,
        phone: saved.phone,
        address: saved.address,
        taxRate: saved.taxRate ?? 0,
        currency: saved.currency || 'USD',
        invoiceTemplate: saved.invoiceTemplate || 'detailed',
        serviceCharges: saved.serviceCharges ?? 0,
        serviceChargesLabel: saved.serviceChargesLabel || 'Service Charges',
      },
    })
  },
  getSettings: () => get().settings,
}))

// Auth Store
export interface AuthUser {
  username: string
  role: string
}

export interface AuthStore {
  user: AuthUser | null
  token: string | null
  isLoading: boolean
  error: string | null
  isAuthenticated: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => void
  hydrate: () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: null,
  isLoading: false,
  error: null,
  isAuthenticated: false,

  login: async (username, password) => {
    set({ isLoading: true, error: null })
    try {
      const response = await fetch('http://localhost:5000/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      localStorage.setItem('adminToken', data.token)
      localStorage.setItem('adminUser', JSON.stringify(data.user))

      set({
        user: data.user,
        token: data.token,
        isAuthenticated: true,
        isLoading: false,
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Login failed'
      set({ error: message, isLoading: false })
      throw error
    }
  },

  logout: () => {
    localStorage.removeItem('adminToken')
    localStorage.removeItem('adminUser')
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
    })
  },

  hydrate: () => {
    const token = localStorage.getItem('adminToken')
    const user = localStorage.getItem('adminUser')

    if (token && user) {
      try {
        set({
          token,
          user: JSON.parse(user),
          isAuthenticated: true,
        })
      } catch (error) {
        localStorage.removeItem('adminToken')
        localStorage.removeItem('adminUser')
      }
    }
  },
}))

// UI Store
export interface UIStore {
  activeTab: string
  sidebarOpen: boolean
  setActiveTab: (tab: string) => void
  toggleSidebar: () => void
}

export const useUIStore = create<UIStore>((set) => ({
  activeTab: 'dashboard',
  sidebarOpen: true,
  setActiveTab: (tab) => set({ activeTab: tab }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}))
