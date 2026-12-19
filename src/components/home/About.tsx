import Image from 'next/image';
import Picto from '@/components/ui/Picto';

const VALUES = [
  { icon: 'consejo', label: 'Atención personalizada' },
  { icon: 'persona', label: 'Equipo experto' },
  { icon: 'cerca', label: 'Siempre cerca' },
  { icon: 'idiomas', label: 'Varios idiomas' },
];

// Fold crease between leaflet panels
const crease = 'lg:shadow-[inset_14px_0_18px_-14px_rgb(16_35_26/0.22)]';

export default function About() {
  return (
    <section id="nosotros" aria-labelledby="nosotros-title" className="carton on-carton py-20 md:py-28">
      <div className="mx-auto max-w-[90rem] px-4 md:px-8">
        <div className="board grid overflow-hidden rounded-[28px] text-ink shadow-[0_30px_70px_-30px_rgb(0_0_0/0.6)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_minmax(0,4fr)]">
          {/* Panel 1: the people */}
          <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[640px]">
            <Image
              src="/farmacia-arguelles.jpg"
              alt="Paula y José María, con el uniforme de la farmacia, delante de las estanterías de dermofarmacia"
              fill
              sizes="(min-width: 1024px) 34vw, 100vw"
              className="object-cover object-[50%_35%]"
            />
          </div>

          {/* Panel 2: the leaflet text */}
          <div className={`unfold bg-board px-6 py-10 md:px-12 md:py-14 ${crease}`}>
            <h2 id="nosotros-title" className="text-[clamp(2.5rem,5.5vw,4.5rem)] text-carton">
              Somos Paula y José María
            </h2>
            <div className="mt-7 max-w-[62ch] space-y-5 text-[1.0625rem] leading-relaxed text-ink">
              <p>
                Dos hermanos que abrimos cada día nuestra farmacia en Argüelles con una idea muy clara: ofrecer una
                atención cercana, profesional, integral y adaptada a las necesidades de cada persona.
              </p>
              <p>
                Junto a nuestro equipo compartimos la misma visión: un espacio cercano y accesible, donde cada paciente
                se sienta bien atendido, comprendido y reciba un consejo profesional y de confianza.
              </p>
              <p>
                Creemos en una atención personalizada, ágil y humana, que combina el criterio farmacéutico con un trato
                próximo y adaptado al ritmo real del barrio.
              </p>
            </div>
          </div>

          {/* Panel 3: what you can count on */}
          <div className={`unfold flex flex-col justify-between gap-10 bg-board-2 px-6 py-10 md:px-10 md:py-14 ${crease}`}>
            <h3 className="text-3xl text-ink md:text-4xl">Lo que encontrarás en el mostrador</h3>
            <ul className="divide-y-2 divide-dashed divide-ink/15">
              {VALUES.map(v => (
                <li key={v.label} className="flex items-center gap-4 py-4">
                  <span className="pocket pocket-round flex h-14 w-14 shrink-0 items-center justify-center text-carton">
                    <Picto name={v.icon} className="h-7 w-7" />
                  </span>
                  <span className="text-lg font-bold leading-tight">{v.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
