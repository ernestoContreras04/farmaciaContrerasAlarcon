import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';
import { cookies } from 'next/headers';

export const PANEL_COOKIE = 'panel_sesion';
export const ESTADOS = ['pendiente', 'preparando', 'entregado'] as const;

// Error de configuración (credencial ausente o inválida): las rutas lo traducen a 503.
export class ErrorCredencial extends Error {}

let db: Firestore | null = null;

// La credencial va en FIREBASE_SERVICE_ACCOUNT (JSON en una línea, para Vercel/Hostinger)
// o en serviceAccount.json en la raíz del proyecto (para probar en local).
function credencial(): string | null {
  const json = process.env.FIREBASE_SERVICE_ACCOUNT?.trim();
  if (json) return json;
  try {
    return readFileSync(path.join(process.cwd(), 'serviceAccount.json'), 'utf8');
  } catch {
    return null;
  }
}

// Valida la credencial sin incluir nunca su contenido en el mensaje (contiene claves privadas).
function validarCredencial(json: string): void {
  let datos: unknown;
  try {
    datos = JSON.parse(json);
  } catch {
    throw new ErrorCredencial('La credencial de Firebase (FIREBASE_SERVICE_ACCOUNT o serviceAccount.json) no es un JSON válido.');
  }
  if (typeof datos !== 'object' || datos === null) {
    throw new ErrorCredencial('La credencial de Firebase debe ser un objeto JSON.');
  }
  const { client_email, private_key } = datos as Record<string, unknown>;
  if (typeof client_email !== 'string' || typeof private_key !== 'string' || !client_email || !private_key) {
    throw new ErrorCredencial('La credencial de Firebase no contiene client_email o private_key.');
  }
}

// El panel usa el Admin SDK en el servidor, así las reglas de Firestore siguen estrictas para la web.
export function adminDb(): Firestore {
  if (!db) {
    let app = getApps()[0];
    if (!app) {
      const json = credencial();
      if (!json) {
        throw new ErrorCredencial('Falta la credencial de Firebase: crea serviceAccount.json o define FIREBASE_SERVICE_ACCOUNT.');
      }
      validarCredencial(json);
      app = initializeApp({ credential: cert(JSON.parse(json)) });
    }
    db = getFirestore(app, 'farmacia');
  }
  return db;
}

export function panelConfigurado(): boolean {
  return Boolean(process.env.PANEL_PASSWORD);
}

// La cookie lleva el hash de la contraseña: sin conocerla, no se puede forjar.
export async function panelAutenticado(): Promise<boolean> {
  const password = process.env.PANEL_PASSWORD;
  if (!password) return false;
  const esperado = createHash('sha256').update(password).digest('hex');
  const cookie = (await cookies()).get(PANEL_COOKIE)?.value;
  return cookie === esperado;
}