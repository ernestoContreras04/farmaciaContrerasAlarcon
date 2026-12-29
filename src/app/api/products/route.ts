import { readFileSync } from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';

// El catálogo es un JSON estático generado por scripts/exportar-catalogo.mjs
// desde Firestore. Leerlo aquí evita gastar consultas de Firebase en cada visita.
export async function GET() {
  try {
    const data = JSON.parse(
      readFileSync(path.join(process.cwd(), 'public/data/products.json'), 'utf8'),
    );
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error al leer el catálogo local:', error);
    return NextResponse.json({ error: 'Catálogo no disponible.' }, { status: 500 });
  }
}
