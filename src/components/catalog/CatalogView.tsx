'use client';

import { useEffect, useState, useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCart, Product } from '@/context/CartContext';
import ProductPocket from '@/components/catalog/ProductPocket';
import CategoryHub from '@/components/catalog/CategoryHub';
import HubExtras, { Item } from '@/components/catalog/HubExtras';
import OrderSteps from '@/components/catalog/OrderSteps';
import Picto from '@/components/ui/Picto';
import Filters, { FacetOption } from '@/components/catalog/Filters';
import { classify, facetKey, facetLabel, fold, slug, FAMILY_ORDER } from '@/lib/taxonomy';


const matches = (p: Item, q: string, brands: string[], fam: string | null, sub: string | null) =>
  (!q || [p.nombre, p.descripcion, p.marca, p.categoria, p.familia, p.sub].some(f => fold(f || '').includes(q))) &&
  (!fam || p.familia === fam) &&
  (!sub || p.sub === sub) &&
  (!brands.length || brands.includes(p.brandKey));

type FacetField = 'brandKey' | 'familia' | 'sub';

const toOptions = (items: Item[], field: FacetField, keep: string[], order?: string[]): FacetOption[] => {
  const map = new Map<string, FacetOption>();
  for (const p of items) {
    const k = p[field];
    if (!k) continue;
    const o = map.get(k);
    if (o) o.count++;
    else map.set(k, { key: k, label: field === 'brandKey' ? facetLabel(p.marca) : k, count: 1 });
  }
  for (const k of keep) if (!map.has(k)) map.set(k, { key: k, label: k, count: 0 });
  const rank = (o: FacetOption) => (order ? order.indexOf(o.key) : 0);
  return [...map.values()].sort((a, b) => rank(a) - rank(b) || a.label.localeCompare(b.label, 'es'));
};

const byName = (a: Item, b: Item) => a.nombre.localeCompare(b.nombre, 'es');
const SORTS: Record<string, { label: string; fn: (a: Item, b: Item) => number }> = {
  orden: {
    label: 'Por categoría y marca',
    fn: (a, b) =>
      FAMILY_ORDER.indexOf(a.familia) - FAMILY_ORDER.indexOf(b.familia) ||
      a.sub.localeCompare(b.sub, 'es') ||
      a.marca.localeCompare(b.marca, 'es') ||
      byName(a, b),
  },
  nombre: { label: 'Nombre (A-Z)', fn: byName },
  'precio-asc': { label: 'Precio: de menor a mayor', fn: (a, b) => a.precio - b.precio || byName(a, b) },
  'precio-desc': { label: 'Precio: de mayor a menor', fn: (a, b) => b.precio - a.precio || byName(a, b) },
};

