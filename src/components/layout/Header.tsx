import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <>
      {/* Top Bar */}
      <div className="bg-brand-secondary text-white text-[15px] py-2 px-4 hidden md:block font-medium">
        <div className="container mx-auto flex justify-between items-center px-4 lg:px-8">
          <div className="tracking-wide">
            <span>Lun-Vie: 9:00-21:00 | Sábado: 09:30-14:00</span>
          </div>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-brand-primary opacity-90">
                <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
              </svg>
              <span>C. de Sta. Cruz de Marcenado, 30 - Madrid</span>
            </div>
            <div className="flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-brand-primary opacity-90">
                <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" />
              </svg>
              <span>(+34) 915 59 78 57</span>
            </div>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="relative w-40 h-12">
                <Image 
                  src="/logo-farmacia.svg" 
                  alt="Logo Farmacia Contreras Alarcón" 
                  fill 
                  className="object-contain object-left" 
                />
              </div>
            </Link>

            {/* Nav */}
            <nav className="hidden md:flex items-center gap-8 font-bold text-base text-brand-navy">
              <Link href="/#nosotros" className="hover:text-brand-primary transition-colors">Nosotros</Link>
              <Link href="/#servicios" className="hover:text-brand-primary transition-colors">Servicios</Link>
              <Link href="/#marcas" className="hover:text-brand-primary transition-colors">Marcas</Link>
              <Link href="/#opiniones" className="hover:text-brand-primary transition-colors">Opiniones</Link>
              <Link href="/#contacto" className="hover:text-brand-primary transition-colors">Contacto</Link>
            </nav>
          </div>
            
          <Link 
            href="/catalogo" 
            className="hidden md:inline-block bg-brand-primary text-white text-base px-8 py-3 rounded-full hover:bg-brand-navy transition-colors shadow-sm font-bold"
          >
            Click & Collect
          </Link>
        </div>
      </div>
    </header>
    </>
  );
}
