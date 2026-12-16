export const gym = {
  name: 'Atenas Gym',
  street: 'Carrera 15 #39-57',
  city: 'Cali, Valle del Cauca',
  phone: '311 398 9665',
  whatsapp: 'https://wa.me/573113989665',
  maps: 'https://www.google.com/maps/search/?api=1&query=Atenas+Gym+Carrera+15+%2339-57+Cali',
  mapsEmbed: 'https://www.google.com/maps?q=Carrera+15+%2339-57,+Cali,+Valle+del+Cauca&output=embed',
  instagram: 'https://www.instagram.com/atenasgymcali/',
  facebook: 'https://www.facebook.com/ATENASGYM',
};

// Ruta a un archivo de /public respetando la base del sitio (GitHub Pages sirve en /atenas-gym/).
export const url = (p: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + p;

export const waLink = (text: string) => `${gym.whatsapp}?text=${encodeURIComponent(text)}`;

// Planes por duración: `days` alimenta el precio por día del selector.
export const plans = [
  { id: 'dia', name: 'Día', price: 13000, days: 1 },
  { id: 'semana', name: 'Semana', price: 35000, days: 7 },
  { id: '15dias', name: '15 días', price: 50000, days: 15 },
  { id: 'mes', name: '1 mes', price: 78000, days: 30 },
  { id: '2meses', name: '2 meses', price: 145000, days: 60 },
  { id: '3meses', name: '3 meses', price: 204000, days: 90 },
  { id: '6meses', name: '6 meses', price: 378000, days: 180 },
  { id: 'ano', name: '1 año', price: 700000, days: 365 },
];

export const extras = [
  { name: 'Valera 15 días', price: 60000, note: 'Quince ingresos para usar según tu disponibilidad.' },
  { name: 'Plan pareja', price: 73000, note: 'Mensualidad para dos personas; valor por persona.' },
];

// Horario por día de la semana (0 = domingo), en horas decimales hora de Cali.
export const hours = [
  { day: 'Lunes', short: 'Lun', open: 5, close: 23 },
  { day: 'Martes', short: 'Mar', open: 5, close: 23 },
  { day: 'Miércoles', short: 'Mié', open: 5, close: 23 },
  { day: 'Jueves', short: 'Jue', open: 5, close: 23 },
  { day: 'Viernes', short: 'Vie', open: 5, close: 23 },
  { day: 'Sábado', short: 'Sáb', open: 8, close: 15 },
  { day: 'Domingo', short: 'Dom', open: 9, close: 14 },
  { day: 'Festivos', short: 'Fest', open: 9, close: 14 },
];

export const cop = (n: number) => '$' + n.toLocaleString('es-CO').replace(/,/g, '.');

export const fmtHour = (h: number) => {
  const suffix = h >= 12 ? 'p.m.' : 'a.m.';
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:00 ${suffix}`;
};
