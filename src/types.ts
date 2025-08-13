export type ID = string;

export type Category = {
  id: ID;
  name: string;
  slug: string;
  parentId?: ID | null;
};

export type Product = {
  id: ID;
  title: string;
  description: string;
  price: number; // in minor units? We'll keep as number in major currency for simplicity
  currency: string; // e.g., "USD"
  images: string[];
  rating: number; // 0-5
  reviewsCount: number;
  categories: ID[];
  brand?: string;
  tags?: string[];
  stock: number;
  badge?: string; // e.g., "NEW", "-20%"
};

export type CartItem = { productId: ID; qty: number; };
export type Cart = { items: CartItem[] };

export type Credentials = { email: string; password: string };
export type User = { id: ID; name: string; email: string };

export type Address = {
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  region?: string;
  postalCode: string;
  country: string;
};

export type OrderItem = { productId: ID; title: string; price: number; qty: number };
export type Order = {
  id: ID;
  createdAt: string;
  items: OrderItem[];
  total: number;
  currency: string;
  status: 'created' | 'paid' | 'shipped' | 'delivered' | 'canceled';
  shippingAddress: Address;
};
