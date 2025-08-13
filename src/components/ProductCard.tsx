import type {Product} from '../types';
import { Link } from 'react-router-dom';
import { Button } from './ui/Button';

export function ProductCard({ product, onAdd }: { product: Product; onAdd?: (id: string) => void }) {
  const cover = product.images[0] ?? 'https://via.placeholder.com/600x600?text=No+Image';
  return (
    <div className="product-card">
      <div className="media">
        {product.badge && <div className="badge">{product.badge}</div>}
        <Link to={`/product/${product.id}`}>
          <img src={cover} alt={product.title} />
        </Link>
      </div>
      <div className="body">
        <Link to={`/product/${product.id}`} className="title">{product.title}</Link>
        <div className="price">{product.price.toFixed(2)} {product.currency}</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button onClick={() => onAdd?.(product.id)}>Add to cart</Button>
          <Link to={`/product/${product.id}`} className="btn ghost" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>Details</Link>
        </div>
      </div>
    </div>
  );
}
