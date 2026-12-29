'use client';

import { useState } from 'react';
import Picto, { WhatsAppGlyph } from '@/components/ui/Picto';

const STEPS = [
  ['1', 'Elige', 'Busca por nombre, marca o categoría y añade a la cesta.'],
  ['2', 'Empaquetamos', 'Confirmas la cesta en la web y preparamos tu pedido.'],
  ['3', 'Recoge', 'Pasa por Sta. Cruz de Marcenado, 30, a dos pasos del metro Argüelles.'],
];

// How to order, opening hours and WhatsApp. Below md only the three step names show until it is opened,
// so the categories stay on the first screen.
export default function OrderSteps() {
  const [open, setOpen] = useState(false);
  const detail = open ? '' : 'max-md:hidden';

  return (
    <section
      aria-labelledby="como-pedir"
      className="relative mb-6 flex flex-wrap items-center justify-between gap-x-2 rounded-[24px] border-2 border-ink/15 bg-white px-4 py-3 md:mb-8 md:px-6 md:py-5"
    >
      <h2 id="como-pedir" className="flex-1 text-lg text-carton md:flex-none md:text-[1.75rem]">
        Pide online, recoge en la farmacia
      </h2>
      {/* ::after makes the whole card tappable */}
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-controls="como-pedir-pasos"
        aria-label={open ? 'Cerrar la explicación de cómo pedir' : 'Ver la explicación de cómo pedir'}
        className="flex h-11 w-6 cursor-pointer items-center justify-end text-carton after:absolute after:inset-0 after:rounded-[22px] focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-carton md:hidden"
      >
        <Picto name={open ? 'menos' : 'mas'} className="h-6 w-6" strokeWidth={2.25} />
      </button>

      <ol
        id="como-pedir-pasos"
        className={`w-full md:mt-4 md:grid md:grid-cols-3 md:gap-6 xl:order-last ${
          open ? 'mt-2 grid gap-4' : 'flex flex-wrap justify-between gap-x-2 gap-y-1'
        }`}
      >
        {STEPS.map(([n, title, text]) => (
          <li key={n} className={`flex md:items-start md:gap-3 ${open ? 'items-start gap-3' : 'items-center gap-1.5'}`}>
            <span className="stamp text-2xl leading-none text-carton md:text-3xl md:leading-none" aria-hidden="true">
              {n}
            </span>
            <div>
              <h3 className="text-lg leading-none text-ink md:text-2xl md:leading-none">
                <span className="sr-only">Paso {n}: </span>
                {title}
              </h3>
              <p className={`mt-1 leading-snug text-ink-soft ${detail}`}>{text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div
        className={`mt-4 flex w-full flex-wrap items-center justify-between gap-x-2 border-t-2 border-dashed border-ink/20 pt-2 xl:mt-0 xl:w-auto xl:gap-x-6 xl:border-0 xl:pt-0 ${detail}`}
      >
        <p className="text-ink">
          <span className="font-bold">Horario:</span> lunes a viernes, 9:00–21:00 · sábado, 9:30–14:00
        </p>
        <a
          href="https://wa.me/34636363611"
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 inline-flex min-h-11 items-center gap-2 font-bold text-carton underline decoration-2 underline-offset-4"
        >
          <WhatsAppGlyph className="h-5 w-5" />
          Escríbenos por WhatsApp
        </a>
      </div>
    </section>
  );
}
