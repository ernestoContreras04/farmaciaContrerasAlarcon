import Picto, { WhatsAppGlyph } from '@/components/ui/Picto';

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Farmacia%20Contreras%20Alarc%C3%B3n%20Madrid';

const ROWS = [
  {
    icon: 'cerca',
    label: 'Dirección',
    value: (
      <>
        C. de Sta. Cruz de Marcenado, 30
        <br />
        28015 Madrid
      </>
    ),
  },
  {
    icon: 'reloj',
    label: 'Horario',
    value: (
      <>
        Lunes a viernes, 9:00–21:00
        <br />
        Sábado, 9:30–14:00
      </>
    ),
  },
  {
    icon: 'telefono',
    label: 'Teléfono',
    value: (
      <a href="tel:+34915597857" className="inline-flex min-h-11 items-center">
        <span className="link-draw">(+34) 915 59 78 57</span>
      </a>
    ),
  },
  {
    icon: 'whatsapp',
    label: 'Pedidos por WhatsApp',
    value: (
      <a href="https://wa.me/34636363611" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">
        <span className="link-draw">+34 636 363 611</span>
      </a>
    ),
  },
  {
    icon: 'correo',
    label: 'Correo',
    value: (
      <a href="mailto:farmaciacontrerasalarcon@gmail.com" className="inline-flex min-h-11 items-center">
        <span className="link-draw break-all">farmaciacontrerasalarcon@gmail.com</span>
      </a>
    ),
  },
  {
    icon: 'instagram',
    label: 'Instagram',
    value: (
      <a href="https://instagram.com/farmacontrerasalarcon" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">
        <span className="link-draw">@farmacontrerasalarcon</span>
      </a>
    ),
  },
];

export default function Location() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="board py-20 md:py-28">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-4 md:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h2 id="contacto-title" className="text-[clamp(2.75rem,7vw,5.5rem)] text-carton">
            Estamos en Argüelles
          </h2>
          <p className="mt-5 max-w-[40ch] text-lg text-ink-soft">
            A dos pasos del metro Argüelles y del Parque del Oeste. Ven cuando quieras.
          </p>

          <dl className="mt-10 border-y-2 border-ink">
            {ROWS.map(r => (
              <div
                key={r.label}
                className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-b border-dashed border-ink/25 py-4 last:border-b-0 sm:grid-cols-[2.25rem_11rem_1fr]"
              >
                <span className="pt-0.5 text-carton" aria-hidden="true">
                  {r.icon === 'whatsapp' ? <WhatsAppGlyph className="h-6 w-6" /> : <Picto name={r.icon} />}
                </span>
                <dt className="font-bold text-ink">{r.label}</dt>
                <dd className="col-start-2 text-ink sm:col-start-3">{r.value}</dd>
              </div>
            ))}
          </dl>

          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-signal mt-10 w-full sm:w-auto">
            Cómo llegar
            <Picto name="flecha" className="h-5 w-5" strokeWidth={2.25} />
          </a>
        </div>

        <div className="foil rounded-[32px] p-3 lg:col-span-7">
          <iframe
            src="https://maps.google.com/maps?q=Farmacia%20contreras%20alarcon%20madrid&t=m&z=16&output=embed&iwloc=near"
            className="block h-[380px] w-full rounded-[24px] border-0 md:h-[520px] lg:h-full lg:min-h-[560px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mapa: Farmacia Contreras Alarcón, C. de Sta. Cruz de Marcenado, 30, Madrid"
          />
        </div>
      </div>
    </section>
  );
}
