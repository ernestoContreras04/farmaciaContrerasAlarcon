import Link from 'next/link';
import Image from 'next/image';
import Picto from '@/components/ui/Picto';

const LEGAL = [
  { href: '/aviso-legal', label: 'Aviso legal' },
  { href: '/privacidad', label: 'Política de privacidad' },
  { href: '/cookies', label: 'Política de cookies' },
  { href: '/accesibilidad', label: 'Declaración de accesibilidad' },
];

export default function Footer() {
  return (
    <footer className="carton-deep on-carton relative">
      {/* die-cut edge of the box flap */}
      <div aria-hidden="true" className="perf-x text-mint/40" />
      <div className="mx-auto grid max-w-[90rem] gap-12 px-4 py-16 md:px-8 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="inline-block rounded-xl bg-white p-2.5">
            <Image
              src="/logo-farmacia-recorte.webp"
              alt="Farmacia Contreras Alarcón"
              width={224}
              height={198}
              className="h-24 w-auto"
            />
          </span>
          <p className="mt-6 max-w-[38ch] text-mint">
            Tu farmacia de confianza en Argüelles. Atención cercana, personalizada y experta para toda la familia.
          </p>
          <Link href="/catalogo" className="btn-signal mt-8">
            Haz tu pedido
            <Picto name="flecha" className="h-5 w-5" strokeWidth={2.25} />
          </Link>
        </div>

        <div className="lg:col-span-4">
          <h2 className="text-3xl text-white">Contacto</h2>
          <ul className="mt-5 space-y-1 text-mint">
            <li>C. de Sta. Cruz de Marcenado, 30, 28015 Madrid</li>
            <li>
              <a href="tel:+34915597857" className="inline-flex min-h-11 items-center text-white">
                <span className="link-draw">(+34) 915 59 78 57</span>
              </a>
            </li>
            <li>
              <a href="mailto:farmaciacontrerasalarcon@gmail.com" className="inline-flex min-h-11 items-center text-white">
                <span className="link-draw break-all">farmaciacontrerasalarcon@gmail.com</span>
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com/farmacontrerasalarcon"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-white"
              >
                <Picto name="instagram" className="h-6 w-6" />
                <span className="link-draw">@farmacontrerasalarcon</span>
              </a>
            </li>
          </ul>
          <p className="stamp mt-6 text-[1.05rem] text-foil-hi">
            L–V 09:00–21:00 · Sáb 09:30–14:00
          </p>
        </div>

        <nav aria-label="Legal" className="lg:col-span-3">
          <h2 className="text-3xl text-white">Legal</h2>
          <ul className="mt-5 space-y-1">
            {LEGAL.map(l => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center text-mint hover:text-white">
                  <span className="link-draw">{l.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-dashed border-white/20">
        <p className="mx-auto max-w-[90rem] px-4 py-6 text-sm text-mint md:px-8">
          © {new Date().getFullYear()} Farmacia Contreras Alarcón · Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
