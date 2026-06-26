import { create } from 'zustand';
import { settingsAPI, type ShopSettings } from './api';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartStore {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCart = create<CartStore>((set, get) => ({
  items: [],
  addToCart: (item) => {
    set((state) => {
      const existingItem = state.items.find((i) => i.id === item.id);
      if (existingItem) {
        return {
          items: state.items.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
          ),
        };
      }
      return { items: [...state.items, item] };
    });
  },
  removeFromCart: (id) => {
    set((state) => ({
      items: state.items.filter((i) => i.id !== id),
    }));
  },
  updateQuantity: (id, quantity) => {
    set((state) => ({
      items: state.items.map((i) =>
        i.id === id ? { ...i, quantity } : i
      ),
    }));
  },
  clearCart: () => set({ items: [] }),
  getTotalPrice: () => {
    return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
  },
  getTotalItems: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  },
}));

const defaultSettings: ShopSettings = {
  shopName: 'My Shop',
  email: 'info@myshop.com',
  phone: '+1 (555) 123-4567',
  address: '123 Business St, City',
  taxRate: 0,
  currency: 'USD',
  serviceCharges: 0,
  serviceChargesLabel: 'Service Charges',
};

interface SettingsStore {
  settings: ShopSettings;
  loaded: boolean;
  fetchSettings: () => Promise<void>;
}

export const useShopSettings = create<SettingsStore>((set) => ({
  settings: defaultSettings,
  loaded: false,
  fetchSettings: async () => {
    const data = await settingsAPI.get();
    if (data) {
      set({
        settings: {
          shopName: data.shopName || defaultSettings.shopName,
          email: data.email || defaultSettings.email,
          phone: data.phone || defaultSettings.phone,
          address: data.address || defaultSettings.address,
          taxRate: data.taxRate ?? 0,
          currency: data.currency || defaultSettings.currency,
          serviceCharges: data.serviceCharges ?? 0,
          serviceChargesLabel: data.serviceChargesLabel || defaultSettings.serviceChargesLabel,
        },
        loaded: true,
      });
    } else {
      set({ loaded: true });
    }
  },
}));
