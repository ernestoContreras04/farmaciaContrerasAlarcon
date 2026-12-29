'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Dermofarmacia from '@/components/home/Dermofarmacia';
import HowItWorks from '@/components/home/HowItWorks';
import Picto from '@/components/ui/Picto';

// Tarjetas que se amplían. El id es también su ancla: /#dermofarmacia y /#pedido la abren.
const EXPANDABLE = [
  {
    id: 'dermofarmacia',
    icon: 'consejo',
    title: 'Asesoramiento dermofarmacéutico',
    text: 'Reserva un rato para resolver tus dudas sobre dermofarmacia y recibir orientación personalizada.',
    Detail: Dermofarmacia,
  },
  {
    id: 'pedido',
    icon: 'caja',
    title: 'Tu pedido, empaquetado en tres pasos',
    text: 'Sin registro y sin pagar en la web.',
    Detail: HowItWorks,
  },
];

const SERVICES = [
  { icon: 'glucosa', title: 'Glucosa y parámetros de salud', text: 'Medición de glucosa y control de parámetros básicos de salud.' },
  {
    icon: 'capsula',
    title: 'Suplementación y dietoterapia',
    text: 'Nos especializamos en ellas para abordar de manera integral las necesidades de cada paciente.',
  },
  { icon: 'pendiente', title: 'Perforación del lóbulo', text: 'Perforación estéril del lóbulo de la oreja.' },
  {
    icon: 'ojo',
    title: 'Soluciones oftalmológicas',
    text: 'Un gran portfolio para el cuidado de los ojos: somos la farmacia de referencia de la zona.',
  },
  { icon: 'idiomas', title: 'Varios idiomas', text: 'Te atendemos en varios idiomas.' },
];

export default function Services() {
  // Una sola tarjeta ampliada a la vez, como en el catálogo
  const [openId, setOpenId] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const toggle = (id: string) => {
    // Al cerrarse la otra tarjeta cambia la altura de encima: se compensa para que la pulsada no salte
    const top = () => listRef.current?.querySelector(`#${id}`)?.getBoundingClientRect().top ?? 0;
    const before = top();
    flushSync(() => setOpenId(cur => (cur === id ? null : id)));
    window.scrollBy({ top: top() - before, behavior: 'instant' });
  };

  // Layout effect: su listener va antes que el de CenterAnchors, que mide con la tarjeta ya abierta
  useLayoutEffect(() => {
    const openFrom = (hash: string) => {
      const card = EXPANDABLE.find(s => `#${s.id}` === hash);
      if (card) setOpenId(card.id);
    };
    const onHash = () => openFrom(window.location.hash);
    // <Link> navega con pushState, que no emite hashchange
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element && e.target.closest('a');
      if (e.defaultPrevented && link && link.pathname === window.location.pathname) openFrom(link.hash);
    };
    const frame = requestAnimationFrame(onHash);
    window.addEventListener('hashchange', onHash);
    document.addEventListener('click', onClick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', onHash);
      document.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <section id="servicios" aria-labelledby="servicios-title" className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[90rem] px-4 md:px-8">
        <h2
          id="servicios-title"
          className="text-[clamp(1.75rem,3.5vw,2.5rem)] normal-case leading-tight text-ink [font-stretch:normal]"
        >
          Servicios en la farmacia
        </h2>
        <p className="mt-3 max-w-[58ch] text-lg leading-relaxed text-ink-soft">
          Todo lo que necesitas bajo el mismo techo, con el trato cercano que nos define.
        </p>

        {/* Seis columnas en lg: 2 + 3 + 2 tarjetas; la ampliada ocupa dos tercios y las filas siguen cerrando */}
        <ul ref={listRef} className="mt-7 grid gap-4 [overflow-anchor:none] sm:grid-cols-2 md:mt-9 lg:grid-cols-6">
          {EXPANDABLE.map(({ id, icon, title, text, Detail }) => {
            const open = openId === id;
            const span = open ? 'lg:col-span-4' : openId ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <li key={id} id={id} className={`flex flex-col rounded-2xl bg-board sm:col-span-2 ${span}`}>
                <div className="relative grow p-5 md:p-6">
                  <div className="flex items-start justify-between gap-4 text-carton">
                    <Picto name={icon} className="h-8 w-8" />
                    <span aria-hidden="true" className="inline-flex items-center gap-1.5 font-bold">
                      {open ? 'Cerrar' : 'Ver detalle'}
                      <Picto name={open ? 'menos' : 'mas'} className="h-5 w-5" strokeWidth={2.25} />
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold normal-case leading-snug text-ink [font-stretch:normal]">
                    {/* El ::after hace pulsable toda la cabecera */}
                    <button
                      type="button"
                      onClick={() => toggle(id)}
                      aria-expanded={open}
                      aria-controls={`${id}-detalle`}
                      className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-2xl hover:text-carton focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-carton"
                    >
                      {title}
                    </button>
                  </h3>
                  <p className="mt-1.5 max-w-[58ch] text-ink-soft">{text}</p>
                </div>
                <div
                  id={`${id}-detalle`}
                  hidden={!open}
                  className="px-5 pb-5 motion-safe:animate-[fade_300ms_ease-out] md:px-6 md:pb-6"
                >
                  <Detail />
                </div>
              </li>
            );
          })}
          {SERVICES.map((s, i) => (
            <li
              key={s.title}
              className={`rounded-2xl bg-board p-5 last:sm:col-span-2 md:p-6 ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3 last:lg:col-span-3'}`}
            >
              <Picto name={s.icon} className="h-8 w-8 text-carton" />
              <h3 className="mt-3 text-xl font-bold normal-case leading-snug text-ink [font-stretch:normal]">
                {s.title}
              </h3>
              <p className="mt-1.5 text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
