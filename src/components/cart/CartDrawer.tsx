'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import Picto, { WhatsAppGlyph } from '@/components/ui/Picto';

const price = (n: number) => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();
  const WHATSAPP_NUMBER = "+34636363611";
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Modal behaviour: focus the drawer, close on Escape, keep Tab inside, restore focus on close.
  useEffect(() => {
    if (!isCartOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return setIsCartOpen(false);
      if (e.key !== 'Tab' || !drawerRef.current) return;
      const items = drawerRef.current.querySelectorAll<HTMLElement>('button, a[href], input');
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      opener?.focus();
    };
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    if (cart.length === 0) return;

    let message = "👋 ¡Hola! Me gustaría hacer el siguiente pedido para Click & Collect:\n\n";
    cart.forEach(item => {
      message += `- ${item.quantity}x ${item.nombre} (€${item.precio.toFixed(2)})\n`;
    });
    message += `\n*Total: €${cartTotal.toFixed(2)}*\n\n`;
    message += "¿Me confirmáis cuándo puedo pasar a recogerlo? ¡Gracias!";

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g,'')}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="backdrop fixed inset-0 z-[100] bg-carton-deep/70"
        onClick={() => setIsCartOpen(false)}
      />

      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="drawer fixed right-0 top-0 z-[100] flex h-full w-full max-w-md flex-col bg-board shadow-[-20px_0_50px_-20px_rgb(0_0_0/0.5)]"
      >
        {/* Box top with its two flaps opening */}
        <div className="carton on-carton relative px-5 pb-5 pt-5 md:px-6">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 flex">
            <span className="lid lid-l foil h-full w-1/2 border-r border-foil-lo/60" />
            <span className="lid lid-r foil h-full w-1/2" />
          </div>
          <div className="flex items-center justify-between gap-4">
            <h2 id="cart-title" className="text-4xl text-white">
              Tu cesta
            </h2>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setIsCartOpen(false)}
              aria-label="Cerrar cesta"
              className="flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
            >
              <Picto name="cerrar" className="h-7 w-7" strokeWidth={2} />
            </button>
          </div>
          <p className="stamp mt-2 text-[0.95rem] text-mint">
            {cartCount} {cartCount === 1 ? 'unidad' : 'unidades'} · Recogida en Argüelles
          </p>
        </div>
        <div aria-hidden="true" className="perf-x text-foil-lo" />

        <div className="flex-grow overflow-y-auto overscroll-contain px-5 py-5 md:px-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center px-4 pt-14 text-center">
              <span className="pocket pocket-empty pocket-round flex h-24 w-24 items-center justify-center text-carton">
                <Picto name="caja" className="h-10 w-10" />
              </span>
              <p className="mt-6 font-display text-3xl font-extrabold uppercase text-ink [font-stretch:72%]">
                Tu cesta está vacía
              </p>
              <p className="mt-2 max-w-[30ch] text-ink-soft">Añade productos del catálogo y te los preparamos para recoger.</p>
              <Link href="/catalogo" onClick={() => setIsCartOpen(false)} className="btn-signal mt-7">
                Ir al catálogo
              </Link>
            </div>
          ) : (
            <ul className="divide-y-2 divide-dashed divide-ink/15">
              {cart.map((item, index) => {
                const imageSrc = item.imagen.startsWith('http') || item.imagen.startsWith('/')
                  ? item.imagen
                  : `/${item.imagen}`;

                return (
                  <li key={`${item.nombre}-${index}`} className="flex gap-4 py-4">
                    <div className="pocket relative h-20 w-20 shrink-0 overflow-hidden rounded-[22px]">
                      {item.imagen ? (
                        <Image src={imageSrc} alt="" fill sizes="80px" className="object-contain p-2 mix-blend-multiply" unoptimized />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center text-carton">
                          <Picto name="capsula" className="h-8 w-8" />
                        </span>
                      )}
                    </div>

                    <div className="flex min-w-0 flex-grow flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-sans text-base font-bold normal-case leading-snug tracking-normal text-ink [font-stretch:100%]">
                          {item.nombre}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.nombre)}
                          aria-label={`Quitar ${item.nombre} de la cesta`}
                          className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-alert/10 hover:text-alert"
                        >
                          <Picto name="papelera" className="h-5 w-5" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="font-bold tabular-nums text-carton">{price(item.precio)}</span>
                        <div className="flex items-center rounded-full border-2 border-ink/15 bg-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.nombre, item.quantity - 1)}
                            aria-label={`Quitar una unidad de ${item.nombre}`}
                            className="flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-board-2"
                          >
                            <Picto name="menos" className="h-5 w-5" strokeWidth={2.25} />
                          </button>
                          <span className="w-7 text-center font-bold tabular-nums" aria-label={`${item.quantity} unidades`}>
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.nombre, item.quantity + 1)}
                            aria-label={`Añadir una unidad de ${item.nombre}`}
                            className="flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-board-2"
                          >
                            <Picto name="mas" className="h-5 w-5" strokeWidth={2.25} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t-2 border-ink bg-board-2 px-5 py-5 md:px-6">
            <div className="mb-5 flex items-baseline justify-between">
              <span className="text-lg font-bold text-ink">Total</span>
              <span className="font-display text-4xl font-extrabold tabular-nums text-ink [font-stretch:72%]">
                {price(cartTotal)}
              </span>
            </div>

            <button type="button" onClick={handleCheckout} className="btn-signal w-full text-lg">
              <WhatsAppGlyph className="h-6 w-6" />
              Enviar pedido por WhatsApp
            </button>
            <p className="mt-3 text-center text-sm text-ink-soft">
              Prepararemos tu pedido para que pases a recogerlo.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
