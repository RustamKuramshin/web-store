import { useEffect, useState } from 'react';
import { api } from '../api/client';
import type { Order } from '../types';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => { api.listOrders().then(r => r.data && setOrders(r.data)); }, []);

  return (
    <div>
      <h2>Orders</h2>
      <div className="card" style={{ padding: 16 }}>
        {orders.length === 0 && <div>No orders yet.</div>}
        {orders.map(o => (
          <div key={o.id} style={{ padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <div><b>Order #{o.id}</b> — {o.status} — {new Date(o.createdAt).toLocaleString()}</div>
            <div>Total: {o.total.toFixed(2)} {o.currency}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
