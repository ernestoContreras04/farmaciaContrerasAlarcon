'use client';

import { Product } from '@/context/CartContext';
import ProductPocket from '@/components/catalog/ProductPocket';
import { FAMILY_ORDER } from '@/lib/taxonomy';

export type Item = Product & { brandKey: string; familia: string; sub: string };

const GRID = 'foil foil-soft sheet-grid grid grid-cols-2 overflow-hidden rounded-[32px] md:grid-cols-4';

// n products spread over the subcategories (round robin), so a row shows range, not one subcategory.
function spread(list: Item[], n: number) {
  const groups = new Map<string, Item[]>();
  for (const p of list) groups.set(p.sub, [...(groups.get(p.sub) ?? []), p]);
  const out: Item[] = [];
  for (let round = 0; out.length < n && out.length < list.length; round++) {
    for (const g of groups.values()) if (g[round] && out.length < n) out.push(g[round]);
  }
  return out;
}

interface OpenState {
  openName: string | null;
  onToggle: (name: string) => void;
}

function Products({ list, quantities, openName, onToggle }: { list: Item[]; quantities: Map<string, number> } & OpenState) {
  return (
    <ul className={GRID}>
      {list.map((p, i) => (
        <ProductPocket
          key={`${p.nombre}-${i}`}
          product={p}
          quantity={quantities.get(p.nombre) ?? 0}
          open={openName === p.nombre}
          onToggle={() => onToggle(p.nombre)}
        />
      ))}
    </ul>
  );
}

// One block per family: a few products and a "see all" link.
function FamilyRows({ items, quantities, n, onFamily, openName, onToggle }: { items: Item[]; quantities: Map<string, number>; n: number; onFamily: (family: string) => void } & OpenState) {
  return (
    <div className="mt-14 space-y-12">
      {FAMILY_ORDER.map(fam => {
        const own = items.filter(p => p.familia === fam);
        if (!own.length) return null;
        return (
          <section key={fam} aria-label={fam}>
            <div className="mb-4 flex items-end justify-between gap-4 border-b-2 border-ink pb-2">
              <h2 className="text-[clamp(1.5rem,2.6vw,2.25rem)] text-ink">{fam}</h2>
              <button type="button" onClick={() => onFamily(fam)} className="link-draw min-h-11 shrink-0 font-bold text-carton">
                Ver todo ({own.length}) →
              </button>
            </div>
            <Products list={spread(own, n)} quantities={quantities} openName={openName} onToggle={onToggle} />
          </section>
        );
      })}
    </div>
  );
}

// E: how to order, opening hours and WhatsApp.
function OrderSteps() {
  const steps = [
    ['1', 'Elige', 'Busca por nombre, marca o categoría y añade a la cesta.'],
    ['2', 'Empaquetamos', 'Confirmas la cesta en la web y preparamos tu pedido.'],
    ['3', 'Recoge', 'Pasa por Sta. Cruz de Marcenado, 30, a dos pasos del metro Argüelles.'],
  ];
  return (
    <section aria-labelledby="como-pedir" className="mt-16 rounded-[32px] border-2 border-ink/15 bg-white p-6 md:p-8">
      <h2 id="como-pedir" className="text-[clamp(1.75rem,3vw,2.5rem)] text-carton">
        Pide online, recoge en la farmacia
      </h2>
      <ol className="mt-6 grid gap-6 md:grid-cols-3">
        {steps.map(([n, title, text]) => (
          <li key={n} className="flex gap-4">
            <span className="stamp text-4xl text-carton" aria-hidden="true">{n}</span>
            <div>
              <h3 className="text-2xl text-ink">
                <span className="sr-only">Paso {n}: </span>
                {title}
              </h3>
              <p className="mt-1 text-ink-soft">{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-col gap-4 border-t-2 border-dashed border-ink/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-ink">
          <span className="font-bold">Horario:</span> lunes a viernes, 9:00–21:00 · sábado, 9:30–14:00
        </p>
        <a href="https://wa.me/34636363611" target="_blank" rel="noopener noreferrer" className="btn-signal">
          Escríbenos por WhatsApp
        </a>
      </div>
    </section>
  );
}

export default function HubExtras({
  items,
  quantities,
  onFamily,
  openName,
  onToggle,
}: {
  items: Item[];
  quantities: Map<string, number>;
  onFamily: (family: string) => void;
} & OpenState) {
  return (
    <>
      <FamilyRows items={items} quantities={quantities} n={4} onFamily={onFamily} openName={openName} onToggle={onToggle} />
      <OrderSteps />
    </>
  );
}
