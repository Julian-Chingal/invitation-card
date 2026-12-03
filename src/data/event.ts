// Todo el contenido de la invitación se configura aquí (Fase 2: reemplazar con datos reales).
export const event = {
  novia: 'Emilce',
  novio: 'Rodrigo',
  fecha: '2027-03-20T16:00:00-05:00', // la fecha mostrada y la cuenta regresiva salen de aquí
  rsvpLimite: '2027-02-15T23:59:59-05:00',
  musica: '/music.mp3', // coloca tu archivo en public/music.mp3

  invitacion: {
    encabezado: 'Con la bendición de Dios y de nuestros padres',
    texto: 'tenemos el honor de invitarte a celebrar el día más especial de nuestras vidas',
  },
  padresNovia: ['María Elena Pérez', 'Carlos Alberto Gómez'],
  padresNovio: ['Rosa Marina Díaz', 'Luis Fernando Ruiz'],

  lugar: {
    nombre: 'Hacienda Los Olivos',
    direccion: 'Km 5 vía La Calera, Cundinamarca',
    mapaConsulta: 'Hacienda Los Olivos, La Calera, Colombia', // lo que se busca en Google Maps
    foto: '/novios.webp', // placeholder: reemplazar por la foto del recinto
    fotoPosicion: 'center 12%', // object-position de la foto
  },

  // icono: arco | brindis | anillos | pastel | fuegos  (archivos public/icono-*.webp)
  itinerario: [
    { hora: '3:30 p.m.', titulo: 'Recepción', icono: 'brindis' },
    { hora: '4:00 p.m.', titulo: 'Entrada', icono: 'arco' },
    { hora: '4:30 p.m.', titulo: 'Ceremonia', icono: 'anillos' },
    { hora: '6:30 p.m.', titulo: 'Banquete', icono: 'pastel' },
    { hora: '9:00 p.m.', titulo: 'Fiesta', icono: 'fuegos' },
  ],

  vestimenta: {
    titulo: 'Etiqueta formal',
    descripcion: 'Trajes oscuros y vestidos largos o de cóctel elegante. Una noche para vestir con distinción.',
    colores: [
      { nombre: 'Rosa pálido', hex: '#EBCFCB' },
      { nombre: 'Salvia', hex: '#C9D3BC' },
      { nombre: 'Azul polvo', hex: '#C3D0DD' },
      { nombre: 'Lavanda', hex: '#D7CCE2' },
      { nombre: 'Melocotón', hex: '#F2D3B8' },
    ],
    reservado: 'Te pedimos reservar el blanco y el marfil para la novia, y el burdeos para el cortejo.',
  },
} as const;
