import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useEffect, useState } from 'react';
import { api } from '../api/client';
import type { Cart } from '../types';

export function AppLayout() {
  const [q, setQ] = useState('');
  const [cart, setCart] = useState<Cart>({ items: [] });
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });
  const navigate = useNavigate();

  useEffect(() => { api.getCart().then(r => r.data && setCart(r.data)); }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('theme', theme); } catch { /* ignore persist errors */ }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));

  const onSearch = (e: React.FormEvent) => { e.preventDefault(); navigate(`/catalog?q=${encodeURIComponent(q)}`); };

  const cartCount = cart.items.reduce((s, i) => s + i.qty, 0);

  return (
    <div>
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="logo" style={{ textDecoration: 'none', color: 'white' }}>
            <div className="logo-mark" /> <span>Neon Market</span>
          </Link>
          <form onSubmit={onSearch} style={{ flex: 1, minWidth: 220 }}>
            <Input placeholder="Search products..." value={q} onChange={e => setQ(e.target.value)} />
          </form>
          <nav className="nav" style={{ alignItems: 'center' }}>
            <NavLink to="/catalog">Catalog</NavLink>
            <NavLink to="/orders">Orders</NavLink>
            <NavLink to="/profile">Profile</NavLink>
            <NavLink to="/cart">Cart ({cartCount})</NavLink>
            <Button variant="ghost" onClick={toggleTheme} aria-label="Toggle theme" title="Toggle theme">
              {theme === 'dark' ? 'Light' : 'Dark'}
            </Button>
          </nav>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>© {new Date().getFullYear()} Neon Market</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button className="ghost" variant="ghost">About</Button>
            <Button className="ghost" variant="ghost">Careers</Button>
            <Button className="ghost" variant="ghost">Support</Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
