import type { Metadata } from 'next';
import CitasClient from './CitasClient';

export const metadata: Metadata = {
  title: 'Citas | Farmacia Contreras Alarcón',
  description:
    'Reserva tu asesoramiento dermofarmacéutico de 30 minutos con Paula en la farmacia Contreras Alarcón (Argüelles, Madrid). Gratis y sin compromiso.',
};

export default function CitasPage() {
  return <CitasClient />;
}
