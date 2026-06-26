const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export interface Product {
  _id?: string;
  id?: string;
  name: string;
  sku: string;
  price: number;
  quantity: number;
  category: string;
  description?: string;
  image?: string;
  images?: string[];
  colors?: string[];
  sizes?: string[];
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// Products API
export const productsAPI = {
  // Get all products
  async getAll() {
    try {
      const res = await fetch(`${API_BASE_URL}/products`);
      if (!res.ok) throw new Error('Failed to fetch products');
      const data = await res.json();
      return data.products || [];
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  },

  // Get single product
  async getById(id: string) {
    try {
      const res = await fetch(`${API_BASE_URL}/products/${id}`);
      if (!res.ok) throw new Error('Product not found');
      const data = await res.json();
      return data.product;
    } catch (error) {
      console.error('Error fetching product:', error);
      return null;
    }
  },

  // Create product with FormData support for files
  async create(product: Product, files?: File[]) {
    try {
      if (files && files.length > 0) {
        // Use FormData for file upload
        const formData = new FormData();
        
        // Add form fields
        formData.append('name', product.name);
        formData.append('sku', product.sku);
        formData.append('price', product.price.toString());
        formData.append('quantity', product.quantity.toString());
        formData.append('category', product.category);
        if (product.description) formData.append('description', product.description);
        formData.append('isActive', 'true');
        
        // Add file images
        files.forEach((file) => {
          formData.append('images', file);
        });

        const res = await fetch(`${API_BASE_URL}/products`, {
          method: 'POST',
          body: formData,
        });
        
        const data = await res.json();
        
        if (!res.ok) {
          console.error('Backend error response:', data);
          throw new Error(data.message || `Failed to create product: ${res.status}`);
        }
        
        return data.product;
      } else {
        // Fallback to JSON if no files
        const res = await fetch(`${API_BASE_URL}/products`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...product,
            isActive: true,
          }),
        });
        
        const data = await res.json();
        
        if (!res.ok) {
          console.error('Backend error response:', data);
          throw new Error(data.message || `Failed to create product: ${res.status}`);
        }
        
        return data.product;
      }
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  },

  // Update product with FormData support for files
  async update(id: string, product: Partial<Product>, files?: File[], replaceImages?: boolean) {
    try {
      if (files && files.length > 0) {
        // Use FormData for file upload
        const formData = new FormData();
        
        // Add form fields
        if (product.name) formData.append('name', product.name);
        if (product.sku) formData.append('sku', product.sku);
        if (product.price !== undefined) formData.append('price', product.price.toString());
        if (product.quantity !== undefined) formData.append('quantity', product.quantity.toString());
        if (product.category) formData.append('category', product.category);
        if (product.description) formData.append('description', product.description);
        if (replaceImages) formData.append('replaceImages', 'true');
        
        // Add file images
        files.forEach((file) => {
          formData.append('images', file);
        });

        const res = await fetch(`${API_BASE_URL}/products/${id}`, {
          method: 'PUT',
          body: formData,
        });
        
        const data = await res.json();
        
        if (!res.ok) {
          console.error('Backend error response:', data);
          throw new Error(data.message || `Failed to update product: ${res.status}`);
        }
        
        return data.product;
      } else {
        // Fallback to JSON if no files
        const res = await fetch(`${API_BASE_URL}/products/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(product),
        });
        
        const data = await res.json();
        
        if (!res.ok) {
          console.error('Backend error response:', data);
          throw new Error(data.message || `Failed to update product: ${res.status}`);
        }
        
        return data.product;
      }
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  },

  // Delete product
  async delete(id: string) {
    try {
      const res = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete product');
      return true;
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  },
};

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  totalStock: number;
  lowStockCount: number;
  totalCustomers: number;
  revenueChange: number;
  ordersChange: number;
  pendingOrders: number;
}

export interface SalesTrendPoint {
  date: string;
  sales: number;
  orders: number;
}

export interface TopProduct {
  name: string;
  sales: number;
  revenue: number;
}

export interface DashboardData {
  stats: DashboardStats;
  salesTrend: SalesTrendPoint[];
  topProducts: TopProduct[];
  recentOrders: Record<string, unknown>[];
  pendingOrdersList: Record<string, unknown>[];
  currency?: string;
}

export interface Order {
  _id?: string;
  id?: string;
  orderNumber: string;
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  items: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    total: number;
  }[];
  subtotal: number;
  tax: number;
  serviceCharges?: number;
  total: number;
  status: string;
  paymentMethod: string;
  createdAt?: string;
  updatedAt?: string;
}

// Settings API
export const settingsAPI = {
  async get() {
    try {
      const res = await fetch(`${API_BASE_URL}/settings`);
      if (!res.ok) throw new Error('Failed to fetch settings');
      return await res.json();
    } catch (error) {
      console.error('Error fetching settings:', error);
      return null;
    }
  },

  async update(settings: Record<string, unknown>, file?: File) {
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
      const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};

      if (file) {
        // Send as FormData for file upload support
        const formData = new FormData();
        Object.keys(settings).forEach((key) => {
          if (settings[key] !== undefined && settings[key] !== null) {
            formData.append(key, settings[key]!.toString());
          }
        });
        formData.append('logo', file);

        const res = await fetch(`${API_BASE_URL}/settings`, {
          method: 'PUT',
          headers,
          body: formData,
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to save settings');
        return data;
      } else {
        // Fallback to JSON
        const res = await fetch(`${API_BASE_URL}/settings`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...headers,
          },
          body: JSON.stringify(settings),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to save settings');
        return data;
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      throw error;
    }
  },
};

// Dashboard API
export const dashboardAPI = {
  async getStats(): Promise<DashboardData | null> {
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
      const res = await fetch(`${API_BASE_URL}/admin/dashboard`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error('Failed to fetch dashboard data');
      const data = await res.json();
      return data;
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      return null;
    }
  },
};

// Orders API
export const ordersAPI = {
  async getAll(limit = 100) {
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
      const res = await fetch(`${API_BASE_URL}/orders?limit=${limit}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error('Failed to fetch orders');
      const data = await res.json();
      return data.orders || [];
    } catch (error) {
      console.error('Error fetching orders:', error);
      return [];
    }
  },

  async create(order: Omit<Order, '_id' | 'id'>) {
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
      const res = await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(order),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to create order');
      }
      return data.order;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  },

  async approve(id: string) {
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
      const res = await fetch(`${API_BASE_URL}/orders/${id}/approve`, {
        method: 'PATCH',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to approve order');
      }
      return data.order;
    } catch (error) {
      console.error('Error approving order:', error);
      throw error;
    }
  },

  async reject(id: string) {
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
      const res = await fetch(`${API_BASE_URL}/orders/${id}/reject`, {
        method: 'PATCH',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to reject order');
      }
      return data.order;
    } catch (error) {
      console.error('Error rejecting order:', error);
      throw error;
    }
  },
};

// Upload to Cloudinary
export const uploadToCloudinary = async (file: File): Promise<string> => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'unsigned_upload'); // Create this in Cloudinary dashboard

    const res = await fetch(
      'https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/image/upload',
      {
        method: 'POST',
        body: formData,
      }
    );

    if (!res.ok) throw new Error('Upload failed');
    const data = await res.json();
    return data.secure_url;
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw error;
  }
};
