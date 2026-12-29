import Image from 'next/image';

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
];

export default function About() {
  return (
    <section id="nosotros" aria-labelledby="nosotros-title" className="bg-white py-12 md:py-16">
      <div className="mx-auto grid max-w-[90rem] items-center gap-8 px-4 md:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        {/* Panel 1: the people */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-board-2 lg:aspect-auto lg:min-h-[560px]">
          <Image
            src="/farmacia-arguelles.jpg"
            alt="Paula y José María, con el uniforme de la farmacia, delante de las estanterías de dermofarmacia"
            fill
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="object-cover object-[50%_35%]"
          />
        </div>

        {/* Panel 2: who we are and what the neighbourhood says */}
        <div>
          <h2
            id="nosotros-title"
            className="text-[clamp(1.75rem,3.5vw,2.5rem)] normal-case leading-tight text-ink [font-stretch:normal]"
          >
            Somos Paula y José María
          </h2>
          <p className="mt-3 max-w-[62ch] text-lg leading-relaxed text-ink-soft">
            Dos hermanos que, junto a nuestro equipo, abrimos cada día nuestra farmacia en Argüelles para ofrecer una
            atención cercana, profesional y adaptada a las necesidades de cada persona.
          </p>

          <ul className="mt-7 space-y-4">
            {REVIEWS.map(r => (
              <li key={r.name}>
                <figure className="rounded-2xl bg-board p-5 md:p-6">
                  <blockquote className="max-w-[62ch] leading-relaxed text-ink">
                    <p>«{r.text}»</p>
                  </blockquote>
                  <figcaption className="mt-3 text-ink-soft">
                    <span className="font-bold text-carton">— {r.name}</span> · Reseña en Google
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
