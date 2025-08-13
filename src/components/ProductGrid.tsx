import type {Product} from '../types';
import { ProductCard } from './ProductCard';

export function ProductGrid({ items, onAdd }: { items: Product[]; onAdd?: (id: string) => void }) {
  return (
    <div className="grid">
      {items.map(p => (
        <div key={p.id}>
          <ProductCard product={p} onAdd={onAdd} />
        </div>
      ))}
    </div>
  );
}
