import { NextResponse } from 'next/server';
import { adminDb, ErrorCredencial, panelAutenticado } from '@/lib/admin';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await panelAutenticado())) {
    return NextResponse.json({ error: 'No autenticado.' }, { status: 401 });
  }
  const { id } = await params;
  // Mismo formato que genera randomId() en lib/orders: descarta rutas anidadas antes de llegar a Firestore.
  if (!/^[0-9a-f]{32}$/.test(id)) {
    return NextResponse.json({ error: 'Pedido no encontrado.' }, { status: 404 });
  }
  try {
    const snap = await adminDb().collection('pedidos').doc(id).get();
    if (!snap.exists) return NextResponse.json({ error: 'Pedido no encontrado.' }, { status: 404 });
    return NextResponse.json({ pedido: { ...snap.data(), id: snap.id } });
  } catch (error) {
    console.error('Panel: error al leer el pedido', error);
    if (error instanceof ErrorCredencial) {
      return NextResponse.json(
        { error: 'El panel no está configurado: faltan credenciales de Firebase.' },
        { status: 503 }
      );
    }
    return NextResponse.json({ error: 'No se pudo cargar el pedido.' }, { status: 503 });
  }
}
