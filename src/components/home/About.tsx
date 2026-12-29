import Image from 'next/image';

export default function About() {
  return (
    <section id="nosotros" aria-labelledby="nosotros-title" className="bg-board py-12 md:py-16">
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

        {/* Panel 2: who we are */}
        <div>
          <h2
            id="nosotros-title"
            className="text-[clamp(1.75rem,3.5vw,2.5rem)] normal-case leading-tight text-ink [font-stretch:normal]"
          >
            Conócenos
          </h2>
          <div className="mt-4 max-w-[62ch] space-y-4 text-lg leading-relaxed text-ink-soft">
            <p>
              Somos Paula y José María, dos hermanos que abrimos cada día nuestra farmacia en Argüelles con una idea muy
              clara: ofrecer una atención cercana, profesional, integral y adaptada a las necesidades de cada persona.
              Cuidamos de la salud y del bienestar de forma consciente.
            </p>
            <p>
              Junto a nuestro equipo compartimos la misma visión de la farmacia: un espacio cercano y accesible, donde
              cada paciente pueda sentirse bien atendido, comprendido y recibir un consejo profesional y de confianza.
            </p>
            <p>
              Creemos en una atención personalizada, ágil y humana, combinando el criterio farmacéutico con un trato
              próximo y adaptado al ritmo real del barrio y de quienes forman parte de él.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
