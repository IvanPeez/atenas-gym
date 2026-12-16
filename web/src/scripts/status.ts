import { hours, fmtHour } from '../data/gym';

// Índice del horario de festivos dentro de `hours`.
export const HOLIDAY = 7;

// Fecha y hora actual en Cali, independiente de la zona del visitante.
export function caliNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Bogota',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  const date = new Date(Date.UTC(get('year'), get('month') - 1, get('day')));
  return { date, weekday: date.getUTCDay(), hour: get('hour') + get('minute') / 60 };
}

// ---- Festivos de Colombia (Ley 51 de 1983, "Ley Emiliani") ----
const DAY = 86_400_000;
const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d));
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * DAY);
const key = (d: Date) => d.toISOString().slice(0, 10);
// Traslada al lunes siguiente si no cae en lunes.
const toMonday = (d: Date) => addDays(d, (8 - d.getUTCDay()) % 7);

function easter(y: number) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  return utc(y, month, ((h + l - 7 * m + 114) % 31) + 1);
}

const cache = new Map<number, Map<string, string>>();
export function holidays(y: number) {
  if (cache.has(y)) return cache.get(y)!;
  const e = easter(y);
  const list: [Date, string][] = [
    [utc(y, 1, 1), 'Año Nuevo'],
    [toMonday(utc(y, 1, 6)), 'Día de los Reyes Magos'],
    [toMonday(utc(y, 3, 19)), 'Día de San José'],
    [addDays(e, -3), 'Jueves Santo'],
    [addDays(e, -2), 'Viernes Santo'],
    [utc(y, 5, 1), 'Día del Trabajo'],
    [addDays(e, 43), 'Ascensión del Señor'],
    [addDays(e, 64), 'Corpus Christi'],
    [addDays(e, 71), 'Sagrado Corazón'],
    [toMonday(utc(y, 6, 29)), 'San Pedro y San Pablo'],
    [utc(y, 7, 20), 'Día de la Independencia'],
    [utc(y, 8, 7), 'Batalla de Boyacá'],
    [toMonday(utc(y, 8, 15)), 'Asunción de la Virgen'],
    [toMonday(utc(y, 10, 12)), 'Día de la Raza'],
    [toMonday(utc(y, 11, 1)), 'Todos los Santos'],
    [toMonday(utc(y, 11, 11)), 'Independencia de Cartagena'],
    [utc(y, 12, 8), 'Inmaculada Concepción'],
    [utc(y, 12, 25), 'Navidad'],
  ];
  const map = new Map(list.map(([d, n]) => [key(d), n]));
  cache.set(y, map);
  return map;
}

export const holidayName = (d: Date) => holidays(d.getUTCFullYear()).get(key(d));

// Índice en `hours` para una fecha: lunes = 0 … domingo = 6, festivo = 7.
export const scheduleIndex = (d: Date) => (holidayName(d) ? HOLIDAY : (d.getUTCDay() + 6) % 7);

export function openStatus() {
  const { date, hour } = caliNow();
  const i = scheduleIndex(date);
  const holiday = holidayName(date);
  const today = hours[i];
  const tag = holiday ? 'Festivo · ' : '';
  let text: string;
  let open = false;
  if (hour >= today.open && hour < today.close) {
    open = true;
    text = `${tag}Abierto ahora · cierra ${fmtHour(today.close)}`;
  } else if (hour < today.open) {
    text = `${tag}Cerrado · abre a las ${fmtHour(today.open)}`;
  } else {
    const tomorrow = addDays(date, 1);
    const next = hours[scheduleIndex(tomorrow)];
    const nextTag = holidayName(tomorrow) ? ' (festivo)' : '';
    text = `${tag}Cerrado · abre mañana${nextTag} ${fmtHour(next.open)}`;
  }
  return { open, index: i, hour, holiday, text };
}

export function paintStatus() {
  const s = openStatus();
  document.querySelectorAll<HTMLElement>('[data-open-status]').forEach((el) => {
    el.textContent = s.text;
    el.dataset.open = String(s.open);
  });
  return s;
}
