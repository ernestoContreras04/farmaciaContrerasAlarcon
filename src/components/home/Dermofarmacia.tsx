import Image from 'next/image';
import Link from 'next/link';
import Picto from '@/components/ui/Picto';

// Detalle de la tarjeta de asesoramiento; el título y la entradilla los pone Services.tsx
export default function Dermofarmacia() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[minmax(0,1fr)_14rem] md:gap-8 xl:grid-cols-[minmax(0,1fr)_24rem]">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.12em] text-carton">Asesoramiento en la farmacia</p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-base font-semibold text-ink">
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
        <div className="mt-7">
          <Link href="/citas" className="btn-signal min-h-14 w-full justify-center whitespace-normal font-sans text-lg normal-case sm:w-auto sm:whitespace-nowrap">
            Ver horarios y reservar
            <Picto name="flecha" className="h-5 w-5" strokeWidth={2.25} />
          </Link>
        </div>
      </div>
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-board-2 md:aspect-[4/5] xl:aspect-[4/3]">
        <Image
          src="/fotoAsesoramiento.jpg"
          alt="Farmacéutico con bata blanca asesorando a un cliente sobre un producto frente a unas estanterías con productos"
          fill
          sizes="(min-width: 1280px) 384px, (min-width: 768px) 224px, 100vw"
          className="object-cover object-center"
        />
      </div>
    </div>
  );
}
