import { useEffect, useMemo, useState } from 'react';
import { api } from '../api/client';
import type { Category, Product } from '../types';
import { ProductGrid } from '../components/ProductGrid';
import { useSearchParams } from 'react-router-dom';

export default function Catalog() {
  const [items, setItems] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [cats, setCats] = useState<Category[]>([]);
  const [params, setParams] = useSearchParams();

  const q = params.get('q') || '';
  const categoryId = params.get('categoryId') || undefined;

  useEffect(() => { api.listCategories().then(r => r.data && setCats(r.data)); }, []);
  useEffect(() => {
    api.listProducts({ q, categoryId }).then(r => { if (r.data) { setItems(r.data.items); setTotal(r.data.total); } });
  }, [q, categoryId]);

  const catMap = useMemo(() => Object.fromEntries(cats.map(c => [c.id, c.name])), [cats]);

  return (
    <div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', margin: '12px 0' }}>
        <span className="badge-pill">{total} items</span>
        {categoryId && <span className="badge-pill">Category: {catMap[categoryId]}</span>}
        {q && <span className="badge-pill">Query: {q}</span>}
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        <button className="btn ghost" onClick={() => setParams({})}>All</button>
        {cats.map(c => (
          <button key={c.id} className="btn ghost" onClick={() => setParams({ categoryId: c.id })}>{c.name}</button>
        ))}
      </div>

      <ProductGrid items={items} onAdd={(id) => api.addToCart(id)} />
    </div>
  );
}
