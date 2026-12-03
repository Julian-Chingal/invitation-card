export type Guest = {
  id: string;
  nombre: string;
  max: number;
  asistencia: string; // '' | 'si' | 'no'
  confirmados: number;
};

// Datos de prueba: se usan solo si SHEETS_URL no está definida.
// shortcut: el mock vive en memoria, se reinicia en cada cold start; solo para desarrollo.
const mock: Record<string, Guest> = {
  'familia-perez': { id: 'familia-perez', nombre: 'Familia Pérez', max: 4, asistencia: '', confirmados: 0 },
  'juan-gomez': { id: 'juan-gomez', nombre: 'Juan Gómez', max: 1, asistencia: '', confirmados: 0 },
};

const URL = import.meta.env.SHEETS_URL;
const KEY = import.meta.env.SHEETS_KEY;

export async function getGuest(id: string): Promise<Guest | null> {
  if (!URL) return mock[id] ?? null;
  const r = await fetch(`${URL}?id=${encodeURIComponent(id)}&key=${encodeURIComponent(KEY)}`);
  const j = await r.json();
  return j.guest ?? null;
}

export async function saveRsvp(id: string, asistencia: 'si' | 'no', confirmados: number, mensaje: string) {
  if (!URL) {
    Object.assign(mock[id], { asistencia, confirmados });
    return;
  }
  const r = await fetch(URL, {
    method: 'POST',
    body: JSON.stringify({ key: KEY, id, asistencia, confirmados, mensaje }),
  });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
}
