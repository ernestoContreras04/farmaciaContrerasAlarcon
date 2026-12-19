'use client';

import { useEffect, useRef } from 'react';

// Moves the foil highlight with the pointer. Cheap: two custom properties, one rAF per frame.
export default function FoilPointer({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  // Safety net: if the load animation never ran (frozen or throttled timeline), settle on the final state.
  useEffect(() => {
    const t = window.setTimeout(() => ref.current?.setAttribute('data-settled', ''), 2600);
    return () => window.clearTimeout(t);
  }, []);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const el = ref.current;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${((clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty('--my', `${((clientY - r.top) / r.height) * 100}%`);
    });
  };

  return (
    <div ref={ref} onPointerMove={onMove} className={className}>
      {children}
    </div>
  );
}
