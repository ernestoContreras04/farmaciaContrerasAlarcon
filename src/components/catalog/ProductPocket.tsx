'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { useCart, Product } from '@/context/CartContext';
import Picto from '@/components/ui/Picto';

const price = (n: number) => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });

const SHARDS = [
  [-58, -46, -160],
  [54, -52, 140],
  [-66, 18, 210],
  [62, 30, -120],
  [-10, -70, 90],
  [14, 66, -200],
];

export default function ProductPocket({ product, quantity, open, onToggle }: { product: Product; quantity: number; open: boolean; onToggle: () => void }) {
  const { addToCart } = useCart();
  const domeRef = useRef<HTMLDivElement>(null);
  const [popped, setPopped] = useState(false);
  const busy = useRef(false);

  const imageSrc = product.imagen.startsWith('http') || product.imagen.startsWith('/')
    ? product.imagen
    : `/${product.imagen}`;

  const announce = () => {
    const status = document.getElementById('cart-status');
    if (status) status.textContent = `${product.nombre} añadido a la cesta`;
  };

  const onAdd = () => {
    const dome = domeRef.current;
    const target = document.querySelector<HTMLElement>('[data-cart-target]');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !dome || !target || busy.current) {
      addToCart(product);
      announce();
      return;
    }
    busy.current = true;
    setPopped(true);

    // Foil burst
    dome.querySelectorAll<HTMLElement>('[data-shard]').forEach((s, i) => {
      const [dx, dy, rot] = SHARDS[i];
      s.animate(
        [
          { opacity: 1, transform: 'translate(-50%, -50%) scale(0.5)' },
          { opacity: 0, transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${rot}deg) scale(1)` },
        ],
        { duration: 560, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      );
    });

    // The product drops into the box in the header
    const img = dome.querySelector('img');
    const from = dome.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const ghost = document.createElement('div');
    ghost.setAttribute('aria-hidden', 'true');
    Object.assign(ghost.style, {
      position: 'fixed',
      left: `${from.left}px`,
      top: `${from.top}px`,
      width: `${from.width}px`,
      height: `${from.height}px`,
      zIndex: '90',
      pointerEvents: 'none',
      backgroundImage: img ? `url("${img.currentSrc || img.src}")` : 'none',
      backgroundSize: 'contain',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center',
      willChange: 'transform, opacity',
      mixBlendMode: 'multiply',
    });
    document.body.appendChild(ghost);
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const flight = ghost.animate(
      [
        { transform: 'translate(0, 0) scale(0.9)', opacity: 1 },
        { transform: `translate(${dx * 0.35}px, ${dy * 0.35 - 60}px) scale(0.6)`, opacity: 1, offset: 0.4 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.12)`, opacity: 0.4 },
      ],
      { duration: 720, easing: 'cubic-bezier(0.45, 0, 0.55, 1)' },
    );
    let landed = false;
    const land = () => {
      if (landed) return;
      landed = true;
      ghost.remove();
      addToCart(product);
      announce();
      window.setTimeout(() => {
        setPopped(false);
        busy.current = false;
      }, 650);
    };
    flight.finished.then(land, land);
    // The item must land even if the animation is throttled (background tab).
    window.setTimeout(land, 1000);
  };

  return (
    <li
      className={
        open
          // Open: photo beside the text, so the card keeps the height of a closed one and the grid never stretches out of square.
          ? 'pocket-cell relative col-span-2 grid gap-6 p-4 sm:grid-cols-[minmax(0,24rem)_1fr] sm:gap-8 sm:p-6'
          : 'pocket-cell relative grid grid-cols-[7.5rem_1fr] gap-4 p-4 sm:flex sm:flex-col sm:gap-0 sm:p-5'
      }
    >
      <div ref={domeRef} className="relative">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-label={open ? `Reducir ${product.nombre}` : `Ampliar ${product.nombre} y ver su descripción`}
          className="block w-full cursor-pointer rounded-[30px]"
        >
          <div
            className={`pocket relative aspect-square overflow-hidden rounded-[30px] transition-[background,box-shadow] duration-300 ${
              popped ? 'pocket-empty' : ''
            }`}
          >
            {product.imagen ? (
              <Image
                src={imageSrc}
                alt=""
                fill
                sizes="(min-width: 1280px) 22vw, (min-width: 640px) 30vw, 120px"
                unoptimized
                className={`object-contain p-3 mix-blend-multiply transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-5 ${
                  popped ? 'scale-50 opacity-0' : 'scale-100 opacity-100'
                }`}
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center text-carton">
                <Picto name="capsula" className="h-12 w-12" />
              </span>
            )}
          </div>
        </button>
        {SHARDS.map((_, i) => (
          <span
            key={i}
            data-shard
            aria-hidden="true"
            className="foil pointer-events-none absolute left-1/2 top-1/2 h-4 w-4 opacity-0 [clip-path:polygon(0_0,100%_30%,40%_100%)]"
          />
        ))}
        {quantity > 0 && (
          <span className="absolute right-1.5 top-1.5 flex h-8 min-w-8 items-center justify-center gap-1 rounded-full bg-carton px-2 text-sm font-bold tabular-nums text-white">
            <Picto name="check" className="h-4 w-4" strokeWidth={2.5} />
            {quantity}
            <span className="sr-only">en tu cesta</span>
          </span>
        )}
      </div>

      <div className={`flex min-w-0 flex-grow flex-col ${open ? '' : 'sm:mt-4'}`}>
        <h3 className="font-sans text-[1.0625rem] font-bold normal-case leading-snug tracking-normal text-ink [font-stretch:100%]">
          {product.nombre}
        </h3>
        {product.marca && <p className="text-base text-ink-soft">{product.marca}</p>}
        {open && (
          <p className="mt-1 text-base leading-snug text-ink-soft">{product.descripcion}</p>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-4">
          <span className="font-display text-[2rem] font-extrabold leading-none tabular-nums text-ink [font-stretch:72%]">
            {price(product.precio)}
          </span>
          <button
            type="button"
            onClick={onAdd}
            aria-label={`Añadir ${product.nombre} a la cesta`}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-4 font-bold text-white transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-carton active:translate-y-px"
          >
            <Picto name={popped ? 'check' : 'mas'} className="h-5 w-5" strokeWidth={2.25} />
            {popped ? 'Añadido' : 'Añadir'}
          </button>
        </div>
      </div>
    </li>
  );
}
