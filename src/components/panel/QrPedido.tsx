'use client';

import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';

// Un solo QR en pantalla cada vez: con varios a la vista, la cámara podría leer el de otro pedido.
export default function QrPedido({
  id,
  numero,
  onCerrar,
}: {
  id: string;
  numero: string;
  onCerrar: () => void;
}) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [qr, setQr] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    // Sin close() de limpieza: dispararía onClose en el doble montaje de StrictMode.
    if (!dialogo.current?.open) dialogo.current?.showModal();
  }, []);

  useEffect(() => {
    QRCode.toDataURL(`${window.location.origin}/pedidos/${id}`, { width: 640, margin: 2 })
      .then(setQr)
      .catch(() => setError(true));
  }, [id]);

  return (
    <dialog
      ref={dialogo}
      onClose={onCerrar}
      aria-labelledby="qr-titulo"
      className="m-auto w-[min(24rem,calc(100vw-2rem))] rounded-[28px] border-2 border-ink/15 bg-board p-6 text-center text-ink backdrop:bg-ink/60"
    >
      <h2 id="qr-titulo" className="font-display text-3xl font-extrabold uppercase text-ink [font-stretch:72%]">
        Pedido {numero}
      </h2>
      <p className="mt-2 text-ink-soft">Escanéalo con la cámara del móvil para ver el pedido y entregarlo.</p>
      {error ? (
        <p role="alert" className="mt-5 font-bold text-alert">No se pudo generar el QR.</p>
      ) : qr ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={qr} alt={`QR para entregar el pedido ${numero}`} width={280} height={280} className="mx-auto mt-5 rounded-2xl" />
      ) : (
        <p className="mt-5 text-ink-soft">Generando QR…</p>
      )}
      <button type="button" onClick={() => dialogo.current?.close()} className="btn-signal btn-sm mt-5 w-full">
        Cerrar
      </button>
    </dialog>
  );
}
