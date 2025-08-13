import { useState } from 'react';
import { api } from '../api/client';

export default function AuthPage() {
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password');
  const [status, setStatus] = useState('');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data, error } = await api.signIn({ email, password });
    setStatus(error ? error : `Signed in as ${data?.name}`);
  };

  return (
    <div style={{ maxWidth: 480, margin: '24px auto' }}>
      <h2>Sign In</h2>
      <form className="card" style={{ padding: 16 }} onSubmit={onSubmit}>
        <input className="input" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="input" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} style={{ marginTop: 8 }} />
        <button className="btn" type="submit" style={{ marginTop: 12 }}>Sign in</button>
      </form>
      {status && <div className="card" style={{ marginTop: 12, padding: 12 }}>{status}</div>}
    </div>
  );
}
