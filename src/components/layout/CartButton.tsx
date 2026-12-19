'use client';

import { useEffect, useRef } from 'react';
import { useCart } from '@/context/CartContext';
import Picto from '@/components/ui/Picto';

export default function CartButton() {
  const { cartCount, setIsCartOpen } = useCart();
  const boxRef = useRef<HTMLSpanElement>(null);
  const prev = useRef(cartCount);

  // The box takes the hit when something lands in it.
  useEffect(() => {
    const grew = cartCount > prev.current;
    prev.current = cartCount;
    if (!grew || !boxRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    boxRef.current.animate(
      [
        { transform: 'translateY(0) scale(1)' },
        { transform: 'translateY(3px) scale(1.12, 0.9)', offset: 0.3 },
        { transform: 'translateY(-2px) scale(0.97, 1.04)', offset: 0.65 },
        { transform: 'translateY(0) scale(1)' },
      ],
      { duration: 460, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
  }, [cartCount]);

  return (
    <>
    <span id="cart-status" role="status" aria-live="polite" className="sr-only" />
    <button
      type="button"
      data-cart-target
      onClick={() => setIsCartOpen(true)}
      aria-label={`Abrir la cesta, ${cartCount} ${cartCount === 1 ? 'producto' : 'productos'}`}
      className="relative flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
    >
      <span ref={boxRef} className="inline-flex">
        <Picto name="caja" className="h-7 w-7" />
      </span>
      <span
        aria-hidden="true"
        className={`absolute -right-0.5 -top-0.5 flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-[0.8rem] font-bold tabular-nums transition-colors ${
          cartCount > 0 ? 'bg-signal text-ink' : 'bg-carton-deep text-mint'
        }`}
      >
        {cartCount}
      </span>
    </button>
    </>
  );
}
