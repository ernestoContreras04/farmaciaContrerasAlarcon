import { NextResponse } from 'next/server';
import { borrarEvento, gcalendarConfigurado, obtenerEvento, resumirEvento } from '@/lib/gcalendar';

const SIN_CONFIG = { error: 'La reserva online no está disponible.' };

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!gcalendarConfigurado()) return NextResponse.json(SIN_CONFIG, { status: 503 });
  const { id } = await params;
  try {
    const evento = await obtenerEvento(id);
    if (!evento || evento.start?.date || evento.extendedProperties?.shared?.origen !== 'web') {
      return NextResponse.json({ error: 'Cita no encontrada.' }, { status: 404 });
    }
    return NextResponse.json({ cita: resumirEvento(evento) });
  } catch (error) {
    console.error('Citas: error al leer la cita', error);
    return NextResponse.json({ error: 'No se pudo cargar la cita.' }, { status: 503 });
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!gcalendarConfigurado()) return NextResponse.json(SIN_CONFIG, { status: 503 });
  const { id } = await params;
  try {
    const borrado = await borrarEvento(id);
    if (!borrado) return NextResponse.json({ error: 'Cita no encontrada.' }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Citas: error al cancelar la cita', error);
    return NextResponse.json({ error: 'No se pudo cancelar la cita.' }, { status: 503 });
  }
}