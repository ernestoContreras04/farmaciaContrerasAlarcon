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
    <FamilyRows items={items} quantities={quantities} n={4} onFamily={onFamily} openName={openName} onToggle={onToggle} />
  );
}
