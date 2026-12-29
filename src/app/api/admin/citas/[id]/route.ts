import { NextResponse } from 'next/server';
import { panelAutenticado } from '@/lib/admin';
import { borrarEvento, gcalendarConfigurado } from '@/lib/gcalendar';

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await panelAutenticado())) {
    return NextResponse.json({ error: 'No autenticado.' }, { status: 401 });
  }
  if (!gcalendarConfigurado()) {
    return NextResponse.json({ error: 'La reserva online no está disponible.' }, { status: 503 });
  }
  const { id } = await params;
  try {
    const borrado = await borrarEvento(id);
    if (!borrado) return NextResponse.json({ error: 'Cita no encontrada.' }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Panel: error al borrar la cita', error);
    return NextResponse.json({ error: 'No se pudo borrar la cita.' }, { status: 503 });
  }
}