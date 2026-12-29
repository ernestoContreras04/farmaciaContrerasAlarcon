'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import LoginPanel from '@/components/panel/LoginPanel';
import type { EstadoPedido, Pedido } from '@/lib/orders';

const price = (n: number) => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });

const ETIQUETA: Record<EstadoPedido, string> = {
  pendiente: 'Pendiente',
  preparando: 'En preparación',
  entregado: 'Entregado',
};

const TITULO = 'font-display text-4xl font-extrabold uppercase text-ink [font-stretch:72%]';

export default function EntregarPedidoPage() {
  const { id } = useParams<{ id: string }>();
  const [vista, setVista] = useState<'cargando' | 'login' | 'ok' | 'no-encontrado' | 'error'>('cargando');
  const [pedido, setPedido] = useState<Pedido | null>(null);
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [recienEntregado, setRecienEntregado] = useState(false);

  const cargar = useCallback(async () => {
    try {
      const res = await fetch(`/api/pedidos/${encodeURIComponent(id)}`);
      if (res.status === 401) return setVista('login');
      if (res.status === 404) return setVista('no-encontrado');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setPedido(data.pedido);
      setError('');
      setVista('ok');
    } catch (err) {
      console.error('Error al cargar el pedido', err);
      setVista('error');
    }
  }, [id]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- solo cambia el estado tras responder la API
    cargar();
  }, [cargar]);

  async function entregar() {
    setGuardando(true);
    setError('');
    try {
      const res = await fetch('/api/pedidos', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, estado: 'entregado' }),
      });
      if (res.status === 401) return setVista('login');
      if (res.status === 404) return setVista('no-encontrado');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setPedido(p => p && { ...p, estado: 'entregado' });
      setRecienEntregado(true);
    } catch (err) {
      console.error('Error al entregar el pedido', err);
      setError('No se pudo marcar como entregado. Comprueba la conexión e inténtalo de nuevo.');
    } finally {
      setGuardando(false);
    }
  }

  if (vista === 'cargando') {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <p role="status" className={TITULO}>Cargando pedido…</p>
      </div>
    );
  }

  if (vista === 'login') {
    return (
      <div className="mx-auto max-w-md px-4 py-12">
        <p className="stamp text-carton">Solo personal de farmacia</p>
        <h1 className={`mt-2 ${TITULO}`}>Inicia sesión</h1>
        <p className="mt-2 text-ink-soft">Al entrar verás el pedido que has escaneado.</p>
        <LoginPanel onEntrar={cargar} />
        <p className="mt-6 text-center text-ink-soft">
          ¿Eres cliente?{' '}
          <Link href={`/pedido/${id}`} className="link-draw font-bold text-carton">Ver tu pedido</Link>
        </p>
      </div>
    );
  }

  if (vista === 'no-encontrado' || vista === 'error' || !pedido) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className={TITULO}>
          {vista === 'no-encontrado' ? 'Pedido no encontrado' : 'No se pudo cargar el pedido'}
        </h1>
        <p className="mt-3 text-ink-soft">
          {vista === 'no-encontrado'
            ? 'Este pedido no existe o se ha borrado. Vuelve a escanear el QR del cliente.'
            : 'Comprueba la conexión e inténtalo de nuevo.'}
        </p>
        {vista === 'error' && (
          <button
            type="button"
            onClick={() => {
              setVista('cargando');
              cargar();
            }}
            className="btn-signal mt-8 w-full"
          >
            Reintentar
          </button>
        )}
        <Link href="/pedidos" className="btn-quiet mt-4 w-full text-carton">Ir al panel</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-8 md:py-12">
      <p className="stamp text-carton">Entrega de pedido</p>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <h1 className={TITULO}>{pedido.numero}</h1>
        <span className="rounded-full border-2 border-ink/15 bg-white px-3 py-1 text-sm font-bold text-carton">
          {ETIQUETA[pedido.estado]}
        </span>
      </div>
      <p className="mt-1 text-ink-soft">
        {new Date(pedido.creadoEn).toLocaleString('es-ES', {
          day: 'numeric',
          month: 'long',
          hour: '2-digit',
          minute: '2-digit',
        })}
      </p>

      <div className="mt-6 rounded-[28px] border-2 border-ink/15 bg-board-2 p-5">
        <ul className="divide-y-2 divide-dashed divide-ink/15">
          {pedido.productos.map((item, i) => (
            <li key={i} className="flex items-baseline justify-between gap-3 py-3 first:pt-0">
              <span className="min-w-0 break-words font-bold text-ink">
                {item.cantidad}× {item.nombre}
              </span>
              <span className="shrink-0 tabular-nums text-ink-soft">{price(item.precio * item.cantidad)}</span>
            </li>
          ))}
        </ul>
        <div className="flex items-baseline justify-between border-t-2 border-ink/15 pt-4">
          <span className="text-lg font-bold text-ink">Total</span>
          <span className="font-display text-3xl font-extrabold tabular-nums text-ink [font-stretch:72%]">
            {price(pedido.total)}
          </span>
        </div>
        {pedido.nota && (
          <p className="mt-4 break-words rounded-2xl bg-white p-4 text-ink-soft">
            <strong className="text-ink">Nota:</strong> {pedido.nota}
          </p>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-4 font-bold text-alert">
          {error}
        </p>
      )}

      {pedido.estado === 'entregado' ? (
        <>
          <p role="status" className="mt-6 rounded-2xl bg-mint p-4 text-center font-bold text-carton-deep">
            {recienEntregado ? 'Pedido marcado como entregado.' : 'Este pedido ya estaba entregado.'}
          </p>
          <Link href="/pedidos" className="btn-quiet mt-4 w-full text-carton">Ir al panel</Link>
        </>
      ) : (
        <button
          type="button"
          onClick={entregar}
          disabled={guardando}
          className="btn-signal mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60"
        >
          {guardando ? 'Guardando…' : 'Marcar como entregado'}
        </button>
      )}
    </div>
  );
}
