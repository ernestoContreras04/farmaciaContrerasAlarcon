import { NextResponse } from 'next/server';
import { adminDb, ESTADOS, panelAutenticado } from '@/lib/admin';

export async function GET() {
  if (!(await panelAutenticado())) {
    return NextResponse.json({ error: 'No autenticado.' }, { status: 401 });
  }
  try {
    const snap = await adminDb().collection('pedidos').orderBy('creadoEn', 'desc').limit(200).get();
    return NextResponse.json({ pedidos: snap.docs.map(d => ({ ...d.data(), id: d.id })) });
  } catch (error) {
    console.error('Panel: error al leer pedidos', error);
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
    return NextResponse.json({ error: 'No se pudo actualizar el pedido.' }, { status: 500 });
  }
}