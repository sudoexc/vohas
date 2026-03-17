'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (data.ok) {
      router.push('/admin/dashboard');
    } else {
      setError(data.error || 'Ошибка входа');
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0E4037',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      {/* Decorative circles */}
      <div style={{ position: 'fixed', right: '-80px', top: '-80px', width: '320px', height: '320px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.07)', pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', left: '-60px', bottom: '-60px', width: '260px', height: '260px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.05)', pointerEvents: 'none' }} />

      <div
        style={{
          width: '100%',
          maxWidth: '400px',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '16px',
          padding: '48px 40px',
          backdropFilter: 'blur(10px)',
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div
            style={{
              fontFamily: 'Cormorant Garamond, Georgia, serif',
              fontSize: '2.6rem',
              fontWeight: 300,
              color: 'white',
              letterSpacing: '0.2em',
              lineHeight: 1,
            }}
          >
            VŎ<span style={{ color: '#F79651' }}>H</span>AS
          </div>
          <div
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.4)',
              marginTop: '10px',
            }}
          >
            Панель управления
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                color: 'rgba(255,255,255,0.5)',
                display: 'block',
                marginBottom: '8px',
              }}
            >
              ЛОГИН
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '8px',
                padding: '12px 16px',
                color: 'white',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '0.93rem',
                outline: 'none',
              }}
            />
          </div>

          <div>
            <label
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                color: 'rgba(255,255,255,0.5)',
                display: 'block',
                marginBottom: '8px',
              }}
            >
              ПАРОЛЬ
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '8px',
                padding: '12px 16px',
                color: 'white',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '0.93rem',
                outline: 'none',
              }}
            />
          </div>

          {error && (
            <div
              style={{
                background: 'rgba(229,93,69,0.15)',
                border: '1px solid rgba(229,93,69,0.3)',
                borderRadius: '8px',
                padding: '10px 14px',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '0.85rem',
                color: '#F79651',
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: '8px',
              background: loading ? 'rgba(21,89,76,0.5)' : '#15594C',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '14px',
              fontFamily: 'DM Sans, sans-serif',
              fontWeight: 600,
              fontSize: '0.88rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background 0.2s',
            }}
          >
            {loading ? 'Вход...' : 'Войти'}
          </button>
        </form>
      </div>
    </div>
  );
}
