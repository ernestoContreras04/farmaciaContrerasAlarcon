import Hero from '@/components/home/Hero';
import Dermofarmacia from '@/components/home/Dermofarmacia';
import HowItWorks from '@/components/home/HowItWorks';
import Services from '@/components/home/Services';
import About from '@/components/home/About';
import Location from '@/components/home/Location';
import CenterAnchors from '@/components/home/CenterAnchors';

export default function Home() {
  return (
    <>
      <Hero />
      <Dermofarmacia />
      <HowItWorks />
      <Services />
      <About />
      <Location />
      <CenterAnchors />
    </>
  );
}