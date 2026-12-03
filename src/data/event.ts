// Fase 2: reemplazar con los datos reales.
export const event = {
  novios: 'Emilce & Rodrigo',
  fecha: '2026-03-20T16:00:00-05:00',
  fechaTexto: 'Sábado 20 de marzo de 2026',
  rsvpLimite: '2026-02-15T23:59:59-05:00',
  dressCode: 'Etiqueta formal · tonos tierra, burdeos o dorado',
  regalos: 'Tu presencia es nuestro mejor regalo. Si deseas obsequiarnos algo, tendremos lluvia de sobres.',
  lugares: [
    { titulo: 'Ceremonia', hora: '4:00 p.m.', lugar: 'Iglesia San José', dir: 'Cra. 7 #10-20', mapa: 'https://maps.google.com' },
    { titulo: 'Recepción', hora: '6:00 p.m.', lugar: 'Hacienda Los Olivos', dir: 'Km 5 vía La Calera', mapa: 'https://maps.google.com' },
  ],
  itinerario: [
    ['4:00 p.m.', 'Ceremonia'],
    ['5:30 p.m.', 'Cóctel de bienvenida'],
    ['7:00 p.m.', 'Cena'],
    ['9:00 p.m.', 'Baile'],
  ],
  musica: '/music.mp3', // coloca tu archivo en public/music.mp3
} as const;
