import type { APIRoute } from 'astro';
import { getGuest, saveRsvp } from '../../lib/sheets';
import { event } from '../../data/event';

const json = (o: object, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json' } });

export const POST: APIRoute = async ({ request }) => {
  let b: any;
  try { b = await request.json(); } catch { return json({ error: 'Solicitud inválida' }, 400); }

  const guest = await getGuest(String(b.id ?? ''));
  if (!guest) return json({ error: 'Invitado no encontrado' }, 404);
  if (guest.asistencia) return json({ error: 'Tu respuesta ya fue registrada' }, 409);
  if (Date.now() > Date.parse(event.rsvpLimite)) return json({ error: 'El plazo de confirmación terminó' }, 403);

  const asistencia = b.asistencia === 'si' ? 'si' : b.asistencia === 'no' ? 'no' : null;
  if (!asistencia) return json({ error: 'Respuesta inválida' }, 400);
  const confirmados = asistencia === 'si' ? Number(b.confirmados) : 0;
  if (!Number.isInteger(confirmados) || confirmados < 0 || confirmados > guest.max)
    return json({ error: 'Número de acompañantes inválido' }, 400);

  try {
    await saveRsvp(guest.id, asistencia, confirmados, String(b.mensaje ?? '').slice(0, 300));
  } catch {
    return json({ error: 'No se pudo guardar, intenta de nuevo' }, 502);
  }
  return json({ ok: true });
};
