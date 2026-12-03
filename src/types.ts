export type Language = 'th' | 'en' | 'mm';

export type CategoryKey = 'whole-breast' | 'wings-legs' | 'feet-offal' | 'khaosuangwang';

export type FilterCategory = 'all' | 'featured' | CategoryKey;

export type CallbackSlot = 'immediate' | 'morning' | 'afternoon';

export type QuoteStatus = 'pending' | 'contacted' | 'closed';

export type AppScreen = 'catalog' | 'checkout' | 'confirmation' | 'dashboard';

export interface Product {
  id: string;
  sku: string;
  name: Record<Language, string>;
  img: string;
  packagingLabel: Record<Language, string>;
  unitLabel: Record<Language, string>;
  sizeLabel: string;
  packKg: number;
  isEstimatedWeight?: boolean;
  pricePerKg: number;
  category: CategoryKey;
  featured: boolean;
  priceHighlight?: 'green' | 'red';
  defaultQty: number;
}

export interface QuoteItem {
  productId?: string;
  name: string;
  packaging: string;
  size: string;
  bags: number;
  unitLabel: string;
  kg: number;
  price: number;
  proposedPrice?: number;
  subtotal: number;
}

export interface QuoteLead {
  id: string;
  customer: string;
  phone: string;
  lineId: string;
  lang: string;
  callbackTime: string;
  deliveryDate?: string;
  customerNote?: string;
  totalBags: number;
  totalKg: number;
  totalAmount: number;
  status: QuoteStatus;
  items: QuoteItem[];
}
