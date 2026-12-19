import Link from 'next/link';
import Image from 'next/image';
import MobileMenu from './MobileMenu';
import CartButton from './CartButton';

export default function Header() {
  return (
    <header className="carton on-carton sticky top-0 z-50 border-b border-white/10">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-3 px-4 md:h-[4.5rem] md:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-lg bg-white px-1.5 py-1 shadow-[0_4px_10px_-4px_rgb(0_0_0/0.4)]"
          aria-label="Farmacia Contreras Alarcón, inicio"
        >
          <Image
            src="/logo-farmacia-recorte.webp"
            alt=""
            width={224}
            height={198}
            preload
            className="h-10 w-auto md:h-12"
          />
        </Link>

        <div className="flex items-center gap-2 md:gap-3">
          <Link href="/catalogo" className="btn-signal btn-sm">
            <span className="md:hidden">Pedir</span>
            <span className="hidden md:inline">Haz tu pedido</span>
          </Link>
          <CartButton />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
