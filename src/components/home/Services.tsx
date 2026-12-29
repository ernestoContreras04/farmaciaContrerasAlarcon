import Picto from '@/components/ui/Picto';

const SERVICES = [
  { icon: 'glucosa', title: 'Glucosa y parámetros de salud', text: 'Medición de glucosa y control de parámetros básicos de salud.' },
  {
    icon: 'capsula',
    title: 'Suplementación y dietoterapia',
    text: 'Nos especializamos en ellas para abordar de manera integral las necesidades de cada paciente.',
  },
  { icon: 'pendiente', title: 'Perforación del lóbulo', text: 'Perforación estéril del lóbulo de la oreja.' },
  {
    icon: 'ojo',
    title: 'Soluciones oftalmológicas',
    text: 'Un gran portfolio para el cuidado de los ojos: somos la farmacia de referencia de la zona.',
  },
  { icon: 'idiomas', title: 'Varios idiomas', text: 'Te atendemos en varios idiomas.' },
];

export default function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="bg-board py-12 md:py-16">
      <div className="mx-auto max-w-[90rem] px-4 md:px-8">
        <h2
          id="servicios-title"
          className="text-[clamp(1.75rem,3.5vw,2.5rem)] normal-case leading-tight text-ink [font-stretch:normal]"
        >
          Servicios en la farmacia
        </h2>
        <p className="mt-3 max-w-[58ch] text-lg leading-relaxed text-ink-soft">
          Todo lo que necesitas bajo el mismo techo, con el trato cercano que nos define.
        </p>

        <ul className="mt-7 grid gap-4 sm:grid-cols-2 md:mt-9 lg:grid-cols-3">
          {SERVICES.map(s => (
            <li key={s.title} className="rounded-2xl bg-white p-5 md:p-6">
              <Picto name={s.icon} className="h-8 w-8 text-carton" />
              <h3 className="mt-3 text-xl font-bold normal-case leading-snug text-ink [font-stretch:normal]">
                {s.title}
              </h3>
              <p className="mt-1.5 text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
