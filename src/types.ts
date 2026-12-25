export type Screen = 'onboarding' | 'home' | 'detail' | 'cart' | 'member' | 'admin';

export type MenuCategory = 'coffee' | 'pastry' | 'matcha' | 'non-coffee';

export type FulfillmentMode = 'pickup' | 'delivery' | 'table';

export type OrderStatus = 'Diproses' | 'Siap' | 'Selesai';

export interface MenuItem {
  id: string;
  name: string;
  shortName?: string;
  tagline: string;
  description: string;
  category: MenuCategory;
  price: number;
  image: string;
  fallbackVariant?: 'cold-brew' | 'citrus-espresso' | 'latte' | 'pastry' | 'matcha';
  origin?: string;
  roast?: string;
  featuredCoffee?: boolean;
  featuredFavorite?: boolean;
  available: boolean;
  isCustom?: boolean;
}

export interface CartCustomization {
  size: 'Regular (12 oz)' | 'Large';
  sizeExtra: number;
  temp: 'Dingin (Es)' | 'Hangat';
  sugar: 'Normal' | 'Less' | 'Tanpa Gula';
  serving?: 'Hangatkan' | 'Suhu Ruang';
  notes?: string;
}

export interface CartItem {
  cartId: string;
  menuId: string;
  name: string;
  price: number; // unit price including size extra
  basePrice: number;
  quantity: number;
  image: string;
  fallbackVariant?: MenuItem['fallbackVariant'];
  category: MenuCategory;
  customizationSummary: string;
  customization: CartCustomization;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  fulfillment: FulfillmentMode;
  fulfillmentLabel: string;
  fulfillmentSub: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
    customizationSummary: string;
  }>;
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  status: OrderStatus;
  earnedStamp: boolean;
}

export interface StoreSettings {
  isOpen: boolean;
  deliveryAddress: string;
  tableNumber: string;
  branchName: string;
  address: string;
  hours: string;
  whatsapp: string;
}
