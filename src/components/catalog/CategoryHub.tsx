import Image from 'next/image';
import { FacetOption } from '@/components/catalog/Filters';
import { slug } from '@/lib/taxonomy';

interface Tile extends FacetOption {
  subs: FacetOption[];
  images: string[];
}

interface Props {
  families: Tile[];
  brands: FacetOption[];
  loading?: boolean;
  onFamily: (key: string) => void;
  onSub: (family: string, sub: string) => void;
  onBrand: (key: string) => void;
}

// Families with a photo in public/categorias/<slug>.jpg; the others fall back to a product collage.
const PHOTOS = new Set(['cara-y-piel', 'higiene-bucal', 'proteccion-solar', 'cuerpo-y-desodorantes', 'suplementos-y-vitaminas', 'botiquin-y-salud']);

const src = (s: string) => (s.startsWith('http') || s.startsWith('/') ? s : `/${s}`);

// Landing of /catalogo: pick a category first (brands are a quick shortcut), instead of one long unsorted list.
// Each tile is one stretched button (the title) with the subcategories as separate buttons on top of it.
export default function CategoryHub({ families, brands, loading, onFamily, onSub, onBrand }: Props) {
  return (
    <div>
      {brands.length > 0 && (
        <div className="flex items-center gap-4">
          <h2 className="stamp shrink-0 text-[1.05rem] text-carton">Marcas</h2>
          {/* pt-1 -mt-1: headroom so .chip:hover (translateY(-1px)) is not clipped by the overflow container; net layout unchanged */}
          <ul className="-mx-1 -mt-1 flex min-w-0 gap-2 overflow-x-auto px-1 pt-1 pb-2">
            {brands.map(b => (
              <li key={b.key} className="shrink-0">
                <button type="button" onClick={() => onBrand(b.key)} className="chip whitespace-nowrap">
                  {b.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <h2 className="mt-6 text-[clamp(1.75rem,3.2vw,2.5rem)] text-ink">¿Qué necesitas?</h2>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5 xl:grid-cols-6 xl:gap-4">
        {loading &&
          Array.from({ length: 6 }, (_, i) => (
            <li key={i} aria-hidden="true" className="h-64 rounded-[28px] border-2 border-ink/10 bg-ink/5 motion-safe:animate-pulse" />
          ))}
        {families.map(f => {
          const photo = PHOTOS.has(slug(f.label));
          return (
            <li
              key={f.key}
              onClick={() => onFamily(f.key)}
              className="group flex cursor-pointer flex-col rounded-[24px] border-2 border-ink/15 bg-white p-2.5 transition-[border-color,transform] duration-200 focus-within:border-carton hover:-translate-y-0.5 hover:border-carton motion-reduce:transition-none sm:p-3"
            >
              {photo ? (
                <div className="relative aspect-square overflow-hidden rounded-[20px] bg-carton-deep sm:aspect-[16/10] lg:aspect-[16/9] xl:aspect-[4/5]">
                  <Image
                    src={`/categorias/${slug(f.label)}.jpg`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 30vw, 46vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />
                  {/* Green tint so six photos from different shoots read as one set, and legible title. */}
                  <div aria-hidden="true" className="absolute inset-0 bg-carton/30 mix-blend-multiply" />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(to top, rgb(7 63 38 / 0.88) 0%, rgb(7 63 38 / 0.35) 38%, transparent 70%)' }}
                  />
                  <h3 className="absolute inset-x-4 bottom-3 text-lg font-bold leading-tight text-white sm:text-xl">
                    <button type="button" onClick={e => { e.stopPropagation(); onFamily(f.key); }} className="text-left focus-visible:underline">
                      {f.label}
                    </button>
                  </h3>
                </div>
              ) : (
                <>
                  <div aria-hidden="true" className="grid aspect-square grid-cols-2 grid-rows-2 gap-1 overflow-hidden rounded-[20px] sm:aspect-[16/10] lg:aspect-[16/9] xl:aspect-[4/5] border border-ink/10 bg-board p-1.5">
                    {f.images.map(img => (
                      <div key={img} className="relative">
                        <Image src={src(img)} alt="" fill sizes="(min-width: 1024px) 12vw, 22vw" unoptimized className="object-contain p-1 mix-blend-multiply" />
                      </div>
                    ))}
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-tight text-ink sm:text-xl">
                    <button type="button" onClick={e => { e.stopPropagation(); onFamily(f.key); }} className="text-left focus-visible:underline">
                      {f.label}
                    </button>
                  </h3>
                </>
              )}

              {f.subs.length > 0 && (
                <ul className="mt-2 flex flex-col items-start pb-1 text-sm leading-snug text-ink-soft">
                  {f.subs.map((s, i) => (
                    <li key={s.key} className={i === 2 ? 'hidden sm:block' : undefined}>
                      <button
                        type="button"
                        onClick={e => { e.stopPropagation(); onSub(f.key, s.key); }}
                        className="min-h-6 text-left underline-offset-2 hover:text-carton hover:underline"
                      >
                        {s.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
