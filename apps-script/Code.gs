// Pegar en Extensiones > Apps Script del Google Sheet. Implementar > Aplicación web
// (Ejecutar como: yo · Acceso: cualquiera). Copiar la URL en SHEETS_URL.
// Columnas (fila 1 = encabezados):
// A id | B nombre | C max_acompanantes | D asistencia | E acompanantes_confirmados | F mensaje | G fecha_respuesta
const KEY = 'CAMBIA_ESTA_CLAVE'; // misma que SHEETS_KEY

const sh = () => SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
const out = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

function find(id) {
  const v = sh().getDataRange().getValues();
  for (let i = 1; i < v.length; i++) if (String(v[i][0]) === id) return { row: i + 1, v: v[i] };
  return null;
}

function doGet(e) {
  if (e.parameter.key !== KEY) return out({ error: 'auth' });
  const f = find(e.parameter.id);
  return out({
    guest: f && { id: f.v[0], nombre: f.v[1], max: Number(f.v[2]) || 0, asistencia: f.v[3], confirmados: Number(f.v[4]) || 0 },
  });
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.key !== KEY) return out({ error: 'auth' });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const f = find(d.id);
    if (!f) return out({ error: 'no encontrado' });
    if (f.v[3]) return out({ error: 'bloqueado' });
    sh().getRange(f.row, 4, 1, 4).setValues([[d.asistencia, d.confirmados, d.mensaje, new Date()]]);
    return out({ ok: true });
  } finally {
    lock.releaseLock();
  }
}
