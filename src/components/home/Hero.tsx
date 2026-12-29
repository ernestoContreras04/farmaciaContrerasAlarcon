import Image from 'next/image';
import Link from 'next/link';
import Picto from '@/components/ui/Picto';

// Mismo enlace «cómo llegar» que la sección de contacto (Location.tsx no lo exporta)
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Farmacia%20Contreras%20Alarc%C3%B3n%20Madrid';

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-white">
      {/* En lg la portada llena la ventana bajo el navbar (4.5rem + 1px de borde): el
          blanco sobrante se reparte por igual encima de la foto, entre foto y franja, y debajo */}
      <div className="mx-auto grid max-w-[90rem] items-center gap-8 px-4 pb-8 pt-8 md:gap-10 md:px-8 md:pb-12 md:pt-12 lg:min-h-[calc(100svh-4.5rem-1px)] lg:grid-cols-12 lg:content-evenly lg:gap-x-12 lg:gap-y-10 lg:pb-10 lg:pt-6">
        {/* Text and calls to action */}
        <div className="lg:order-1 lg:col-span-5">
          {/* Logo completo como firma visual: versión oscura para el fondo blanco del hero */}
          <Image
            src="/logo-farmacia.webp"
            alt="Logo de Farmacia Contreras Alarcón"
            width={1257}
            height={1298}
            className="mb-4 h-[4.25rem] w-auto md:mb-5 md:h-20 lg:mb-6 lg:h-24"
          />
          <h1
            id="hero-title"
            className="text-[clamp(1.875rem,1.1rem+2.6vw,3.25rem)] font-bold normal-case leading-[1.05] text-carton [font-stretch:88%]"
          >
            Tu farmacia de barrio en{' '}
            <strong className="font-bold text-carton-deep">Argüelles</strong>
          </h1>
          {/* Side by side when they fit, one per line on the narrowest phones */}
          <div className="mt-6 flex flex-wrap gap-3 md:mt-7 lg:mt-8">
            <Link
              href="/catalogo"
              className="btn-signal min-h-14 grow font-sans font-bold normal-case tracking-normal shadow-[inset_0_0_0_2px_var(--color-carton-deep)] hover:shadow-[inset_0_0_0_2px_var(--color-carton-deep)] sm:grow-0"
            >
              Haz tu pedido
              <Picto name="flecha" className="h-5 w-5" strokeWidth={2.25} />
            </Link>
            <Link href="/#dermofarmacia" className="btn-quiet min-h-14 grow border-2 text-lg text-carton hover:bg-mint/50 sm:grow-0">
              Cita gratis de dermofarmacia
              <Picto name="flecha-abajo" className="h-5 w-5" strokeWidth={2.25} />
            </Link>
          </div>
        </div>

        {/* Hours, address and phone: right after the text on mobile (order utilities
            put it back under the photo row on desktop); negative margins keep the
            mint band edge to edge like before */}
        <div className="-mx-4 bg-mint/50 md:-mx-8 lg:order-3 lg:col-span-12">
          <dl className="grid gap-x-12 gap-y-5 px-4 py-6 text-lg leading-snug sm:grid-cols-2 md:px-8 lg:grid-cols-12 lg:py-7">
            <div className="lg:col-span-5">
              <dt className="flex items-center gap-3 font-bold text-ink">
                <Picto name="reloj" className="h-6 w-6 text-carton" />
                Horario
              </dt>
              <dd className="mt-1 pl-9 text-ink-soft">
                Lunes a viernes, 9:00–21:00
                <br />
                Sábado, 9:30–14:00
              </dd>
            </div>
            <div className="lg:col-span-4">
              <dt className="flex items-center gap-3 font-bold text-ink">
                <Picto name="cerca" className="h-6 w-6 text-carton" />
                Dirección
              </dt>
              <dd className="mt-1 pl-9 text-ink-soft">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:decoration-2"
                >
                  C. de Sta. Cruz de Marcenado,&nbsp;30
                  <br />
                  28015 Madrid
                </a>
              </dd>
            </div>
            <div className="lg:col-span-3">
              <dt className="flex items-center gap-3 font-bold text-ink">
                <Picto name="telefono" className="h-6 w-6 text-carton" />
                Teléfono
              </dt>
              <dd className="pl-9">
                <a
                  href="tel:+34915597857"
                  className="inline-flex min-h-11 items-center font-bold text-carton underline hover:decoration-2"
                >
                  915 59 78 57
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {/* Shopfront photo: 3:2 trims pavement and keeps the sign, the door and the cross */}
        <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-board-2 lg:order-2 lg:col-span-7">
          <Image
            src="/fotoFarmaciaFuera.webp"
            alt="Fachada de la farmacia en Argüelles, con el letrero «farmacia» y una cruz roja luminosa sobre fondo verde"
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1440px) 784px, (min-width: 1024px) 57vw, calc(100vw - 2rem)"
            className="object-cover object-[50%_30%]"
          />
        </div>
      </div>
    </section>
  );
}
