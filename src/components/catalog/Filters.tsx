'use client';

import { useState } from 'react';

export interface FacetOption {
  key: string;
  label: string;
  count: number;
}

interface Props {
  brands: FacetOption[];
  families: FacetOption[];
  subs: FacetOption[];
  selectedBrands: string[];
  selectedFamily: string | null;
  selectedSub: string | null;
  totalCount: number;
  onToggleBrand: (key: string) => void;
  onSelectFamily: (key: string | null) => void;
  onSelectSub: (key: string | null) => void;
  onClear: () => void;
}

const row = 'flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-2 text-ink hover:bg-board-2';

// Shop-style facets: family -> subcategory, plus brand. Counts always reflect the other facets,
// so picking a family narrows the brands to those sold in it, and ticking a brand narrows the families.
export default function Filters({
  brands,
  families,
  subs,
  selectedBrands,
  selectedFamily,
  selectedSub,
  totalCount,
  onToggleBrand,
  onSelectFamily,
  onSelectSub,
  onClear,
}: Props) {
  const [open, setOpen] = useState(false);
  const active = selectedBrands.length + (selectedFamily ? 1 : 0) + (selectedSub ? 1 : 0);
  const scope = selectedSub ?? selectedFamily;

  return (
    <aside aria-label="Filtros del catálogo" className="lg:sticky lg:top-24 lg:self-start">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="filtros"
        onClick={() => setOpen(o => !o)}
        className="btn-signal btn-sm w-full lg:hidden"
      >
        {open ? 'Ocultar filtros' : `Filtrar por marca y tipo${active ? ` (${active})` : ''}`}
      </button>

      <div id="filtros" className={`${open ? 'mt-4 block' : 'hidden'} lg:mt-0 lg:block`}>
        <div className="flex items-center justify-between border-b-2 border-ink pb-2">
          <h2 className="stamp text-[1.15rem] text-carton">Filtrar por</h2>
          {active > 0 && (
            <button type="button" onClick={onClear} className="link-draw min-h-11 font-bold text-carton">
              Quitar filtros
            </button>
          )}
        </div>

        <fieldset className="mt-4">
          <legend className="font-bold text-ink">{scope ? `Marca en ${scope}` : 'Marca'}</legend>
          <ul className="mt-1">
            {brands.map(b => (
              <li key={b.key}>
                <label className={row}>
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(b.key)}
                    onChange={() => onToggleBrand(b.key)}
                    className="h-5 w-5 accent-carton"
                  />
                  <span className="flex-1">{b.label}</span>
                  <span className="text-sm text-ink-soft">({b.count})</span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="font-bold text-ink">Tipo de producto</legend>
          <ul className="mt-1">
            <li>
              <label className={row}>
                <input
                  type="radio"
                  name="familia"
                  checked={!selectedFamily}
                  onChange={() => onSelectFamily(null)}
                  className="h-5 w-5 accent-carton"
                />
                <span className="flex-1">Todo el catálogo</span>
                <span className="text-sm text-ink-soft">({totalCount})</span>
              </label>
            </li>
            {families.map(f => (
              <li key={f.key}>
                <label className={row}>
                  <input
                    type="radio"
                    name="familia"
                    checked={selectedFamily === f.key}
                    onChange={() => onSelectFamily(f.key)}
                    className="h-5 w-5 accent-carton"
                  />
                  <span className="flex-1 font-bold">{f.label}</span>
                  <span className="text-sm text-ink-soft">({f.count})</span>
                </label>

                {selectedFamily === f.key && subs.length > 1 && (
                  <ul className="mb-2 ml-5 border-l-2 border-dashed border-ink/25 pl-3">
                    <li>
                      <label className={row}>
                        <input
                          type="radio"
                          name="subcategoria"
                          checked={!selectedSub}
                          onChange={() => onSelectSub(null)}
                          className="h-5 w-5 accent-carton"
                        />
                        <span className="flex-1">Todas</span>
                      </label>
                    </li>
                    {subs.map(s => (
                      <li key={s.key}>
                        <label className={row}>
                          <input
                            type="radio"
                            name="subcategoria"
                            checked={selectedSub === s.key}
                            onChange={() => onSelectSub(s.key)}
                            className="h-5 w-5 accent-carton"
                          />
                          <span className="flex-1">{s.label}</span>
                          <span className="text-sm text-ink-soft">({s.count})</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </fieldset>
      </div>
    </aside>
  );
}
