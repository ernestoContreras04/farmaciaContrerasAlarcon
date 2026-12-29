import { createHash } from 'node:crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { PANEL_COOKIE, panelConfigurado } from '@/lib/admin';

export async function POST(request: Request) {
  if (!panelConfigurado()) {
    return NextResponse.json(
      { error: 'El panel no está configurado: define PANEL_PASSWORD en .env.local.' },
      { status: 503 }
    );
  }
  const body = await request.json().catch(() => null);
  if (typeof body?.password !== 'string' || body.password !== process.env.PANEL_PASSWORD) {
    return NextResponse.json({ error: 'Contraseña incorrecta.' }, { status: 401 });
  }
  const token = createHash('sha256').update(process.env.PANEL_PASSWORD!).digest('hex');
  (await cookies()).set(PANEL_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // 7 días
    path: '/',
  });
  return NextResponse.json({ ok: true });
}