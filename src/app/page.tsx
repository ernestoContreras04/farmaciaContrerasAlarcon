import Hero from '@/components/home/Hero';
import HowItWorks from '@/components/home/HowItWorks';
import About from '@/components/home/About';
import Services from '@/components/home/Services';
import Brands from '@/components/home/Brands';
import Reviews from '@/components/home/Reviews';
import Location from '@/components/home/Location';

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <About />
      <Services />
      <Brands />
      <Reviews />
      <Location />
    </>
  );
}
