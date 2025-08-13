export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: 40 }}>
      <div style={{ fontSize: 64, fontWeight: 900, color: 'var(--color-primary)', textShadow: '0 0 24px rgba(124,92,255,0.5)' }}>404</div>
      <div style={{ color: 'var(--color-text-muted)' }}>Page not found</div>
      <a href="/" className="btn" style={{ textDecoration: 'none', marginTop: 16, display: 'inline-block' }}>Go home</a>
    </div>
  );
}