export default function CatalogView() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  // Only one product card expanded at a time, across the whole list.
  const [openName, setOpenName] = useState<string | null>(null);
  const toggleOpen = (name: string) => setOpenName(cur => (cur === name ? null : name));

  // Category, brand, sort and "see all" live in the URL, so a category can be linked and "back" works.
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const familySlug = params.get('familia');
  const subSlug = params.get('sub');
  const selectedBrands = useMemo(() => params.get('marca')?.split(',').filter(Boolean) ?? [], [params]);
  const sortKey = SORTS[params.get('orden') ?? ''] ? (params.get('orden') as string) : 'orden';
  const showAll = params.get('todo') === '1';

  const { cart, cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch('/api/products');
        if (!response.ok) {
          throw new Error('Error fetching products');
        }
        const data = await response.json();
        setProducts(data.productos || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const items = useMemo<Item[]>(
    () =>
      products.map(p => {
        const { familia, sub } = classify(p);
        return { ...p, brandKey: facetKey(p.marca || ''), familia, sub };
      }),
    [products],
  );
  const q = fold(searchQuery.trim());

  const selectedFamily = familySlug ? (items.find(p => slug(p.familia) === familySlug)?.familia ?? null) : null;
  const selectedSub = subSlug && selectedFamily ? (items.find(p => p.familia === selectedFamily && slug(p.sub) === subSlug)?.sub ?? null) : null;

  const go = (patch: Record<string, string | null>, push = true) => {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    const qs = next.toString();
    router[push ? 'push' : 'replace'](qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };
  const brandsParam = (list: string[]) => (list.length ? list.join(',') : null);

  // Each facet is counted against the others: brands inside the chosen category, categories for the chosen brands.
  const brandOptions = useMemo(
    () => toOptions(items.filter(p => matches(p, q, [], selectedFamily, selectedSub)), 'brandKey', selectedBrands),
    [items, q, selectedFamily, selectedSub, selectedBrands],
  );
  const familyOptions = useMemo(
    () => toOptions(items.filter(p => matches(p, q, selectedBrands, null, null)), 'familia', selectedFamily ? [selectedFamily] : [], FAMILY_ORDER),
    [items, q, selectedBrands, selectedFamily],
  );
  const subOptions = useMemo(
    () => (selectedFamily ? toOptions(items.filter(p => matches(p, q, selectedBrands, selectedFamily, null)), 'sub', selectedSub ? [selectedSub] : []) : []),
    [items, q, selectedBrands, selectedFamily, selectedSub],
  );

  const selectFamily = (fam: string | null) => {
    // Drop brands that are not sold in the new category.
    const kept = selectedBrands.filter(b => items.some(p => matches(p, q, [b], fam, null)));
    go({ familia: fam && slug(fam), sub: null, marca: brandsParam(kept), todo: null });
  };
  const selectSub = (sub: string | null) => {
    const kept = selectedBrands.filter(b => items.some(p => matches(p, q, [b], selectedFamily, sub)));
    go({ sub: sub && slug(sub), marca: brandsParam(kept) });
  };
  const toggleBrand = (key: string) => {
    const next = selectedBrands.includes(key) ? selectedBrands.filter(b => b !== key) : [...selectedBrands, key];
    go({
      marca: brandsParam(next),
      sub: selectedSub && !items.some(p => matches(p, q, next, selectedFamily, selectedSub)) ? null : subSlug,
      familia: selectedFamily && !items.some(p => matches(p, q, next, selectedFamily, null)) ? null : familySlug,
    });
  };

  const quantities = useMemo(() => new Map(cart.map(i => [i.nombre, i.quantity])), [cart]);

  const filteredProducts = useMemo(
    () => items.filter(p => matches(p, q, selectedBrands, selectedFamily, selectedSub)).sort(SORTS[sortKey].fn),
    [items, q, selectedBrands, selectedFamily, selectedSub, sortKey],
  );

  const backToHub = () => {
    setSearchQuery('');
    router.push(pathname, { scroll: false });
  };
  const clearFilters = () => {
    setSearchQuery('');
    go({ familia: null, sub: null, marca: null, todo: null });
  };
  const filtersOn = Boolean(searchQuery || selectedFamily || selectedSub || selectedBrands.length);

  // Per family: its three biggest subcategories and up to four real product photos for the tile collage,
  // taken from different subcategories and brands so the tile shows range, not one product.
  const hubFamilies = useMemo(
    () =>
      toOptions(items, 'familia', [], FAMILY_ORDER).map(f => {
        const own = items.filter(p => p.familia === f.key);
        const subs = toOptions(own.filter(p => p.sub !== 'Otras presentaciones'), 'sub', [])
          .sort((a, b) => b.count - a.count)
          .slice(0, 3)
          .map(o => ({ ...o, key: slug(o.label) }));
        const withImage = own.filter(p => p.imagen);
        const picked: Item[] = [];
        for (const pool of [subs.map(s => withImage.filter(p => slug(p.sub) === s.key)), [withImage]]) {
          for (const group of pool) {
            const pick = group.find(p => !picked.includes(p) && !picked.some(x => x.brandKey === p.brandKey));
            if (pick && picked.length < 4) picked.push(pick);
          }
        }
        for (const p of withImage) {
          if (picked.length >= 4) break;
          if (!picked.includes(p) && !picked.some(x => x.imagen === p.imagen)) picked.push(p);
        }
        return { ...f, subs, images: picked.map(p => p.imagen) };
      }),
    [items],
  );
  const hubBrands = useMemo(() => toOptions(items, 'brandKey', []), [items]);

  const unresolvedUrl = Boolean((familySlug && !selectedFamily) || (selectedBrands.length && loading));
  // The hub is the landing: also while loading, so the list never flashes before the categories appear.
  const showHub = !error && !searchQuery && !familySlug && !subSlug && !selectedBrands.length && !showAll;

  const listing = (
        <div className="mx-auto max-w-[90rem] px-4 py-8 md:px-8 md:py-10 lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-10">
          <Filters
            brands={brandOptions}
            families={familyOptions}
            subs={subOptions}
            selectedBrands={selectedBrands}
            selectedFamily={selectedFamily}
            selectedSub={selectedSub}
            totalCount={items.filter(p => matches(p, q, selectedBrands, null, null)).length}
            onToggleBrand={toggleBrand}
            onSelectFamily={selectFamily}
            onSelectSub={selectSub}
            onClear={clearFilters}
          />

          <div className="mt-8 lg:mt-0">
            <nav aria-label="Ruta" className="mb-3 flex flex-wrap items-center gap-2 text-ink-soft">
              <button type="button" onClick={backToHub} className="link-draw min-h-11 font-bold text-carton">
                Categorías
              </button>
              {selectedFamily && (
                <>
                  <span aria-hidden="true">/</span>
                  <span className={selectedSub ? '' : 'font-bold text-ink'}>{selectedFamily}</span>
                </>
              )}
              {selectedSub && (
                <>
                  <span aria-hidden="true">/</span>
                  <span className="font-bold text-ink">{selectedSub}</span>
                </>
              )}
            </nav>

            {selectedFamily && subOptions.length > 1 && (
              <ul className="mb-4 flex flex-wrap gap-2" aria-label="Subcategorías">
                <li>
                  <button type="button" aria-pressed={!selectedSub} onClick={() => selectSub(null)} className="chip">
                    Todas
                  </button>
                </li>
                {subOptions.map(s => (
                  <li key={s.key}>
                    <button type="button" aria-pressed={selectedSub === s.key} onClick={() => selectSub(s.key)} className="chip">
                      {s.label} ({s.count})
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-3">
              <p className="stamp text-[1.05rem] text-carton" aria-live="polite">
                {loading ? 'Cargando…' : `${filteredProducts.length} ${filteredProducts.length === 1 ? 'producto' : 'productos'}`}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <label className="flex items-center gap-2 text-sm font-bold text-ink">
                  Ordenar por
                  <select
                    value={sortKey}
                    onChange={e => go({ orden: e.target.value === 'orden' ? null : e.target.value }, false)}
                    className="min-h-11 rounded-xl border-2 border-ink/20 bg-white px-3 font-normal text-ink"
                  >
                    {Object.entries(SORTS).map(([k, s]) => (
                      <option key={k} value={k}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </label>
                {filtersOn && (
                  <button type="button" onClick={clearFilters} className="link-draw min-h-11 font-bold text-carton">
                    Quitar filtros
                  </button>
                )}
                {cartCount > 0 && (
                  <button type="button" onClick={() => setIsCartOpen(true)} className="btn-signal btn-sm">
                    Ver mi cesta ({cartCount})
                  </button>
                )}
              </div>
            </div>

            {/* The blister sheet */}
            <div className="mt-6">
              {(loading || unresolvedUrl) && !error && (
                <ul aria-hidden="true" className="foil foil-soft sheet-grid grid overflow-hidden rounded-[32px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                  {Array.from({ length: 8 }, (_, i) => (
                    <li key={i} className="pocket-cell p-5">
                      <div className="pocket pocket-empty aspect-square rounded-[30px] motion-safe:animate-pulse" />
                      <div className="mt-4 h-4 w-1/3 rounded bg-ink/10" />
                      <div className="mt-2 h-5 w-4/5 rounded bg-ink/10" />
                    </li>
                  ))}
                </ul>
              )}

              {error && (
                <div role="alert" className="rounded-2xl border-2 border-alert bg-white p-6 text-ink">
                  <p className="font-bold text-alert">No hemos podido cargar el catálogo.</p>
                  <p className="mt-1">
                    Recarga la página o pídenos lo que necesites por WhatsApp al{' '}
                    <a href="https://wa.me/34636363611" className="font-bold text-carton underline">
                      +34 636 363 611
                    </a>
                    .
                  </p>
                </div>
              )}

              {!loading && !error && filteredProducts.length === 0 && (
                <div className="flex flex-col items-center rounded-[32px] border-2 border-dashed border-ink/20 px-6 py-16 text-center">
                  <span className="pocket pocket-empty pocket-round flex h-24 w-24 items-center justify-center text-carton">
                    <Picto name="buscar" className="h-10 w-10" />
                  </span>
                  <h2 className="mt-6 text-4xl text-ink">No hay productos con esos filtros</h2>
                  <p className="mt-2 max-w-[44ch] text-ink-soft">
                    Prueba con otra búsqueda o pregúntanos por WhatsApp: puede que lo tengamos en la farmacia.
                  </p>
                  <button type="button" onClick={clearFilters} className="btn-signal mt-7">
                    Quitar filtros
                  </button>
                </div>
              )}

              {!loading && !error && !unresolvedUrl && filteredProducts.length > 0 && (
                <>
                  <h2 className="sr-only">Productos</h2>
                  <ul className="foil foil-soft sheet-grid grid overflow-hidden rounded-[32px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                    {filteredProducts.map((product, index) => (
                      <ProductPocket
                        key={`${product.nombre}-${index}`}
                        product={product}
                        quantity={quantities.get(product.nombre) ?? 0}
                        open={openName === product.nombre}
                        onToggle={() => toggleOpen(product.nombre)}
                      />
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
  );

  return (
    <div className="board min-h-screen">
      {/* Box face: title and search */}
      <div className="carton on-carton relative overflow-hidden">
        <div className="mx-auto grid max-w-[90rem] gap-4 px-4 pb-6 pt-8 md:px-8 md:pb-8 md:pt-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-5">
            <h1 className="text-[clamp(2.5rem,5.5vw,4rem)] text-white">Catálogo</h1>
            <p className="mt-2 max-w-[44ch] text-mint">Confirma tu pedido online y recógelo en la farmacia.</p>
          </div>
          <div className="lg:col-span-7">
            <label htmlFor="buscar" className="block font-bold text-white">
              Buscar en el catálogo
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Picto name="buscar" className="pointer-events-none absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-ink-soft" />
                <input
                  id="buscar"
                  type="search"
                  placeholder="Nombre, marca o necesidad"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-14 w-full rounded-full border-2 border-transparent bg-board pl-13 pr-5 text-lg text-ink placeholder:text-ink-soft focus:border-signal focus:outline-none"
                />
              </div>
              {showHub && !loading && (
                <button
                  type="button"
                  onClick={() => go({ todo: '1' })}
                  className="btn-quiet min-h-14 whitespace-nowrap text-white hover:bg-white hover:text-carton-deep"
                >
                  Ver todo ({items.length})
                </button>
              )}
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="perf-x text-mint/40" />
      </div>

      {showHub ? (
        <>
        <div className="mx-auto max-w-[90rem] px-4 py-8 md:px-8 md:py-10">
          <OrderSteps />
          <CategoryHub
            families={hubFamilies}
            brands={hubBrands}
            loading={loading}
            onFamily={selectFamily}
            onSub={(fam, sub) => go({ familia: slug(fam), sub, marca: null, todo: null })}
            onBrand={key => go({ marca: key })}
          />
        </div>

          <div className="mx-auto max-w-[90rem] px-4 pb-16 md:px-8">
            <HubExtras
              items={items}
              quantities={quantities}
              onFamily={fam => selectFamily(fam)}
              openName={openName}
              onToggle={toggleOpen}
            />
          </div>
        </>
      ) : (
        listing
      )}
    </div>
  );
}
