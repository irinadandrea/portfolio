// Motor de turnos de la demo de Estética Bella Piel.
// Usa las reglas de negocio del proyecto: cupo disponible, descuento VIP o cupón, e IVA.

export type Service = { id: string; name: string; price: number; minutes: number };
export type Booking = { date: string; start: number; minutes: number };

export const services: Service[] = [
  { id: "facial", name: "Limpieza facial profunda", price: 8000, minutes: 60 },
  { id: "laser", name: "Depilación láser + Perfilado de cejas", price: 12000, minutes: 90 },
  { id: "masaje", name: "Masaje descontracturante", price: 6000, minutes: 60 },
];

export const IVA = 0.21;
export const DISCOUNT = 0.2;
export const VALID_COUPON = "PROMO20";

const OPEN = 10 * 60; // 10:00
const CLOSE = 18 * 60; // 18:00
const STEP = 30;

export const formatTime = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

const isoDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const HOLIDAYS = ["01-01", "05-01", "12-25"];

// Próximos días de atención (martes a sábado, sin feriados fijos), a partir de mañana
export function nextOpenDays(from: Date, count = 6): string[] {
  const days: string[] = [];
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    const day = isoDate(d);
    if (d.getDay() >= 2 && !HOLIDAYS.includes(day.slice(5))) days.push(day);
  }
  return days;
}

// Turnos ficticios ya tomados, para que la agenda no aparezca vacía
export function sampleBookings(days: string[]): Booking[] {
  const samples = [[600, 60], [690, 90], [840, 60], [960, 60]];
  return days.flatMap((date, i) =>
    samples.filter((_, j) => (i + j) % 3 !== 0).map(([start, minutes]) => ({ date, start, minutes })),
  );
}

// Dos turnos se superponen si cada uno empieza antes de que termine el otro
export const overlaps = (a: Booking, b: Booking) =>
  a.date === b.date && a.start < b.start + b.minutes && b.start < a.start + a.minutes;

export function slotsFor(date: string, minutes: number, bookings: Booking[]) {
  const slots: { start: number; free: boolean }[] = [];
  for (let start = OPEN; start + minutes <= CLOSE; start += STEP) {
    const candidate = { date, start, minutes };
    slots.push({ start, free: !bookings.some((b) => overlaps(candidate, b)) });
  }
  return slots;
}

export function quote(price: number, vip: boolean, coupon: string) {
  const hasDiscount = vip || coupon.trim().toUpperCase() === VALID_COUPON;
  const discount = hasDiscount ? price * DISCOUNT : 0;
  const tax = (price - discount) * IVA;
  return { hasDiscount, discount, tax, total: price - discount + tax };
}
