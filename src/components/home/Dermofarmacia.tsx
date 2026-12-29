import Image from 'next/image';
import Link from 'next/link';
import Picto from '@/components/ui/Picto';

export default function Dermofarmacia() {
  return (
    <section id="dermofarmacia" aria-labelledby="dermofarmacia-title" className="bg-mint/50 py-16 md:py-20">
      <div className="mx-auto grid max-w-[90rem] gap-8 px-4 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-center lg:gap-16">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-carton">Asesoramiento en la farmacia</p>
          <h2 id="dermofarmacia-title" className="mt-3 text-[clamp(1.75rem,4vw,3rem)] normal-case leading-tight text-ink [font-stretch:normal]">
            Asesoramiento dermofarmacéutico
          </h2>
          <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-ink-soft">
            Reserva un rato para resolver tus dudas sobre dermofarmacia y recibir orientación personalizada.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-base font-semibold text-ink">
            <li className="inline-flex items-center gap-2">
              <Picto name="reloj" className="h-5 w-5 text-carton" />
              30 minutos
            </li>
            <li className="inline-flex items-center gap-2">
              <Picto name="persona" className="h-5 w-5 text-carton" />
              Con Paula
            </li>
            <li className="inline-flex items-center gap-2">
              <Picto name="check" className="h-5 w-5 text-carton" />
              Gratis y sin compromiso
            </li>
          </ul>
          <div className="mt-8">
            <Link href="/citas" className="btn-signal min-h-14 w-full justify-center font-sans text-lg normal-case sm:w-auto">
              Ver horarios y reservar
              <Picto name="flecha" className="h-5 w-5" strokeWidth={2.25} />
            </Link>
          </div>
        </div>
        <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-board-2 lg:aspect-[4/5]">
          <Image
            src="/fotoAsesoramiento.jpg"
            alt="Farmacéutico con bata blanca asesorando a un cliente sobre un producto frente a unas estanterías con productos"
            fill
            sizes="(min-width: 1024px) 416px, 100vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
