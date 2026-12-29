import { NextResponse } from 'next/server';
import { adminDb, ESTADOS, ErrorCredencial, panelAutenticado } from '@/lib/admin';

const SIN_CREDENCIAL = { error: 'El panel no está configurado: faltan credenciales de Firebase.' };

export async function GET() {
  if (!(await panelAutenticado())) {
    return NextResponse.json({ error: 'No autenticado.' }, { status: 401 });
  }
  try {
    const snap = await adminDb().collection('pedidos').orderBy('creadoEn', 'desc').limit(200).get();
    return NextResponse.json({ pedidos: snap.docs.map(d => ({ ...d.data(), id: d.id })) });
  } catch (error) {
    console.error('Panel: error al leer pedidos', error);
    if (error instanceof ErrorCredencial) {
      return NextResponse.json(SIN_CREDENCIAL, { status: 503 });
    }
    return NextResponse.json({ error: 'No se pudieron cargar los pedidos.' }, { status: 503 });
  }
}

export async function PATCH(request: Request) {
  if (!(await panelAutenticado())) {
    return NextResponse.json({ error: 'No autenticado.' }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  const { id, estado } = body ?? {};
  if (typeof id !== 'string' || !ESTADOS.includes(estado)) {
    return NextResponse.json({ error: 'Datos no válidos.' }, { status: 400 });
  }
  try {
    await adminDb().collection('pedidos').doc(id).update({ estado });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Panel: error al actualizar el pedido', error);
    if (error instanceof ErrorCredencial) {
      return NextResponse.json(SIN_CREDENCIAL, { status: 503 });
    }
    // 5 = NOT_FOUND de gRPC: update() falla si el documento no existe.
    if ((error as { code?: unknown }).code === 5) {
      return NextResponse.json({ error: 'Pedido no encontrado.' }, { status: 404 });
    }
    return NextResponse.json({ error: 'No se pudo actualizar el pedido.' }, { status: 500 });
  }
}