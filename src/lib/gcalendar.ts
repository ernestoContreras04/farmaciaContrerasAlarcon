import { createSign, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { MINUTOS_CITA, TZ, aMinutos, franjasDelDia } from './horario';

const SCOPES = 'https://www.googleapis.com/auth/calendar';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const API_BASE = 'https://www.googleapis.com/calendar/v3/calendars';

interface ServiceAccount {
  client_email: string;
  private_key: string;
}

export interface EventoCita {
  id: string;
  summary?: string;
  description?: string;
  start?: { dateTime?: string; date?: string; timeZone?: string };
  end?: { dateTime?: string; date?: string; timeZone?: string };
  extendedProperties?: { shared?: Record<string, string>; private?: Record<string, string> };
}

export interface CitaResumen {
  id: string;
  nombre: string;
  telefono: string;
  codigo: string;
  fecha: string; // YYYY-MM-DD
  hora: string; // HH:MM
  creadoEn: string;
}

export interface NuevaCita {
  nombre: string;
  telefono: string;
  fecha: string; // YYYY-MM-DD
  hora: string; // HH:MM
}

export interface DiaDisponible {
  fecha: string; // YYYY-MM-DD
  franjas: string[]; // horas de inicio libres y futuras, ascendentes
}

let cachedCredencial: ServiceAccount | null | undefined;
let cachedToken: { token: string; expiraEn: number } | null = null;

// La credencial va en GCALENDAR_SERVICE_ACCOUNT: JSON completo (variable secreta
// de Vercel) o ruta al archivo JSON (modo local). Sin la variable, se usa por
// defecto serviceAccount.json en la raíz del proyecto (mismo patrón que el panel
// de Firebase).
function credencial(): ServiceAccount | null {
  if (cachedCredencial !== undefined) return cachedCredencial;
  cachedCredencial = leerCredencial();
  return cachedCredencial;
}

function validarCredencial(json: unknown): ServiceAccount | null {
  if (typeof json !== 'object' || json === null) return null;
  const { client_email, private_key } = json as Partial<ServiceAccount>;
  if (typeof client_email !== 'string' || typeof private_key !== 'string') return null;
  if (!client_email || !private_key) return null;
  return { client_email, private_key };
}

function leerCredencial(): ServiceAccount | null {
  const valor = process.env.GCALENDAR_SERVICE_ACCOUNT?.trim();
  if (valor) {
    try {
      const json = valor.startsWith('{')
        ? JSON.parse(valor)
        : JSON.parse(readFileSync(valor, 'utf8'));
      const cred = validarCredencial(json);
      // Los errores no incluyen el valor de la variable: contiene la clave privada.
      if (!cred) console.error('GCALENDAR_SERVICE_ACCOUNT: el JSON no contiene client_email o private_key.');
      return cred;
    } catch {
      console.error('GCALENDAR_SERVICE_ACCOUNT: no es un JSON válido ni una ruta a un JSON válido.');
      return null;
    }
  }
  try {
    return validarCredencial(JSON.parse(readFileSync(path.join(process.cwd(), 'serviceAccount.json'), 'utf8')));
  } catch {
    return null; // Sin credencial local: las rutas devuelven 503.
  }
}

// Fail-closed: sin calendario configurado no hay reserva; las rutas devuelven 503.
export function gcalendarConfigurado(): boolean {
  return Boolean(process.env.GCALENDAR_CALENDAR_ID && credencial());
}

function b64url(dato: Buffer | string): string {
  return Buffer.from(dato).toString('base64url');
}

// Código corto legible para el cliente (sin O/0, I/1); el secreto real es el id del evento.
const ALFABETO_CODIGO = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export function codigoLegible(): string {
  const bytes = randomBytes(6);
  let s = '';
  for (const b of bytes) s += ALFABETO_CODIGO[b % ALFABETO_CODIGO.length];
  return s;
}

// Offset (minutos) de Europe/Madrid en un instante dado, usando Intl (correcto con DST).
function offsetMinutos(instanteMs: number): number {
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  const parts = dtf.formatToParts(new Date(instanteMs));
  const get = (type: string) => parts.find(p => p.type === type)!.value;
  const comoUtc = Date.UTC(+get('year'), +get('month') - 1, +get('day'), +get('hour'), +get('minute'), +get('second'));
  return (comoUtc - instanteMs) / 60000;
}

// Convierte una hora local de Madrid a epoch UTC (dos pasadas para el cambio de hora).
function wallAMs(año: number, mes: number, dia: number, hh: number, mm: number, ss: number): number {
  const guess = Date.UTC(año, mes - 1, dia, hh, mm, ss);
  let ms = guess - offsetMinutos(guess) * 60000;
  ms = guess - offsetMinutos(ms) * 60000;
  return ms;
}

function ventanaDelDia(fecha: string): { timeMin: Date; timeMax: Date } {
  const [y, m, d] = fecha.split('-').map(Number);
  const start = wallAMs(y, m, d, 0, 0, 0);
  const next = new Date(Date.UTC(y, m - 1, d));
  next.setUTCDate(next.getUTCDate() + 1);
  const end = wallAMs(next.getUTCFullYear(), next.getUTCMonth() + 1, next.getUTCDate(), 0, 0, 0);
  return { timeMin: new Date(start), timeMax: new Date(end) };
}

async function obtenerToken(): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expiraEn) return cachedToken.token;
  const cred = credencial();
  if (!cred) throw new Error('Sin credencial de Google Calendar.');
  const ahora = Math.floor(Date.now() / 1000);
  const unsigned = [
    b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' })),
    b64url(JSON.stringify({
      iss: cred.client_email,
      scope: SCOPES,
      aud: TOKEN_URL,
      exp: ahora + 3600,
      iat: ahora,
    })),
  ].join('.');
  const signer = createSign('RSA-SHA256');
  signer.update(unsigned);
  const assertion = `${unsigned}.${b64url(signer.sign(cred.private_key))}`;
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  });
  if (!res.ok) throw new Error(`OAuth de Google falló (${res.status}).`);
  const data = (await res.json()) as { access_token: string; expires_in: number };
  // Se rehusa hasta 5 min antes de expirar para no enviar un token al borde de morir.
  cachedToken = { token: data.access_token, expiraEn: Date.now() + (data.expires_in - 300) * 1000 };
  return data.access_token;
}

