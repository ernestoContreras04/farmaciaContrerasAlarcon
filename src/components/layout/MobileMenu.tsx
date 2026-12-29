'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Picto from '@/components/ui/Picto';
import { NAV_LINKS } from './nav';


export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        className="flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
      >
        <Picto name={open ? 'cerrar' : 'menu'} className="h-7 w-7" strokeWidth={2} />
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Principal"
          className="menu-panel carton-deep absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b md:max-h-[calc(100dvh-4.5rem)] border-white/10"
        >
          <ul className="mx-auto max-w-[90rem] px-4 py-3 md:px-8">
            {NAV_LINKS.map(link => (
              <li key={link.href} className="border-b border-dashed border-white/20 last:border-0">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center justify-between font-display text-2xl font-extrabold uppercase [font-stretch:72%]"
                >
                  {link.label}
                  <Picto name="flecha" className="h-5 w-5 text-mint" />
                </Link>
              </li>
            ))}
            <li>
              <a
                href="tel:+34915597857"
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center justify-between font-display text-2xl font-extrabold uppercase [font-stretch:72%]"
              >
                915 59 78 57
                <Picto name="telefono" className="h-6 w-6 text-mint" />
              </a>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
