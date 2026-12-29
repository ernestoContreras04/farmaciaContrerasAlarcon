'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import QRCode from 'qrcode';
import { obtenerPedido, type Pedido, type EstadoPedido } from '@/lib/orders';
import { urlEntrega } from '@/lib/urlEntrega';

const price = (n: number) => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });

const ETIQUETA_ESTADO: Record<EstadoPedido, string> = {
  pendiente: 'Pendiente de recoger',
  preparando: 'En preparación',
  entregado: 'Entregado',
};

export default function PedidoPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const [pedido, setPedido] = useState<Pedido | null>(null);
  const [estado, setEstado] = useState<'cargando' | 'ok' | 'no-encontrado' | 'error'>('cargando');
  const [qr, setQr] = useState('');

  useEffect(() => {
    if (!id) return;
    let activo = true;
    obtenerPedido(id)
      .then(p => {
        if (!activo) return;
        if (!p) { setEstado('no-encontrado'); return; }
        setPedido(p);
        setEstado('ok');
      })
      .catch(err => {
        console.error('Error al cargar el pedido', err);
        if (activo) setEstado('error');
      });
    return () => { activo = false; };
  }, [id]);

  useEffect(() => {
    if (estado !== 'ok' || !id) return;
    QRCode.toDataURL(urlEntrega(id), { width: 480, margin: 1 })
      .then(setQr)
      .catch(() => setQr(''));
  }, [estado, id]);

  if (estado === 'cargando') {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center md:px-8">
        <p className="font-display text-3xl font-extrabold uppercase text-ink [font-stretch:72%]">Cargando pedido…</p>
      </div>
    );
  }

  if (estado === 'no-encontrado' || estado === 'error') {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center md:px-8">
        <h1 className="font-display text-4xl font-extrabold uppercase text-ink [font-stretch:72%]">
          {estado === 'no-encontrado' ? 'Pedido no encontrado' : 'No se pudo cargar el pedido'}
        </h1>
        <p className="mt-3 text-ink-soft">
          {estado === 'no-encontrado'
            ? 'Comprueba que el enlace es correcto o mira en «Mis pedidos».'
            : 'Inténtalo de nuevo en unos minutos.'}
        </p>
        <Link href="/mis-pedidos" className="btn-signal mt-8">Mis pedidos</Link>
      </div>
    );
  }

  const p = pedido!;
  const fecha = new Date(p.creadoEn).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 md:px-8 md:py-16">
      <p className="stamp text-carton">Farmacia Contreras Alarcón · Argüelles</p>
      <h1 className="mt-2 font-display text-5xl font-extrabold uppercase text-ink [font-stretch:72%]">
        Pedido confirmado
      </h1>
      <p className="mt-2 text-lg text-ink-soft">
        Número de pedido: <strong className="text-ink">{p.numero}</strong> · {fecha}
      </p>

      <div className="mt-8 rounded-[28px] border-2 border-ink/15 bg-board-2 p-6 md:p-8">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-extrabold uppercase text-ink [font-stretch:72%]">Tu pedido</h2>
          <span className="rounded-full border-2 border-ink/15 bg-white px-3 py-1 text-sm font-bold text-carton">
            {ETIQUETA_ESTADO[p.estado]}
          </span>
        </div>

        <ul className="mt-4 divide-y-2 divide-dashed divide-ink/15">
          {p.productos.map((item, i) => (
            <li key={`${item.nombre}-${i}`} className="flex items-baseline justify-between gap-3 py-3">
              <span className="min-w-0 font-bold text-ink">
                {item.cantidad}× {item.nombre}
              </span>
              <span className="shrink-0 tabular-nums text-ink-soft">{price(item.precio * item.cantidad)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-2 flex items-baseline justify-between border-t-2 border-ink/15 pt-4">
          <span className="text-lg font-bold text-ink">Total</span>
          <span className="font-display text-3xl font-extrabold tabular-nums text-ink [font-stretch:72%]">
            {price(p.total)}
          </span>
        </div>

        {p.nota && (
          <p className="mt-4 rounded-2xl bg-white p-4 text-ink-soft">
            <strong className="text-ink">Tu indicación:</strong> {p.nota}
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-col items-center rounded-[28px] border-2 border-ink/15 bg-board-2 p-6 text-center md:p-8">
        <h2 className="font-display text-2xl font-extrabold uppercase text-ink [font-stretch:72%]">Tu QR de recogida</h2>
        <p className="mt-2 max-w-[36ch] text-ink-soft">
          Enséñalo en el mostrador cuando pases a recoger el pedido.
        </p>
        {qr ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={qr} alt={`QR del pedido ${p.numero}`} width={220} height={220} className="mt-5 rounded-2xl bg-white p-3" />
        ) : (
          <p className="mt-5 text-ink-soft">Generando QR…</p>
        )}
        <p className="mt-4 text-sm text-ink-soft">
          ¿No puedes pasarlo? Di tu nombre y el número <strong className="text-ink">{p.numero}</strong>.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/catalogo" className="btn-signal">Seguir comprando</Link>
        <Link href="/mis-pedidos" className="btn-signal btn-sm">Mis pedidos</Link>
      </div>
    </div>
  );
}