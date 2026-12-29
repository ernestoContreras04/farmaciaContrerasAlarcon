'use client';

import { useLayoutEffect } from 'react';

const IDS = ['servicios', 'nosotros', 'contacto'];

// Centra estas secciones bajo el navbar al llegar por su enlace. Solo ajusta scroll-margin-top,
// así el salto lo siguen haciendo el navegador y Next (hash, atrás/adelante, movimiento reducido).
export default function CenterAnchors() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector('header');
    const sections = IDS.map(id => document.getElementById(id)).filter(el => el !== null);
    if (!header) return;

    const scrollPadding = () => parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const hashSection = () => sections.find(el => `#${el.id}` === window.location.hash);

    const update = () => {
      const headerHeight = header.getBoundingClientRect().height;
      for (const section of sections) {
        const free = root.clientHeight - headerHeight - section.getBoundingClientRect().height;
        // Si la sección no cabe, su inicio queda 1px bajo el navbar para que no asome la anterior
        section.style.scrollMarginTop = `${headerHeight + Math.max(-1, free / 2) - scrollPadding()}px`;
      }
    };

    // Carga directa con hash: el navegador puede saltar antes de que exista el margen. Se recoloca solo si
    // aterrizó justo en ese punto, para no pisar una posición restaurada ni el scroll del usuario.
    const fixInitialLanding = () => {
      const section = hashSection();
      if (section && Math.abs(section.getBoundingClientRect().top - scrollPadding()) < 2) section.scrollIntoView();
    };

    // Next no vuelve a hacer scroll si el enlace pulsado ya es la URL actual
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element && e.target.closest('a');
      if (e.defaultPrevented && link && link.hash && link.href === window.location.href) {
        document.getElementById(link.hash.slice(1))?.scrollIntoView();
      }
    };

    update();
    fixInitialLanding();

    const observer = new ResizeObserver(update);
    [header, ...sections].forEach(el => observer.observe(el));
    window.addEventListener('resize', update);
    document.addEventListener('scrollend', fixInitialLanding, { once: true });
    document.addEventListener('click', onClick);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
      document.removeEventListener('scrollend', fixInitialLanding);
      document.removeEventListener('click', onClick);
    };
  }, []);

  return null;
}
