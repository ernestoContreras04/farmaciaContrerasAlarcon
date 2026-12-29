import { NextResponse } from 'next/server';
import { panelAutenticado } from '@/lib/admin';
import { gcalendarConfigurado, listarProximosEventos, resumirEvento } from '@/lib/gcalendar';

export async function GET() {
  if (!(await panelAutenticado())) {
    return NextResponse.json({ error: 'No autenticado.' }, { status: 401 });
  }
  if (!gcalendarConfigurado()) {
    return NextResponse.json({ error: 'La reserva online no está disponible.' }, { status: 503 });
  }
  try {
    const eventos = await listarProximosEventos(30);
    // Solo citas creadas desde la web; los eventos manuales del calendario se ignoran.
    const citas = eventos
      .filter(ev => ev.extendedProperties?.shared?.origen === 'web' && ev.start?.dateTime)
      .map(resumirEvento)
      .sort((a, b) => `${a.fecha}T${a.hora}`.localeCompare(`${b.fecha}T${b.hora}`));
    return NextResponse.json({ citas });
  } catch (error) {
    console.error('Panel: error al leer citas', error);
    return NextResponse.json({ error: 'No se pudieron cargar las citas.' }, { status: 503 });
  }
}