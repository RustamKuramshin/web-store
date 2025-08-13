import { useState } from 'react';
import type { Address } from '../types';

export default function CheckoutPage() {
  const [addr, setAddr] = useState<Address>({ fullName: '', line1: '', city: '', postalCode: '', country: '' });

  const onSubmit = (e: React.FormEvent) => { e.preventDefault(); alert('Order placed! (mock)'); };

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div style={{ gridColumn: 'span 8' }}>
        <h2>Checkout</h2>
        <form className="card" style={{ padding: 16 }} onSubmit={onSubmit}>
          <div style={{ display: 'grid', gap: 10, gridTemplateColumns: '1fr 1fr' }}>
            <input className="input" placeholder="Full name" value={addr.fullName} onChange={e => setAddr({ ...addr, fullName: e.target.value })} />
            <input className="input" placeholder="Country" value={addr.country} onChange={e => setAddr({ ...addr, country: e.target.value })} />
            <input className="input" placeholder="Address line" value={addr.line1} onChange={e => setAddr({ ...addr, line1: e.target.value })} style={{ gridColumn: 'span 2' }} />
            <input className="input" placeholder="City" value={addr.city} onChange={e => setAddr({ ...addr, city: e.target.value })} />
            <input className="input" placeholder="Postal code" value={addr.postalCode} onChange={e => setAddr({ ...addr, postalCode: e.target.value })} />
          </div>
          <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
            <button className="btn" type="submit">Place order</button>
            <button className="btn ghost" type="button">Back</button>
          </div>
        </form>
      </div>
      <div style={{ gridColumn: 'span 4' }}>
        <h3>Secure checkout</h3>
        <div className="card" style={{ padding: 16, color: 'var(--color-text-muted)' }}>
          We use industry-standard encryption and never store card details in this demo.
        </div>
      </div>
    </div>
  );
}
