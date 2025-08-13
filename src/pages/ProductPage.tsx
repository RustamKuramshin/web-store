import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api/client';
import type { Product } from '../types';
import { Button } from '../components/ui/Button';

export default function ProductPage() {
  const { id = '' } = useParams();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => { if (id) api.getProduct(id).then(r => setProduct(r.data || null)); }, [id]);

  if (!product) return <div>Loading...</div>;

  const cover = product.images[0] ?? 'https://via.placeholder.com/1200x900?text=No+Image';

  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(12, 1fr)', gap: 24 }}>
      <div style={{ gridColumn: 'span 6' }}>
        <div className="card" style={{ padding: 12 }}>
          <img src={cover} alt={product.title} style={{ width: '100%', borderRadius: 16 }} />
        </div>
      </div>
      <div style={{ gridColumn: 'span 6', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h2 style={{ marginBottom: 0 }}>{product.title}</h2>
        <div style={{ color: 'var(--color-text-muted)' }}>{product.brand}</div>
        <div className="card" style={{ padding: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: 'var(--color-secondary)' }}>{product.price.toFixed(2)} {product.currency}</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button onClick={() => api.addToCart(product.id)}>Add to cart</Button>
            <button className="btn ghost">Wishlist</button>
          </div>
        </div>
        <div className="card" style={{ padding: 16 }}>
          <h4>Description</h4>
          <p style={{ color: 'var(--color-text-muted)' }}>{product.description}</p>
        </div>
      </div>
    </div>
  );
}
