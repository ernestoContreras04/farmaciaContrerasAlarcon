'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { obtenerPedido, leerIdsLocales, type Pedido } from '@/lib/orders';

const price = (n: number) => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });

export default function MisPedidosPage() {
  const [pedidos, setPedidos] = useState<Array<Pedido & { id: string }> | null>(null);

  useEffect(() => {
    let activo = true;
    Promise.allSettled(leerIdsLocales().map(id => obtenerPedido(id).then(p => (p ? { ...p, id } : null))))
      .then(resultados => {
        if (!activo) return;
        setPedidos(
          resultados
            .filter((r): r is PromiseFulfilledResult<Pedido & { id: string } | null> => r.status === 'fulfilled')
            .map(r => r.value)
            .filter((p): p is Pedido & { id: string } => p !== null)
        );
      })
      .catch(() => activo && setPedidos([]));
    return () => { activo = false; };
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-8 md:py-16">
      <p className="stamp text-carton">Farmacia Contreras Alarcón · Argüelles</p>
      <h1 className="mt-2 font-display text-5xl font-extrabold uppercase text-ink [font-stretch:72%]">Mis pedidos</h1>
      <p className="mt-2 text-ink-soft">
        Los pedidos de este dispositivo. Si borras los datos del navegador o cambias de dispositivo, no aparecerán aquí.
      </p>

      {pedidos === null ? (
        <p className="mt-10 font-display text-2xl font-extrabold uppercase text-ink [font-stretch:72%]">Cargando…</p>
      ) : pedidos.length === 0 ? (
        <div className="mt-10 rounded-[28px] border-2 border-dashed border-ink/20 p-10 text-center">
          <p className="font-display text-2xl font-extrabold uppercase text-ink [font-stretch:72%]">Aún no hay pedidos</p>
          <p className="mt-2 text-ink-soft">Cuando confirmes un pedido, aparecerá aquí.</p>
          <Link href="/catalogo" className="btn-signal mt-6">Ver el catálogo</Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {pedidos.map(p => (
            <li key={p.id}>
              <Link
                href={`/pedido/${p.id}`}
                className="flex items-center justify-between gap-4 rounded-[28px] border-2 border-ink/15 bg-board-2 p-5 transition-colors hover:border-carton"
              >
                <div className="min-w-0">
                  <p className="font-display text-2xl font-extrabold uppercase text-ink [font-stretch:72%]">{p.numero}</p>
                  <p className="mt-1 text-sm text-ink-soft">
                    {new Date(p.creadoEn).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
                    {' · '}{p.productos.length} {p.productos.length === 1 ? 'producto' : 'productos'}
                    {' · '}{p.estado === 'pendiente' ? 'pendiente' : p.estado === 'preparando' ? 'en preparación' : 'entregado'}
                  </p>
                </div>
                <span className="shrink-0 font-display text-2xl font-extrabold tabular-nums text-carton [font-stretch:72%]">
                  {price(p.total)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}