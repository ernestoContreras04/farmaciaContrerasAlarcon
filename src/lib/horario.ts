// Franjas de 30 min dentro del horario de apertura: L–V 9:00–21:00, Sáb 9:30–14:00, Dom cerrado.
// Lo usan a la vez el servidor (API de citas) y el cliente (/citas), así que no puede depender de Node.
export const DIAS_ANTELACION = 14;
export const MINUTOS_CITA = 30;
export const TZ = 'Europe/Madrid';

// Minutos desde la medianoche por día de la semana (0 = domingo). null = cerrado.
export const HORARIO: Array<[number, number] | null> = [
  null,
  [540, 1260],
  [540, 1260],
  [540, 1260],
  [540, 1260],
  [540, 1260],
  [570, 840],
];

export function diaSemana(fecha: string): number {
  return new Date(`${fecha}T00:00:00Z`).getUTCDay();
}

export function horarioDelDia(fecha: string): [number, number] | null {
  return HORARIO[diaSemana(fecha)];
}

// Horas de inicio de cada franja de 30 min del día ('HH:MM'); [] si el día está cerrado.
export function franjasDelDia(fecha: string): string[] {
  const horario = horarioDelDia(fecha);
  if (!horario) return [];
  const [inicio, fin] = horario;
  const franjas: string[] = [];
  for (let m = inicio; m + MINUTOS_CITA <= fin; m += MINUTOS_CITA) {
    franjas.push(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
  }
  return franjas;
}

export function esFranjaValida(fecha: string, hora: string): boolean {
  return /^\d{2}:\d{2}$/.test(hora) && franjasDelDia(fecha).includes(hora);
}

export function aMinutos(hora: string): number {
  const [h, m] = hora.split(':').map(Number);
  return h * 60 + m;
}

// Fecha de hoy en Europe/Madrid como 'YYYY-MM-DD'.
export function hoyMadrid(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

// Próximos DIAS_ANTELACION días reservables (sin domingos), como 'YYYY-MM-DD'.
export function diasReservables(): string[] {
  const dias: string[] = [];
  const cursor = new Date(`${hoyMadrid()}T00:00:00Z`);
  for (let i = 0; i < DIAS_ANTELACION; i++) {
    const fecha = cursor.toISOString().slice(0, 10);
    if (horarioDelDia(fecha)) dias.push(fecha);
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return dias;
}