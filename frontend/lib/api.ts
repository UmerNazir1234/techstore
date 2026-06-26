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

export const frontendProductsAPI = {
  async getAll(filters?: {
    category?: string;
    search?: string;
    sort?: string;
    page?: number;
    limit?: number;
  }) {
    try {
      const params = new URLSearchParams();
      if (filters?.category) params.append('category', filters.category);
      if (filters?.search) params.append('search', filters.search);
      if (filters?.sort) params.append('sort', filters.sort);
      if (filters?.page) params.append('page', filters.page.toString());
      if (filters?.limit) params.append('limit', filters.limit.toString());

      const url = `${API_BASE_URL}/products${params.toString() ? '?' + params.toString() : ''}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch products');
      const data = await res.json();
      return data.products || [];
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  },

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
};

export interface ShopSettings {
  shopName: string;
  email: string;
  phone: string;
  address: string;
  taxRate: number;
  currency: string;
  serviceCharges: number;
  serviceChargesLabel: string;
}

export const settingsAPI = {
  async get(): Promise<ShopSettings | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/settings`);
      if (!res.ok) throw new Error('Failed to fetch settings');
      return await res.json();
    } catch (error) {
      console.error('Error fetching settings:', error);
      return null;
    }
  },
};
