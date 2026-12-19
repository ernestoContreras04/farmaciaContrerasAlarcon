import Link from 'next/link';
import Picto from '@/components/ui/Picto';

const SERVICES = [
  { icon: 'consejo', title: 'Atención farmacéutica integral', text: 'Asesoramiento personalizado en cada visita.' },
  { icon: 'glucosa', title: 'Glucosa y parámetros de salud', text: 'Medición de glucosa y control de parámetros básicos de salud.' },
  { icon: 'bolsa', title: 'Click & Collect', text: 'Pedidos por WhatsApp con recogida rápida en la farmacia.', href: '/catalogo' },
  {
    icon: 'capsula',
    title: 'Suplementación y dietoterapia',
    text: 'Nos especializamos en ellas para abordar de manera integral las necesidades de cada paciente.',
  },
  { icon: 'crema', title: 'Dermofarmacia', text: 'Asesoramiento experto, con una gran selección de marcas.' },
  { icon: 'pendiente', title: 'Perforación del lóbulo', text: 'Perforación estéril del lóbulo de la oreja.' },
  { icon: 'ojo', title: 'Soluciones oftalmológicas', text: 'Un gran portfolio para el cuidado de los ojos: somos la farmacia de referencia de la zona.' },
  { icon: 'idiomas', title: 'Varios idiomas', text: 'Te atendemos en varios idiomas.' },
];

export default function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="board py-20 md:py-28">
      <div className="mx-auto max-w-[90rem] px-4 md:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="servicios-title" className="text-[clamp(2.75rem,7vw,5.5rem)] text-carton lg:col-span-6">
            Servicios en la farmacia
          </h2>
          <p className="max-w-[48ch] text-lg text-ink-soft lg:col-span-5 lg:col-start-8">
            Todo lo que necesitas bajo el mismo techo, con el trato cercano que nos define.
          </p>
        </div>

        {/* Two blister strips: a foil column of pockets, the indication beside each one */}
        <ul className="mt-12 grid gap-x-10 md:mt-16 lg:grid-cols-2">
          {SERVICES.map(s => (
            <li
              key={s.title}
              className="grid grid-cols-[5rem_1fr] border-b-2 border-dashed border-ink/15 md:grid-cols-[6.5rem_1fr]"
            >
              <div className="foil-strip flex items-center justify-center py-4">
                <span className="pocket pocket-round flex h-14 w-14 items-center justify-center text-carton md:h-[4.5rem] md:w-[4.5rem]">
                  <Picto name={s.icon} draw className="h-8 w-8 md:h-9 md:w-9" />
                </span>
              </div>
              <div className="flex flex-col justify-center py-5 pl-5 md:pl-7">
                <h3 className="text-[1.75rem] text-ink md:text-3xl">{s.title}</h3>
                <p className="mt-1.5 max-w-[48ch] text-ink-soft">{s.text}</p>
                {s.href && (
                  <Link href={s.href} className="mt-1 inline-flex min-h-11 w-fit items-center gap-2 font-bold text-carton">
                    <span className="link-draw">Ir al catálogo</span>
                    <Picto name="flecha" className="h-4 w-4" strokeWidth={2.25} />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
