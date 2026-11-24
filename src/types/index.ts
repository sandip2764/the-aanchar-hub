export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  weight: string;
  price: number;
  image: string;
  badge?: 'Bestseller' | 'New' | 'Popular' | 'Limited';
  category: string;
  inStock: boolean;
  maxQuantity: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  address: string;
  state: string;
  city: string;
  pincode: string;
}

export interface OrderSummary {
  customer: CustomerDetails;
  items: CartItem[];
  subtotal: number;
  deliveryCharge: number;
  total: number;
  policyAccepted: boolean;
}

export interface Review {
  id: string;
  name?: string;
  customerName?: string;
  rating: number;
  comment?: string;
  review?: string;
  date?: string;
  productId?: string;
  isSample: boolean;
}

export interface DeliveryConfig {
  stateCharges: Record<string, number>;
  freeDeliveryThreshold: number | null;
  serviceableStates: string[];
  defaultCharge: number | null;
  isDeliveryAvailable: boolean;
}
