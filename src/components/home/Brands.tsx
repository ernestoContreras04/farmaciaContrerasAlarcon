import Image from 'next/image';
import Link from 'next/link';
import Picto, { WhatsAppGlyph } from '@/components/ui/Picto';

// Brand names set as type seals printed on the foil (not their logos).
const BRANDS = [
  { name: 'Vichy', cls: 'font-display font-black uppercase tracking-[0.18em] [font-stretch:110%]' },
  { name: 'Superlativa', cls: 'font-sans font-light italic' },
  { name: 'Pranarōm', cls: 'font-display font-bold uppercase [font-stretch:90%]' },
  { name: 'Kocostar', cls: 'font-display font-medium uppercase tracking-[0.22em] [font-stretch:100%]' },
  { name: 'NHCO', cls: 'font-display font-black [font-stretch:62%] text-[2.6rem] md:text-[3.2rem]' },
  { name: 'ISDIN', cls: 'font-display font-extrabold uppercase [font-stretch:125%]' },
  { name: 'CeraVe', cls: 'font-sans font-bold' },
  { name: 'La Roche-Posay', cls: 'font-display font-semibold [font-stretch:75%]' },
];

export default function Brands() {
  return (
    <section id="marcas" aria-labelledby="marcas-title" className="carton-deep on-carton overflow-hidden pt-20 md:pt-28">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-4 md:px-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <h2 id="marcas-title" className="text-[clamp(2.75rem,7vw,5.5rem)] text-white">
            Marcas en nuestras estanterías
          </h2>
          <p className="mt-6 max-w-[42ch] text-lg text-mint">
            Dermofarmacia, aromaterapia, botiquín y suplementación con laboratorios que conocemos bien, para
            recomendarte con criterio.
          </p>
          <p className="mt-4 max-w-[42ch] text-lg font-bold text-white">
            ¿Buscas una marca que no ves aquí? También la conseguimos.
          </p>
          <a
            href={`https://wa.me/34636363611?text=${encodeURIComponent('Hola, busco una marca que no veo en la web: ')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-fit items-center gap-2 text-lg font-bold text-white underline decoration-2 underline-offset-4 hover:text-mint"
          >
            <WhatsAppGlyph className="h-6 w-6" />
            Escríbenos por WhatsApp
          </a>
          <Link href="/catalogo" className="btn-quiet mt-8 text-white hover:bg-white hover:text-carton-deep">
            Ver productos en el catálogo
            <Picto name="flecha" className="h-5 w-5" strokeWidth={2.25} />
          </Link>
        </div>
        <div className="relative aspect-[1356/1080] overflow-hidden rounded-[28px] lg:col-span-7">
          <Image
            src="/farmacia-en-arguelles.jpg"
            alt="Estanterías de dermofarmacia de la farmacia, con productos de varias marcas"
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
          />
        </div>
      </div>

      <div className="foil foil-scroll relative mt-16 overflow-hidden md:mt-24">
        <ul className="relative z-10 mx-auto flex max-w-[90rem] flex-wrap items-center justify-center px-2 py-6 md:py-8">
          {BRANDS.map(b => (
            <li
              key={b.name}
              className={`px-5 py-3 text-[1.9rem] leading-none text-ink md:px-8 md:text-[2.3rem] ${b.cls}`}
            >
              {b.name}
            </li>
          ))}
        </ul>
        <div className="perf-x absolute inset-x-0 top-1.5 text-foil-lo/70" aria-hidden="true" />
        <div className="perf-x absolute inset-x-0 bottom-1.5 text-foil-lo/70" aria-hidden="true" />
      </div>
    </section>
  );
}
