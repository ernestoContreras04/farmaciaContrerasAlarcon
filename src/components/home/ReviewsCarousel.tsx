'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Picto from '@/components/ui/Picto';

type Review = { name: string; when: string; avatar: string; text: string };

// shortcut: por debajo de esta longitud el texto cabe en 4 líneas; medir el alto real si cambia el ancho de las tarjetas
const FITS = 120;

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-full w-full">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

function Card({ name, when, avatar, text }: Review) {
  const [open, setOpen] = useState(false);
  return (
    <li className="flex shrink-0 basis-full snap-start pt-8 sm:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2rem)/3)]">
      <figure className="flex w-full flex-col items-center rounded-2xl bg-board px-6 pb-4 text-center">
        <div className="relative -mt-8 h-16 w-16">
          <Image src={avatar} alt="" width={64} height={64} className="rounded-full" />
          <span className="absolute -bottom-0.5 -right-1 h-7 w-7 rounded-full bg-white p-1">
            <GoogleG />
          </span>
        </div>
        <figcaption className="mt-3 leading-snug">
          <span className="block font-bold text-ink">{name}</span>
          <span className="text-base text-ink-soft">{when}</span>
        </figcaption>
        <p className="mt-2 flex items-center gap-1.5">
          <span role="img" aria-label="5 de 5 estrellas" className="flex text-[#fbbc04]">
            {Array.from({ length: 5 }, (_, i) => (
              <svg key={i} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
                <path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3l-5.3-5 7.2-.9z" />
              </svg>
            ))}
          </span>
          <span title="Reseña publicada en Google" className="rounded-full bg-[#1a73e8] p-0.5 text-white">
            <Picto name="check" className="h-3 w-3" strokeWidth={3.5} />
            <span className="sr-only">Reseña publicada en Google</span>
          </span>
        </p>
        <blockquote className={`mt-2 leading-relaxed text-ink ${open ? '' : 'line-clamp-4'}`}>{text}</blockquote>
        {text.length > FITS && (
          <button
            type="button"
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
            aria-label={`${open ? 'Leer menos' : 'Leer más'} de la reseña de ${name}`}
            className="mt-auto min-h-11 cursor-pointer px-3 text-base text-ink-soft hover:text-carton hover:underline"
          >
            {open ? 'Leer menos' : 'Leer más'}
          </button>
        )}
      </figure>
    </li>
  );
}

const ARROW =
  'flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ink/10 bg-white text-ink shadow-md transition-colors hover:bg-mint md:absolute md:top-1/2 md:-translate-y-1/2';

export default function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  const listRef = useRef<HTMLUListElement>(null);

  // Avanza una tarjeta; en los extremos da la vuelta
  const move = (dir: 1 | -1) => {
    const list = listRef.current;
    if (!list) return;
    const [a, b] = Array.from(list.children, c => (c as HTMLElement).offsetLeft);
    const end = list.scrollWidth - list.clientWidth;
    const atEdge = dir === 1 ? list.scrollLeft >= end - 4 : list.scrollLeft <= 4;
    list.scrollTo({ left: atEdge ? (dir === 1 ? 0 : end) : list.scrollLeft + dir * (b - a) });
  };

  return (
    <div className="relative mt-8">
      <ul
        ref={listRef}
        className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] motion-safe:scroll-smooth"
      >
        {reviews.map(r => (
          <Card key={r.name} {...r} />
        ))}
      </ul>
      <div className="mt-5 flex justify-center gap-3 md:contents">
        <button type="button" onClick={() => move(-1)} aria-label="Reseña anterior" className={`${ARROW} md:-left-5`}>
          <Picto name="chevron" className="h-5 w-5 rotate-180" strokeWidth={2.25} />
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Reseña siguiente" className={`${ARROW} md:-right-5`}>
          <Picto name="chevron" className="h-5 w-5" strokeWidth={2.25} />
        </button>
      </div>
    </div>
  );
}
