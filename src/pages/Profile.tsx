import { useEffect, useState } from 'react';
import { api } from '../api/client';
import type { User } from '../types';

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => { api.currentUser().then(r => setUser(r.data ?? null)); }, []);

  return (
    <div>
      <h2>Profile</h2>
      <div className="card" style={{ padding: 16 }}>
        {!user && <div>Please sign in on the Auth page.</div>}
        {user && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div><b>Name:</b> {user.name}</div>
            <div><b>Email:</b> {user.email}</div>
          </div>
        )}
      </div>
    </div>
  );
}
