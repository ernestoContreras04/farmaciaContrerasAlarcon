import Link from 'next/link';
import Picto, { WhatsAppGlyph } from '@/components/ui/Picto';

const STATIONS = [
  {
    n: '1',
    title: 'Elige',
    icon: 'buscar',
    text: 'Busca en el catálogo y añade a la cesta lo que necesites.',
  },
  {
    n: '2',
    title: 'Empaquetamos',
    icon: 'caja',
    text: 'Confirmas la cesta en la web, recibes un QR y preparamos tu pedido.',
  },
  {
    n: '3',
    title: 'Recoge',
    icon: 'bolsa',
    text: 'Recógelo en Sta. Cruz de Marcenado, 30, a dos pasos del metro Argüelles.',
  },
];

export default function HowItWorks() {
  return (
    <section id="pedido" aria-labelledby="pedido-title" className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[90rem] px-4 md:px-8">
        <h2
          id="pedido-title"
          className="text-[clamp(1.75rem,3.5vw,2.5rem)] normal-case leading-tight text-ink [font-stretch:normal]"
        >
          Tu pedido, empaquetado en tres pasos
        </h2>
        <p className="mt-3 max-w-[58ch] text-lg leading-relaxed text-ink-soft">
          Sin registro y sin pagar en la web.
        </p>

        <ol className="mt-7 divide-y divide-ink/10 md:mt-9">
          {STATIONS.map(s => (
            <li key={s.n} className="grid grid-cols-[2rem_1fr] gap-x-3 py-4 sm:grid-cols-[2.5rem_1fr] md:gap-x-4">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-carton text-base font-bold text-white sm:h-10 sm:w-10 sm:text-lg"
              >
                {s.n}
              </span>
              <div className="min-w-0">
                <h3 className="flex items-center gap-2 text-xl font-bold normal-case leading-snug text-ink [font-stretch:normal]">
                  <Picto name={s.icon} className="h-5 w-5 shrink-0 text-carton" />
                  <span className="sr-only">Paso {s.n}: </span>
                  {s.title}
                </h3>
                <p className="mt-1 max-w-[62ch] text-ink-soft">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-8">
          <Link
            href="/catalogo"
            className="btn-signal min-h-14 font-sans font-bold normal-case tracking-normal"
          >
            Empezar mi pedido
            <Picto name="flecha" className="h-5 w-5" strokeWidth={2.25} />
          </Link>
          {/* Same WhatsApp help Brands used to offer for brands not listed on the site */}
          <a
            href={`https://wa.me/34636363611?text=${encodeURIComponent('Hola, busco una marca que no veo en la web: ')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-base font-bold text-carton underline decoration-2 underline-offset-4"
          >
            <WhatsAppGlyph className="h-5 w-5" />
            ¿Buscas una marca que no ves? Escríbenos por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}