import { useEffect, useState } from 'react';
import { api } from '../api/client';
import type { Product } from '../types';
import { ProductGrid } from '../components/ProductGrid';

export default function Home() {
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    api.listProducts({ pageSize: 8 }).then(r => r.data && setItems(r.data.items));
  }, []);

  return (
    <div>
      <section className="top-hero card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div className="badge-pill">Trending</div>
          <h2 style={{ margin: 0 }}>Discover the freshest tech & fashion</h2>
        </div>
        <p style={{ color: 'var(--color-text-muted)' }}>Bright, bold, and fast shopping experience. Hand-picked just for you.</p>
      </section>

      <h3>Featured</h3>
      <ProductGrid items={items} onAdd={(id) => api.addToCart(id)} />
    </div>
  );
}
