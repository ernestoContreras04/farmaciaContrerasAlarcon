import Link from 'next/link';
import Picto from '@/components/ui/Picto';

const STATIONS = [
  {
    n: '1',
    title: 'Elige',
    icon: 'buscar',
    text: 'Busca en el catálogo por nombre, marca o categoría y añade a la cesta lo que necesites.',
  },
  {
    n: '2',
    title: 'Empaquetamos',
    icon: 'caja',
    text: 'Envías la cesta por WhatsApp con un toque. Preparamos tu pedido y te confirmamos cuándo pasar.',
  },
  {
    n: '3',
    title: 'Recoge',
    icon: 'bolsa',
    text: 'Pasa por Sta. Cruz de Marcenado, 30 y recógelo en el mostrador, a dos pasos del metro Argüelles.',
  },
];

export default function HowItWorks() {
  return (
    <section id="pedido" aria-labelledby="pedido-title" className="board relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-[90rem] px-4 md:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="pedido-title" className="text-[clamp(2.75rem,7vw,5.5rem)] text-carton lg:col-span-7">
            Tu pedido, empaquetado en tres pasos
          </h2>
          <p className="max-w-[46ch] text-lg text-ink-soft lg:col-span-4 lg:col-start-9">
            Sin registros ni pagos en la web: eliges, nos escribes y lo recoges en la farmacia.
          </p>
        </div>

        <ol className="foil foil-soft mt-12 grid rounded-[36px] p-3 shadow-[0_24px_50px_-28px_rgb(16_35_26/0.55)] md:mt-16 lg:grid-cols-3 lg:p-4 lg:pb-20">
          {STATIONS.map((s, i) => (
            <li
              key={s.n}
              className={`relative flex flex-col gap-5 px-4 py-7 sm:flex-row md:px-8 lg:flex-col lg:gap-6 lg:py-10 ${
                i > 0 ? 'border-t-2 border-dashed border-foil-lo/60 lg:border-l-2 lg:border-t-0' : ''
              } ${i === 1 ? 'lg:translate-y-8' : ''} ${i === 2 ? 'lg:translate-y-16' : ''}`}
            >
              <div className="relative h-20 w-20 shrink-0 md:h-28 md:w-28">
                <div className="pocket pocket-round flex h-full w-full items-center justify-center text-carton">
                  <Picto name={s.icon} className="h-9 w-9 md:h-12 md:w-12" strokeWidth={1.6} />
                </div>
                {/* foil lid that peels away as the station scrolls in */}
                <div aria-hidden="true" className="peel foil absolute inset-0 rounded-full shadow-[0_2px_6px_rgb(16_35_26/0.25)]" />
              </div>
              <div className="min-w-0">
                <h3 className="flex items-baseline gap-3 text-4xl text-ink md:text-5xl">
                  <span className="stamp text-5xl text-carton md:text-6xl" aria-hidden="true">
                    {s.n}
                  </span>
                  <span>
                    <span className="sr-only">Paso {s.n}: </span>
                    {s.title}
                  </span>
                </h3>
                <p className="mt-3 max-w-[36ch] text-[1.0625rem] text-ink">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:mt-24">
          <Link href="/catalogo" className="btn-signal w-full sm:w-auto">
            Empezar mi pedido
            <Picto name="flecha" className="h-5 w-5" strokeWidth={2.25} />
          </Link>
          <a
            href="https://wa.me/34636363611"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-bold text-carton"
          >
            <span className="link-draw">¿Dudas? Escríbenos al +34 636 363 611</span>
          </a>
        </div>
      </div>
    </section>
  );
}
