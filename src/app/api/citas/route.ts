import { NextResponse } from 'next/server';
import { codigoLegible, crearEvento, disponibilidadVentana, estaFranjaLibre, gcalendarConfigurado } from '@/lib/gcalendar';
import { diasReservables, esFranjaValida } from '@/lib/horario';

const SIN_CONFIG = { error: 'La reserva online no está disponible.' };

function fechaValida(fecha: unknown): fecha is string {
  return typeof fecha === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(fecha) && !Number.isNaN(Date.parse(fecha));
}

// Devuelve la disponibilidad agrupada de toda la ventana reservable (14 días)
// en una sola petición, para que el cliente no haga un GET por día.
export async function GET() {
  if (!gcalendarConfigurado()) return NextResponse.json(SIN_CONFIG, { status: 503 });
  try {
    const dias = await disponibilidadVentana(diasReservables());
    return NextResponse.json({ dias });
  } catch (error) {
    console.error('Citas: error al leer disponibilidad', error);
    // 500 (no 503) para que el cliente distinga error de servidor de
    // «reserva no configurada» y ofrezca reintentar.
    return NextResponse.json({ error: 'No se pudo cargar la disponibilidad.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!gcalendarConfigurado()) return NextResponse.json(SIN_CONFIG, { status: 503 });
  const body = await request.json().catch(() => null);
  const { nombre, telefono, fecha, hora } = body ?? {};

  if (typeof nombre !== 'string' || nombre.trim().length === 0) {
    return NextResponse.json({ error: 'Falta el nombre.' }, { status: 400 });
  }
  if (typeof telefono !== 'string' || (telefono.match(/\d/g) ?? []).length < 9) {
    return NextResponse.json({ error: 'El teléfono debe tener al menos 9 dígitos.' }, { status: 400 });
  }
  if (!fechaValida(fecha) || !diasReservables().includes(fecha)) {
    return NextResponse.json({ error: 'Fecha no válida.' }, { status: 400 });
  }
  if (typeof hora !== 'string' || !esFranjaValida(fecha, hora)) {
    return NextResponse.json({ error: 'Hora no válida.' }, { status: 400 });
  }

  try {
    // Re-chequeo justo antes de insertar: entre que se cargó la rejilla y se pulsa «reservar»,
    // otra persona puede haber ocupado la franja; sin esto habría doble reserva por carrera.
    if (!(await estaFranjaLibre(fecha, hora))) {
      return NextResponse.json({ error: 'Esa franja ya no está libre.' }, { status: 409 });
    }
    const codigo = codigoLegible();
    const id = await crearEvento({ nombre: nombre.trim(), telefono: telefono.trim(), fecha, hora, codigo });
    return NextResponse.json({ id, codigo });
  } catch (error) {
    console.error('Citas: error al crear la cita', error);
    return NextResponse.json({ error: 'No se pudo crear la cita.' }, { status: 503 });
  }
}