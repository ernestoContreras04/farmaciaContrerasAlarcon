'use client';

import { useCallback, useEffect, useState } from 'react';
import type { Pedido } from '@/lib/orders';
import type { CitaResumen } from '@/lib/gcalendar';

type PedidoPanel = Pedido & { id: string };

const formatearDia = (fecha: string) =>
  new Intl.DateTimeFormat('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${fecha}T00:00:00Z`));

const COLUMNAS: Array<{ estado: Pedido['estado']; titulo: string }> = [
  { estado: 'pendiente', titulo: 'Pendientes' },
  { estado: 'preparando', titulo: 'En preparación' },
  { estado: 'entregado', titulo: 'Entregados' },
];

const ANTERIOR: Record<Pedido['estado'], Pedido['estado'] | null> = {
  pendiente: null,
  preparando: 'pendiente',
  entregado: 'preparando',
};

const SIGUIENTE: Record<Pedido['estado'], Pedido['estado'] | null> = {
  pendiente: 'preparando',
  preparando: 'entregado',
  entregado: null,
};

const ETIQUETA: Record<Pedido['estado'], string> = {
  pendiente: 'Pendiente',
  preparando: 'En preparación',
  entregado: 'Entregado',
};

const price = (n: number) => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });

export default function PanelPedidos() {
  const [cargando, setCargando] = useState(true);
  const [pedidos, setPedidos] = useState<PedidoPanel[] | null>(null);
  const [pestana, setPestana] = useState<'pedidos' | 'citas'>('pedidos');
  const [citas, setCitas] = useState<CitaResumen[] | null>(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [entrando, setEntrando] = useState(false);

  const cargar = useCallback(async () => {
    const res = await fetch('/api/pedidos');
    if (res.status === 401) {
      setPedidos(null);
      setCargando(false);
      return;
    }
    if (!res.ok) {
      const data = await res.json().catch(() => null);
      setError(data?.error ?? 'No se pudieron cargar los pedidos.');
      setCargando(false);
      return;
    }
    const data = await res.json();
    setPedidos(data.pedidos);
    setError('');
    setCargando(false);
  }, []);

  const cargarCitas = useCallback(async () => {
    const res = await fetch('/api/admin/citas');
    if (res.status === 401) return;
    if (!res.ok) {
      const data = await res.json().catch(() => null);
      setError(data?.error ?? 'No se pudieron cargar las citas.');
      return;
    }
    const data = await res.json();
    setCitas(data.citas);
  }, []);

  useEffect(() => {
    cargar();
    if (pestana === 'citas') cargarCitas();
    const id = setInterval(() => {
      cargar();
      if (pestana === 'citas') cargarCitas();
    }, 30000);
    return () => clearInterval(id);
  }, [cargar, cargarCitas, pestana]);

  async function entrar(e: React.FormEvent) {
    e.preventDefault();
    setEntrando(true);
    setError('');
    const res = await fetch('/api/pedidos/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    setEntrando(false);
    if (!res.ok) {
      const data = await res.json().catch(() => null);
      setError(data?.error ?? 'No se pudo iniciar sesión.');
      return;
    }
    setPassword('');
    await cargar();
  }

  async function mover(id: string, estado: Pedido['estado']) {
    const res = await fetch('/api/pedidos', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, estado }),
    });
    if (!res.ok) setError('No se pudo actualizar el pedido.');
    await cargar();
  }

  async function cancelarCita(id: string) {
    if (!window.confirm('¿Cancelar esta cita?')) return;
    const res = await fetch(`/api/admin/citas/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      const data = await res.json().catch(() => null);
      setError(data?.error ?? 'No se pudo borrar la cita.');
    }
    await cargarCitas();
  }

  if (cargando) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-16">
        <p className="stamp text-carton">Farmacia Contreras Alarcón · Argüelles</p>
        <h1 className="mt-2 font-display text-5xl font-extrabold uppercase text-ink [font-stretch:72%]">Panel</h1>
        <p className="mt-10 font-display text-2xl font-extrabold uppercase text-ink [font-stretch:72%]">Cargando…</p>
      </div>
    );
  }

  if (pedidos === null) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 md:px-8 md:py-24">
        <p className="stamp text-carton">Farmacia Contreras Alarcón · Argüelles</p>
        <h1 className="mt-2 font-display text-5xl font-extrabold uppercase text-ink [font-stretch:72%]">Panel</h1>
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
          {error && (
            <p role="alert" className="mt-3 text-sm font-bold text-alert">
              {error}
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
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-8 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="stamp text-carton">Farmacia Contreras Alarcón · Argüelles</p>
          <h1 className="mt-2 font-display text-5xl font-extrabold uppercase text-ink [font-stretch:72%]">Panel</h1>
        </div>
        <button type="button" onClick={cargar} className="chip">
          Actualizar
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm font-bold text-alert">
          {error}
        </p>
      )}

      <div className="mt-6 flex gap-2" role="group" aria-label="Secciones del panel">
        <button type="button" onClick={() => setPestana('pedidos')} aria-pressed={pestana === 'pedidos'} className="chip">
          Pedidos
        </button>
        <button type="button" onClick={() => setPestana('citas')} aria-pressed={pestana === 'citas'} className="chip">
          Citas
        </button>
      </div>

      {pestana === 'citas' ? (
        citas === null ? (
          <p className="mt-8 font-display text-2xl font-extrabold uppercase text-ink [font-stretch:72%]">Cargando…</p>
        ) : citas.length === 0 ? (
          <div className="mt-8 rounded-[28px] border-2 border-dashed border-ink/20 p-10 text-center">
            <p className="font-display text-2xl font-extrabold uppercase text-ink [font-stretch:72%]">Sin citas</p>
            <p className="mt-2 text-ink-soft">No hay citas reservadas en las próximas 4 semanas.</p>
          </div>
        ) : (
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {citas.map(c => (
              <li key={c.id} className="rounded-[28px] border-2 border-ink/15 bg-board-2 p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-xl font-extrabold uppercase text-ink [font-stretch:72%]">
                    {formatearDia(c.fecha)} · {c.hora}
                  </p>
                  {c.codigo && <p className="shrink-0 text-sm font-bold tracking-widest text-carton">{c.codigo}</p>}
                </div>
                <p className="mt-1 text-sm text-ink">
                  {c.nombre}
                  {c.telefono && <span className="text-ink-soft"> · {c.telefono}</span>}
                </p>
                <button
                  type="button"
                  onClick={() => cancelarCita(c.id)}
                  className="btn-quiet btn-sm mt-3 text-alert"
                >
                  Cancelar cita
                </button>
              </li>
            ))}
          </ul>
        )
      ) : (
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {COLUMNAS.map(col => {
          const prev = ANTERIOR[col.estado];
          const next = SIGUIENTE[col.estado];
          const deColumna = pedidos.filter(p => p.estado === col.estado);
          return (
            <section key={col.estado} className="rounded-[28px] border-2 border-ink/15 bg-board-2 p-4">
              <h2 className="font-display text-xl font-extrabold uppercase text-ink [font-stretch:72%]">
                {col.titulo} <span className="text-ink-soft">({deColumna.length})</span>
              </h2>
              <ul className="mt-4 space-y-3">
                {deColumna.length === 0 && (
                  <li className="rounded-2xl border-2 border-dashed border-ink/20 p-4 text-center text-sm text-ink-soft">
                    Sin pedidos
                  </li>
                )}
                {deColumna.map(p => (
                  <li key={p.id} className="rounded-2xl border-2 border-ink/15 bg-board p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-lg font-extrabold uppercase text-ink [font-stretch:72%]">
                        {p.numero}
                      </p>
                      <p className="shrink-0 text-sm font-bold tabular-nums text-carton">{price(p.total)}</p>
                    </div>
                    <p className="mt-1 text-xs text-ink-soft">
                      {new Date(p.creadoEn).toLocaleString('es-ES', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                    <ul className="mt-2 space-y-0.5 text-sm text-ink">
                      {p.productos.map((item, i) => (
                        <li key={i}>
                          {item.cantidad}× {item.nombre}{' '}
                          <span className="text-ink-soft">({price(item.precio)})</span>
                        </li>
                      ))}
                    </ul>
                    {p.nota && (
                      <p className="mt-2 rounded-xl bg-mint/50 p-2 text-xs text-ink-soft">Nota: {p.nota}</p>
                    )}
                    <div className="mt-3 flex gap-2">
                      {prev && (
                        <button
                          type="button"
                          onClick={() => mover(p.id, prev)}
                          className="btn-quiet btn-sm flex-1 text-ink-soft"
                        >
                          ← {ETIQUETA[prev]}
                        </button>
                      )}
                      {next && (
                        <button
                          type="button"
                          onClick={() => mover(p.id, next)}
                          className="btn-quiet btn-sm flex-1 text-carton"
                        >
                          {ETIQUETA[next]} →
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      )}
    </div>
  );
}