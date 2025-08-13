import { useEffect, useMemo, useState } from 'react';
import { api } from '../api/client';
import type { Cart, Product } from '../types';
import { Link } from 'react-router-dom';

export default function CartPage() {
  const [cart, setCart] = useState<Cart>({ items: [] });
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => { api.getCart().then(r => r.data && setCart(r.data)); }, []);
  useEffect(() => { api.listProducts().then(r => r.data && setProducts(r.data.items)); }, []);

  const itemsDetailed = useMemo(() => cart.items.map(ci => ({
    ...ci,
    product: products.find(p => p.id === ci.productId),
  })).filter(x => x.product), [cart, products]);

  const total = itemsDetailed.reduce((s, i) => s + (i.product!.price * i.qty), 0);
  const currency = itemsDetailed[0]?.product?.currency || 'USD';

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div style={{ gridColumn: 'span 8' }}>
        <h2>Cart</h2>
        <div className="card" style={{ padding: 12 }}>
          {itemsDetailed.length === 0 && <div>Your cart is empty. <Link to="/catalog">Go shopping</Link>.</div>}
          {itemsDetailed.map(i => (
            <div key={i.productId} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <img src={i.product!.images[0]} style={{ width: 72, height: 72, borderRadius: 12, objectFit: 'cover' }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700 }}>{i.product!.title}</div>
                <div style={{ color: 'var(--color-text-muted)' }}>{i.product!.price.toFixed(2)} {currency}</div>
              </div>
              <input className="input" type="number" min={0} value={i.qty} onChange={(e) => api.updateCart(i.productId, Number(e.target.value)).then(r => r.data && setCart(r.data))} style={{ width: 80 }} />
            </div>
          ))}
        </div>
      </div>
      <div style={{ gridColumn: 'span 4' }}>
        <h2>Summary</h2>
        <div className="card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Subtotal</span>
            <b>{total.toFixed(2)} {currency}</b>
          </div>
          <Link to="/checkout" className="btn" style={{ textDecoration: 'none', textAlign: 'center' }}>Go to checkout</Link>
          <button className="btn ghost" onClick={() => api.clearCart().then(r => r.data && setCart(r.data))}>Clear cart</button>
        </div>
      </div>
    </div>
  );
}
