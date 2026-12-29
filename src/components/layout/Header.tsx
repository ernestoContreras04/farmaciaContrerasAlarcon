'use client';

import Link from 'next/link';
import MobileMenu from './MobileMenu';
import CartButton from './CartButton';

export default function Header() {
  return (
    <header className="carton on-carton sticky top-0 z-50 border-b border-white/10">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-3 px-4 md:h-[4.5rem] md:px-8">
        <nav aria-label="Navegación principal" className="hidden items-center gap-2 md:gap-3 lg:flex">
          <Link href="/" className="hidden min-h-11 items-center rounded-full px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-white/10 lg:inline-flex">
            Inicio
          </Link>
          <Link href="/#servicios" className="hidden min-h-11 items-center rounded-full px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-white/10 lg:inline-flex">
            Servicios
          </Link>
          <Link href="/#nosotros" className="hidden min-h-11 items-center rounded-full px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-white/10 lg:inline-flex">
            Conócenos
          </Link>
          <Link href="/#contacto" className="hidden min-h-11 items-center rounded-full px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-white/10 lg:inline-flex">
            Contacto
          </Link>
        </nav>
        <div className="ml-auto flex items-center gap-2 md:gap-3">
          <Link href="/mis-pedidos" className="hidden min-h-11 items-center rounded-full px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-white/10 lg:inline-flex">
            Mis pedidos
          </Link>
          <Link href="/catalogo" className="btn-signal btn-sm">
            <span className="md:hidden">Pedir</span>
            <span className="hidden md:inline">Haz tu pedido</span>
          </Link>
          <CartButton />
          {/* El navbar ya cubre Mis pedidos, Servicios, Conócenos, Contacto, pedido y cesta a partir de lg; el menú solo tiene sentido por debajo. */}
          <div className="lg:hidden">
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
