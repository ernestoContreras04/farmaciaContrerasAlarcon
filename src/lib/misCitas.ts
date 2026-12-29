// «Mis citas» vive en el dispositivo: se guardan los IDs de evento y se leen de Google Calendar por ID.
const MIS_CITAS_KEY = 'farmaciaMisCitas';
const MAX_IDS_LOCALES = 50;

export function guardarIdLocal(id: string) {
  try {
    const ids = leerIdsLocales();
    if (!ids.includes(id)) {
      ids.unshift(id);
      localStorage.setItem(MIS_CITAS_KEY, JSON.stringify(ids.slice(0, MAX_IDS_LOCALES)));
    }
  } catch {
    // localStorage no disponible (modo privado, etc.): la cita se crea igual.
  }
}

export function borrarIdLocal(id: string) {
  try {
    const ids = leerIdsLocales().filter(x => x !== id);
    localStorage.setItem(MIS_CITAS_KEY, JSON.stringify(ids));
  } catch {
    // sin localStorage no hay nada que limpiar
  }
}

export function leerIdsLocales(): string[] {
  try {
    const ids = JSON.parse(localStorage.getItem(MIS_CITAS_KEY) || '[]');
    return Array.isArray(ids) ? ids.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}