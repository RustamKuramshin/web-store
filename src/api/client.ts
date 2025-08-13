import type { Cart, Category, Credentials, ID, Order, Product, User } from '../types';

const USE_MOCK = true;

export type ApiResult<T> = { data: T; error?: undefined } | { data?: undefined; error: string };

async function http<T>(input: RequestInfo, init?: RequestInit): Promise<ApiResult<T>> {
  try {
    const res = await fetch(input, { headers: { 'Content-Type': 'application/json' }, ...init });
    if (!res.ok) return { error: `${res.status} ${res.statusText}` } as any;
    const data = (await res.json()) as T;
    return { data };
  } catch (e: any) {
    return { error: e?.message ?? 'Network error' } as any;
  }
}

// Simple mock layer using public/mock/*.json and localStorage for cart/auth
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function mock<T>(path: string): Promise<ApiResult<T>> {
  await delay(200);
  return http<T>(path);
}

const CART_KEY = 'webstore:cart';
const USER_KEY = 'webstore:user';

function readCart(): Cart {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || '{"items":[]}'); } catch { return { items: [] }; }
}
function writeCart(cart: Cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
function readUser(): User | null {
  try { return JSON.parse(localStorage.getItem(USER_KEY) || 'null'); } catch { return null; }
}
function writeUser(user: User | null) {
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user)); else localStorage.removeItem(USER_KEY);
}

export const api = {
  // Catalog
  async listProducts(params?: { q?: string; categoryId?: ID; page?: number; pageSize?: number; }): Promise<ApiResult<{ items: Product[]; total: number }>> {
    if (USE_MOCK) {
      const { data, error } = await mock<Product[]>('/mock/products.json');
      if (error || !data) return { error: error || 'no data' } as any;
      let items = data;
      if (params?.q) items = items.filter(p => p.title.toLowerCase().includes(params.q!.toLowerCase()));
      if (params?.categoryId) items = items.filter(p => p.categories.includes(params.categoryId!));
      const page = params?.page ?? 1; const pageSize = params?.pageSize ?? 12;
      const start = (page - 1) * pageSize; const end = start + pageSize;
      return { data: { items: items.slice(start, end), total: items.length } };
    }
    return http('/api/products');
  },

  async getProduct(id: ID): Promise<ApiResult<Product>> {
    if (USE_MOCK) {
      const { data, error } = await mock<Product[]>('/mock/products.json');
      if (error || !data) return { error: error || 'no data' } as any;
      const found = data.find(p => p.id === id);
      return found ? { data: found } : { error: 'Not found' } as any;
    }
    return http(`/api/products/${id}`);
  },

  async listCategories(): Promise<ApiResult<Category[]>> {
    if (USE_MOCK) return mock('/mock/categories.json');
    return http('/api/categories');
  },

  // Cart
  async getCart(): Promise<ApiResult<Cart>> { return { data: readCart() }; },
  async addToCart(productId: ID, qty = 1): Promise<ApiResult<Cart>> {
    const cart = readCart();
    const existing = cart.items.find(i => i.productId === productId);
    if (existing) existing.qty += qty; else cart.items.push({ productId, qty });
    writeCart(cart);
    return { data: cart };
  },
  async updateCart(productId: ID, qty: number): Promise<ApiResult<Cart>> {
    const cart = readCart();
    cart.items = cart.items.filter(i => (i.productId !== productId) || qty > 0);
    const found = cart.items.find(i => i.productId === productId);
    if (found) found.qty = qty; else if (qty > 0) cart.items.push({ productId, qty });
    writeCart(cart);
    return { data: cart };
  },
  async clearCart(): Promise<ApiResult<Cart>> { const cart = { items: [] }; writeCart(cart); return { data: cart }; },

  // Auth (mock)
  async signIn(creds: Credentials): Promise<ApiResult<User>> {
    await delay(300);
    const user: User = { id: 'u_1', name: creds.email.split('@')[0], email: creds.email };
    writeUser(user);
    return { data: user };
  },
  async signOut(): Promise<ApiResult<null>> { writeUser(null); return { data: null as any }; },
  async currentUser(): Promise<ApiResult<User | null>> { return { data: readUser() }; },

  // Orders (mock)
  async listOrders(): Promise<ApiResult<Order[]>> { return { data: [] }; },
};
