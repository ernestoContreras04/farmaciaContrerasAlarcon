import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from './firebase';
import type { CartItem } from '@/context/CartContext';

export type EstadoPedido = 'pendiente' | 'preparando' | 'entregado';

export interface PedidoItem {
  nombre: string;
  cantidad: number;
  precio: number;
}

export interface Pedido {
  numero: string;
  productos: PedidoItem[];
  total: number;
  nota: string;
  estado: EstadoPedido;
  creadoEn: number;
}

const MIS_PEDIDOS_KEY = 'farmaciaMisPedidos';
const MAX_IDS_LOCALES = 50;
// Sin configuración de Firebase válida, Firestore reintenta en bucle; el timeout evita que la UI se quede colgada.
const TIMEOUT_MS = 15000;

function conTimeout<T>(promesa: Promise<T>): Promise<T> {
  return Promise.race([
    promesa,
    new Promise<never>((_, rechazar) =>
      setTimeout(() => rechazar(new Error('Tiempo de espera agotado al conectar con la base de datos')), TIMEOUT_MS)
    ),
  ]);
}

// ID no adivinable (~128 bits) para que el QR no se pueda deducir ni brute-forcear.
function randomId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
}

// Número legible para humanos y mostrador: fecha + 4 caracteres sin ambigüedad (sin O/0, I/1).
function numeroLegible(): string {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const rnd = crypto.getRandomValues(new Uint8Array(4));
  let sufijo = '';
  for (const b of rnd) sufijo += chars[b % chars.length];
  return `${dd}${mm}-${sufijo}`;
}

export async function crearPedido(items: CartItem[], nota: string): Promise<string> {
  const id = randomId();
  const pedido: Pedido = {
    numero: numeroLegible(),
    productos: items.map(i => ({ nombre: i.nombre, cantidad: i.quantity, precio: i.precio })),
    total: items.reduce((s, i) => s + i.precio * i.quantity, 0),
    nota: nota.trim(),
    estado: 'pendiente',
    creadoEn: Date.now(),
  };
  // La regla de Firestore exige que el documento incluya su propio id.
  await conTimeout(setDoc(doc(db, 'pedidos', id), { ...pedido, id }));
  guardarIdLocal(id);
  return id;
}

export async function obtenerPedido(id: string): Promise<Pedido | null> {
  const snap = await conTimeout(getDoc(doc(db, 'pedidos', id)));
  return snap.exists() ? (snap.data() as Pedido) : null;
}

// «Mis pedidos» vive en el dispositivo: se guardan los IDs y se leen de Firestore por ID.
export function guardarIdLocal(id: string) {
  try {
    const ids = leerIdsLocales();
    if (!ids.includes(id)) {
      ids.unshift(id);
      localStorage.setItem(MIS_PEDIDOS_KEY, JSON.stringify(ids.slice(0, MAX_IDS_LOCALES)));
    }
  } catch {
    // localStorage no disponible (modo privado, etc.): el pedido se crea igual.
  }
}

export function leerIdsLocales(): string[] {
  try {
    const ids = JSON.parse(localStorage.getItem(MIS_PEDIDOS_KEY) || '[]');
    return Array.isArray(ids) ? ids.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}