async function gapi(ruta: string, init: RequestInit = {}): Promise<Response> {
  const calId = encodeURIComponent(process.env.GCALENDAR_CALENDAR_ID!);
  const token = await obtenerToken();
  return fetch(`${API_BASE}/${calId}/${ruta}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(init.headers as Record<string, string> | undefined),
    },
  });
}

// Lista todos los eventos del rango, paginando con nextPageToken: sin paginar
// se declararían libres franjas ocupadas por eventos nunca inspeccionados.
async function listarEventosRango(timeMin: Date, timeMax: Date): Promise<EventoCita[]> {
  const eventos: EventoCita[] = [];
  let pageToken: string | undefined;
  do {
    const params = new URLSearchParams({
      singleEvents: 'true',
      orderBy: 'startTime',
      timeMin: timeMin.toISOString(),
      timeMax: timeMax.toISOString(),
      maxResults: '250',
    });
    if (pageToken) params.set('pageToken', pageToken);
    const res = await gapi(`events?${params.toString()}`);
    if (!res.ok) throw new Error(`Listar eventos falló (${res.status}).`);
    const data = (await res.json()) as { items?: EventoCita[]; nextPageToken?: string };
    eventos.push(...(data.items ?? []));
    pageToken = data.nextPageToken;
  } while (pageToken);
  return eventos;
}

export async function listarEventos(fecha: string): Promise<EventoCita[]> {
  const { timeMin, timeMax } = ventanaDelDia(fecha);
  return listarEventosRango(timeMin, timeMax);
}

export async function listarProximosEventos(dias = 30): Promise<EventoCita[]> {
  const now = new Date();
  const end = new Date(now.getTime() + dias * 86400000);
  const params = new URLSearchParams({
    singleEvents: 'true',
    orderBy: 'startTime',
    timeMin: now.toISOString(),
    timeMax: end.toISOString(),
    maxResults: '250',
  });
  const res = await gapi(`events?${params.toString()}`);
  if (!res.ok) throw new Error(`Listar eventos falló (${res.status}).`);
  const data = (await res.json()) as { items?: EventoCita[] };
  return data.items ?? [];
}

export async function obtenerEvento(id: string): Promise<EventoCita | null> {
  const res = await gapi(`events/${encodeURIComponent(id)}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Obtener evento falló (${res.status}).`);
  return (await res.json()) as EventoCita;
}

export async function borrarEvento(id: string): Promise<boolean> {
  const res = await gapi(`events/${encodeURIComponent(id)}`, { method: 'DELETE' });
  if (res.status === 404) return false;
  if (!res.ok) throw new Error(`Borrar evento falló (${res.status}).`);
  return true;
}

export async function crearEvento(cita: NuevaCita & { codigo: string }): Promise<string> {
  const finMin = aMinutos(cita.hora) + MINUTOS_CITA;
  const finHora = `${String(Math.floor(finMin / 60)).padStart(2, '0')}:${String(finMin % 60).padStart(2, '0')}`;
  const res = await gapi('events', {
    method: 'POST',
    body: JSON.stringify({
      summary: `Cita dermofarmacia — ${cita.nombre}`,
      description: `Teléfono: ${cita.telefono}\nCódigo: ${cita.codigo}\nCreada: ${new Date().toISOString()}`,
      start: { dateTime: `${cita.fecha}T${cita.hora}:00`, timeZone: TZ },
      end: { dateTime: `${cita.fecha}T${finHora}:00`, timeZone: TZ },
      extendedProperties: { shared: { origen: 'web' } },
    }),
  });
  if (!res.ok) throw new Error(`Crear evento falló (${res.status}).`);
  const ev = (await res.json()) as EventoCita;
  return ev.id;
}

// Disponibilidad de toda la ventana reservable en una sola petición: una consulta
// a Google Calendar (con paginación) y, por día, las franjas futuras libres.
// Un evento solapado bloquea su franja (incluidos los eventos manuales de Paula);
// un evento de día completo bloquea todos los días que cubre. Los días sin
// ninguna franja futura libre se omiten (día lleno, no laborable o bloqueado).
export async function disponibilidadVentana(fechas: string[]): Promise<DiaDisponible[]> {
  if (fechas.length === 0) return [];
  const { timeMin } = ventanaDelDia(fechas[0]);
  const { timeMax } = ventanaDelDia(fechas[fechas.length - 1]);
  const eventos = await listarEventosRango(timeMin, timeMax);

  const bloqueados = new Set<string>();
  const intervalos: Array<{ inicio: number; fin: number }> = [];

  for (const ev of eventos) {
    const start = ev.start;
    if (!start?.dateTime) {
      // Evento de día completo: bloquea cada día de la ventana que cubre [date, end.date).
      const desde = start?.date;
      if (!desde) continue;
      const hasta = ev.end?.date ?? '';
      for (const fecha of fechas) {
        if (fecha >= desde && (!hasta || fecha < hasta)) bloqueados.add(fecha);
      }
      continue;
    }
    // Un intervalo con hora solo puede solapar franjas cuyo instante cae dentro de él,
    // sea cual sea el día del evento; se compara contra todas las franjas de la ventana.
    const inicio = Date.parse(start.dateTime);
    const fin = ev.end?.dateTime ? Date.parse(ev.end.dateTime) : inicio + MINUTOS_CITA * 60000;
    intervalos.push({ inicio, fin });
  }

  const ahora = Date.now();
  const dias: DiaDisponible[] = [];
  for (const fecha of fechas) {
    if (bloqueados.has(fecha)) continue;
    const [y, m, d] = fecha.split('-').map(Number);
    const libres: string[] = [];
    for (const hora of franjasDelDia(fecha)) {
      const [hh, mm] = hora.split(':').map(Number);
      const inicioFranja = wallAMs(y, m, d, hh, mm, 0);
      const finFranja = inicioFranja + MINUTOS_CITA * 60000;
      // Una franja ya empezada no puede reservarse (aunque el calendario esté vacío).
      if (inicioFranja <= ahora) continue;
      if (intervalos.some(iv => inicioFranja < iv.fin && iv.inicio < finFranja)) continue;
      libres.push(hora);
    }
    if (libres.length > 0) dias.push({ fecha, franjas: libres });
  }
  return dias;
}

// Re-chequeo puntual de una franja justo antes de insertar (ver comentario en la ruta POST).
export async function estaFranjaLibre(fecha: string, hora: string): Promise<boolean> {
  const eventos = await listarEventos(fecha);
  if (eventos.some(ev => !ev.start?.dateTime)) return false;
  const [hh, mm] = hora.split(':').map(Number);
  const [y, m, d] = fecha.split('-').map(Number);
  const inicio = wallAMs(y, m, d, hh, mm, 0);
  const fin = inicio + MINUTOS_CITA * 60000;
  if (inicio <= Date.now()) return false;
  return !eventos.some(ev => {
    if (!ev.start?.dateTime || !ev.end?.dateTime) return false;
    return inicio < Date.parse(ev.end.dateTime) && Date.parse(ev.start.dateTime) < fin;
  });
}

export function resumirEvento(ev: EventoCita): CitaResumen {
  const prefix = 'Cita dermofarmacia — ';
  const summary = ev.summary ?? '';
  const nombre = summary.startsWith(prefix) ? summary.slice(prefix.length) : summary;
  const description = ev.description ?? '';
  const telefono = /Teléfono: (.*)/.exec(description)?.[1]?.trim() ?? '';
  const codigo = /Código: (.*)/.exec(description)?.[1]?.trim() ?? '';
  const creadoEn = /Creada: (.*)/.exec(description)?.[1]?.trim() ?? '';
  const start = ev.start?.dateTime ?? '';
  return {
    id: ev.id,
    nombre,
    telefono,
    codigo,
    fecha: start.slice(0, 10),
    hora: start.slice(11, 16),
    creadoEn,
  };
}