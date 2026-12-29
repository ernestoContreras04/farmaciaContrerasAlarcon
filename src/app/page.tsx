import Hero from '@/components/home/Hero';
import Services from '@/components/home/Services';
import About from '@/components/home/About';
import Location from '@/components/home/Location';
import Reviews from '@/components/home/Reviews';
import CenterAnchors from '@/components/home/CenterAnchors';

// Se regenera a diario para que el «hace X meses» de las reseñas no se quede viejo
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Location />
      <Reviews />
      <CenterAnchors />
    </>
  );
}