'use client';

import { useState } from 'react';

export default function LoginPanel({
  onEntrar,
  aviso = '',
}: {
  onEntrar: () => Promise<void>;
  aviso?: string;
}) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [entrando, setEntrando] = useState(false);

  async function entrar(e: React.FormEvent) {
    e.preventDefault();
    setEntrando(true);
    setError('');
    try {
      const res = await fetch('/api/pedidos/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error ?? 'No se pudo iniciar sesión.');
        return;
      }
      setPassword('');
      await onEntrar();
    } catch {
      setError('Sin conexión. Inténtalo de nuevo.');
    } finally {
      setEntrando(false);
    }
  }

  const mensaje = error || aviso;

  return (
    <form onSubmit={entrar} className="mt-8 rounded-[28px] border-2 border-ink/15 bg-board-2 p-6">
      <label htmlFor="password" className="block text-sm font-bold text-ink">
        Contraseña del panel
      </label>
      <input
        id="password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        autoComplete="current-password"
        className="mt-2 w-full rounded-2xl border-2 border-ink/15 bg-white px-4 py-3 text-ink focus:border-carton focus:outline-none"
        required
      />
      {mensaje && (
        <p role="alert" className="mt-3 text-sm font-bold text-alert">
          {mensaje}
        </p>
      )}
      <button
        type="submit"
        disabled={entrando}
        className="btn-signal btn-sm mt-5 w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {entrando ? 'Entrando…' : 'Entrar'}
      </button>
    </form>
  );
}
