// Para añadir más reseñas reales de Google, copia un objeto de esta lista con el nombre y el texto literal.
const REVIEWS = [
  {
    name: 'Lucia',
    text: 'Vivo por la zona de Argüelles y desde que descubrí esta farmacia no voy a otra. Jose María me ha asesorado varias veces con dudas sobre medicación y siempre con mucha paciencia y profesionalidad.',
  },
  {
    name: 'Mani',
    text: 'Muy buena atención y trato cercano. Fui con dudas sobre qué tomar para una contractura muscular y me explicaron todo con mucha claridad, resolviendo mis preguntas con calma y profesionalidad.',
  },
  {
    name: 'Sebas Cañadilla',
    text: 'Para mí es la mejor farmacia en Argüelles sin duda. Llevo tiempo yendo y siempre recibo una atención muy cercana. Lucía suele atenderme y se toma el tiempo necesario para explicarte todo.',
  },
];

const TILTS = ['-1.6deg', '1.1deg', '-0.6deg'];
const OFFSETS = ['lg:mt-0', 'lg:mt-20', 'lg:mt-8'];

export default function Reviews() {
  return (
    <section id="opiniones" aria-labelledby="opiniones-title" className="carton on-carton overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-[90rem] px-4 md:px-8">
        <h2 id="opiniones-title" className="max-w-[14ch] text-[clamp(2.75rem,7vw,5.5rem)] text-white">
          Lo que dicen en el barrio
        </h2>

        <ul className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-3 lg:gap-10">
          {REVIEWS.map((r, i) => (
            <li key={r.name} className={OFFSETS[i]}>
              <figure
                className="stick board relative rounded-[10px] px-6 pb-7 pt-5 text-ink shadow-[0_18px_30px_-16px_rgb(0_0_0/0.55)] md:px-8"
                style={{ '--tilt': TILTS[i] } as React.CSSProperties}
              >
                <div className="flex items-center justify-between border-b-2 border-dashed border-ink/20 pb-3">
                  <span className="font-bold text-carton">Reseña en Google</span>
                  <span aria-hidden="true" className="h-3 w-3 rounded-full bg-carton/80" />
                </div>
                <blockquote className="mt-5 text-[1.0625rem] leading-relaxed">
                  <p>«{r.text}»</p>
                </blockquote>
                <figcaption className="mt-6 font-display text-2xl font-extrabold uppercase [font-stretch:72%]">
                  {r.name}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
