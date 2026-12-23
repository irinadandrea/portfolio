"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { formatTime, nextOpenDays, quote, sampleBookings, services, slotsFor, type Booking } from "@/lib/turnos";

const KEY = "bella-piel-turnos";
const money = (n: number) => `$${Math.round(n).toLocaleString("es-AR")}`;
const dayLabel = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("es-AR", opts);

type Mine = Booking & { service: string; name: string; total: number };

function load(): Mine[] {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function save(list: Mine[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {}
}

export function BookingDemo() {
  const [days, setDays] = useState<string[]>([]);
  const [mine, setMine] = useState<Mine[]>([]);
  const [serviceId, setServiceId] = useState(services[0].id);
  const [date, setDate] = useState("");
  const [start, setStart] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [vip, setVip] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [done, setDone] = useState<Mine | null>(null);

  // Las fechas dependen del reloj del visitante, así que se calculan en el navegador
  useEffect(() => {
    const next = nextOpenDays(new Date());
    setDays(next);
    setDate(next[0]);
    setMine(load().filter((b) => next.includes(b.date)));
  }, []);

  const service = services.find((s) => s.id === serviceId)!;
  const taken = useMemo(() => [...sampleBookings(days), ...mine], [days, mine]);
  const slots = useMemo(() => (date ? slotsFor(date, service.minutes, taken) : []), [date, service, taken]);
  const price = quote(service.price, vip, coupon);
  const couponBad = coupon.trim() !== "" && !quote(service.price, false, coupon).hasDiscount;

  const confirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (start === null || !slots.some((s) => s.start === start && s.free)) return;
    const booking: Mine = { date, start, minutes: service.minutes, service: service.name, name: name.trim(), total: price.total };
    const list = [...mine, booking];
    setMine(list);
    save(list);
    setDone(booking);
    setStart(null);
  };

  const cancel = (b: Mine) => {
    const list = mine.filter((x) => x !== b);
    setMine(list);
    save(list);
    if (done === b) setDone(null);
  };

  const step = "text-sm font-semibold text-[#8a3b55]";
  const field = "mt-1.5 w-full rounded-lg border border-[#e0c9cf] bg-white px-3 py-2.5 text-base text-[#33202a] placeholder:text-[#8b727b]";
  const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8a3b55]";

  return (
    <div className="min-h-screen bg-[#fbf3f3] text-[#33202a]">
      <header className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-5">
        <span className="text-xl font-bold">Bella Piel <span className="font-normal text-[#8a3b55]">Turnos</span></span>
        <Link href="/#projects" className={`rounded text-sm underline underline-offset-4 ${focus}`}>
          ← Volver al portfolio
        </Link>
      </header>
      <p className="bg-[#f1dfe2] px-5 py-2.5 text-center text-sm">
        Demo: el negocio y la agenda son ficticios. Las reservas se guardan solo en tu navegador.
      </p>

      <main className="mx-auto max-w-5xl px-5 py-10">
        <h1 className="text-3xl font-bold leading-tight sm:text-4xl">Reservá tu turno</h1>
        <p className="mt-2 text-[#6b525c]">Elegí el tratamiento y mirá qué horarios quedan libres.</p>

        <form onSubmit={confirm} className="mt-8 grid gap-10 lg:grid-cols-[1fr_340px]">
          <div className="min-w-0 space-y-9">
            <fieldset>
              <legend className={step}>Tratamiento</legend>
              <div className="mt-3 divide-y divide-[#ead6da] overflow-hidden rounded-xl border border-[#e0c9cf] bg-white">
                {services.map((s) => (
                  <label key={s.id} className={`flex cursor-pointer items-center gap-3 px-4 py-3.5 ${s.id === serviceId ? "bg-[#fae9ec]" : ""}`}>
                    <input
                      type="radio"
                      name="service"
                      checked={s.id === serviceId}
                      onChange={() => { setServiceId(s.id); setStart(null); }}
                      className="h-4 w-4 shrink-0 accent-[#8a3b55]"
                    />
                    <span className="flex-1">
                      <span className="block font-semibold">{s.name}</span>
                      <span className="text-sm text-[#6b525c]">{s.minutes} min</span>
                    </span>
                    <span className="font-semibold tabular-nums">{money(s.price)}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div role="group" aria-labelledby="dia">
              <p id="dia" className={step}>Día</p>
              <div className="mt-3 grid min-h-[4.5rem] grid-cols-3 gap-2 sm:grid-cols-6">
                {days.map((d) => (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={d === date}
                    onClick={() => { setDate(d); setStart(null); }}
                    className={`rounded-lg border px-2 py-2.5 text-center ${focus} ${d === date ? "border-[#8a3b55] bg-[#8a3b55] text-white" : "border-[#e0c9cf] bg-white hover:border-[#8a3b55]"}`}
                  >
                    <span className="block text-sm">{dayLabel(d, { weekday: "short" })}</span>
                    <span className="block font-semibold">{dayLabel(d, { day: "numeric", month: "numeric" })}</span>
                  </button>
                ))}
              </div>
            </div>

            <div role="group" aria-labelledby="hora">
              <p id="hora" className={step}>Horario</p>
              <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
                {slots.map((s) => (
                  <button
                    key={s.start}
                    type="button"
                    disabled={!s.free}
                    aria-pressed={s.start === start}
                    aria-label={`${formatTime(s.start)}${s.free ? "" : ", ocupado"}`}
                    onClick={() => setStart(s.start)}
                    className={`rounded-lg border py-2.5 tabular-nums ${focus} ${
                      !s.free
                        ? "cursor-not-allowed border-transparent bg-[#f1e4e6] text-[#8b727b] line-through"
                        : s.start === start
                          ? "border-[#8a3b55] bg-[#8a3b55] font-semibold text-white"
                          : "border-[#e0c9cf] bg-white hover:border-[#8a3b55]"
                    }`}
                  >
                    {formatTime(s.start)}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-sm text-[#6b525c]">Los tachados se superponen con un turno ya tomado.</p>
            </div>
          </div>

          <div className="h-fit rounded-xl border border-[#e0c9cf] bg-white p-5">
            <label className="block text-sm font-semibold">
              Nombre
              <input value={name} onChange={(e) => setName(e.target.value)} required pattern=".*\S.*" maxLength={60} className={`${field} ${focus} font-normal`} />
            </label>
            <label className="mt-4 block text-sm font-semibold">
              Cupón (opcional)
              <input value={coupon} onChange={(e) => setCoupon(e.target.value)} maxLength={20} placeholder="Probá con PROMO20" aria-describedby="cupon" className={`${field} ${focus} font-normal`} />
            </label>
            <p id="cupon" aria-live="polite" className="mt-1 min-h-5 text-sm text-[#a02c2c]">{couponBad ? "Ese cupón no es válido." : ""}</p>
            <label className="mt-2 flex items-center gap-2.5 text-sm">
              <input type="checkbox" checked={vip} onChange={(e) => setVip(e.target.checked)} className="h-4 w-4 accent-[#8a3b55]" />
              Soy clienta VIP
            </label>

            <dl className="mt-5 space-y-1.5 border-t border-[#ead6da] pt-4 text-sm tabular-nums">
              <div className="flex justify-between"><dt>Precio base</dt><dd>{money(service.price)}</dd></div>
              {price.hasDiscount && (
                <div className="flex justify-between text-[#2d6a45]"><dt>Descuento 20%</dt><dd>-{money(price.discount)}</dd></div>
              )}
              <div className="flex justify-between"><dt>IVA 21%</dt><dd>{money(price.tax)}</dd></div>
              <div className="flex justify-between pt-1.5 text-lg font-bold"><dt>Total</dt><dd>{money(price.total)}</dd></div>
            </dl>

            <button
              type="submit"
              disabled={start === null}
              className={`mt-5 w-full rounded-lg bg-[#8a3b55] px-4 py-3 font-semibold text-white hover:bg-[#742f46] disabled:cursor-not-allowed disabled:bg-[#d9c3c9] disabled:text-[#5d454f] ${focus}`}
            >
              {start === null ? "Elegí un horario" : `Reservar a las ${formatTime(start)}`}
            </button>
            <p role="status" className="mt-3 text-sm font-semibold text-[#2d6a45]">
              {done && `Listo, ${done.name}. Te esperamos el ${dayLabel(done.date, { weekday: "long", day: "numeric", month: "long" })} a las ${formatTime(done.start)}.`}
            </p>
          </div>
        </form>

        {mine.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold">Tus turnos</h2>
            <ul className="mt-3 divide-y divide-[#ead6da] rounded-xl border border-[#e0c9cf] bg-white">
              {mine.map((b) => (
                <li key={`${b.date}-${b.start}`} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
                  <span>
                    <span className="block font-semibold">{b.service}</span>
                    <span className="text-sm text-[#6b525c]">
                      {dayLabel(b.date, { weekday: "long", day: "numeric", month: "long" })}, {formatTime(b.start)} a {formatTime(b.start + b.minutes)}. {money(b.total)}
                    </span>
                  </span>
                  <button type="button" onClick={() => cancel(b)} className={`rounded py-1 text-sm underline underline-offset-4 ${focus}`}>Cancelar turno</button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}
