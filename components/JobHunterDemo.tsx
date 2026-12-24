"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { loadJobHunter, type Filters, type Job, type Options, type Run, type View } from "@/lib/jobhunter";

const EMPTY_JOB: Job = {
  id: null, title: "", company: "", location: "", modality: "", url: "", salary: "",
  level: "", source: "", status: "guardada", favorite: false, notes: "", applied_at: "", created_at: "",
};

const button =
  "min-h-11 rounded-md border border-[#d5dbe5] bg-white px-3 text-sm font-medium text-[#1a2130] hover:bg-[#dbe7ff] md:min-h-9";
const primary = "min-h-11 rounded-md bg-[#1f5fd0] px-4 text-sm font-semibold text-white hover:bg-[#184ca8] md:min-h-9";
const field =
  "mt-1 block min-h-11 w-full rounded-md border border-[#d5dbe5] bg-white px-3 text-base text-[#1a2130] md:min-h-9 md:text-sm";
const columns = "md:grid md:grid-cols-[1.5rem_minmax(0,1.6fr)_minmax(0,1fr)_6rem_6rem_6rem] md:items-center md:gap-3";

const shortDate = (value: string) => value.split("-").reverse().join("/");

export function JobHunterDemo() {
  const [run, setRun] = useState<{ call: Run; options: Options } | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(() => {
    setFailed(false);
    loadJobHunter()
      .then((call) => setRun({ call, options: call("options") }))
      .catch(() => setFailed(true));
  }, []);
  useEffect(load, [load]);

  return (
    <div className="min-h-screen bg-[#eef1f6] text-[#1a2130] [color-scheme:light]">
      <div className="mx-auto max-w-6xl px-4 py-5 md:px-6">
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 text-sm">
          <Link href="/#projects" className="font-medium text-[#1f5fd0] underline underline-offset-4">
            Volver al portfolio
          </Link>
          <a href="https://github.com/irinadandrea/JobHunter-AI" className="font-medium text-[#1f5fd0] underline underline-offset-4">
            Ver el código
          </a>
        </div>
        <p className="mt-3 max-w-[75ch] text-sm text-[#566074]">
          JobHunter es una app de escritorio. Esta versión web usa su mismo código Python para guardar, buscar y
          exportar; solo la pantalla está rehecha. Las ofertas son inventadas y los cambios se borran al recargar.
        </p>
        <main className="mt-5">
          {run ? (
            <App {...run} />
          ) : (
            <div role="status" className="grid min-h-80 place-items-center rounded-lg border border-[#d5dbe5] bg-white p-6 text-center">
              {failed ? (
                <div>
                  <p>No se pudo cargar la demo. Revisá tu conexión.</p>
                  <button className={`${primary} mt-4`} onClick={load}>Probar de nuevo</button>
                </div>
              ) : (
                <div>
                  <p className="font-semibold">Abriendo JobHunter…</p>
                  <p className="mt-1 text-sm text-[#566074]">La primera vez descarga Python y tarda unos segundos.</p>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function App({ call, options }: { call: Run; options: Options }) {
  const [filters, setFilters] = useState<Filters>(["", "", false]);
  const [view, setView] = useState<View>(() => call("view", "", "", false));
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [editing, setEditing] = useState<Job | null>(null);

  const [text, status, favorites] = filters;
  const { jobs, stats } = view;
  const selected = jobs.find((job) => job.id === selectedId) ?? null;
  const advanced = stats.by_status.entrevista + stats.by_status.oferta;

  function filter(next: Filters) {
    setFilters(next);
    setView(call("view", ...next));
  }
  const refresh = () => setView(call("view", ...filters));

  function download() {
    const file = new Blob([call("export", ...filters)], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "postulaciones.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="text-2xl font-bold">JobHunter</h1>
        <p className="mr-auto text-sm max-md:w-full md:pl-2 text-[#566074]">
          Enviadas: {stats.applied}. En entrevista u oferta: {advanced}
        </p>
        <button className={button} onClick={download} disabled={!jobs.length}>Exportar CSV</button>
        <button className={primary} onClick={() => setEditing(EMPTY_JOB)}>Nueva oferta</button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {["", ...Object.keys(options.statuses)].map((key) => (
          <button
            key={key}
            aria-pressed={key === status}
            className={key === status ? primary : button}
            onClick={() => filter([text, key, favorites])}
          >
            {options.statuses[key] ?? "Todas"} {key ? stats.by_status[key] : stats.total}
          </button>
        ))}
        <label className="flex min-h-11 items-center gap-2 px-2 text-sm md:ml-auto md:min-h-9">
          <input type="checkbox" className="size-4 accent-[#1f5fd0]" checked={favorites}
            onChange={(event) => filter([text, status, event.target.checked])} />
          Favoritas
        </label>
        <input type="search" aria-label="Buscar ofertas" placeholder="Buscar" value={text}
          className={`${field} mt-0 md:w-56`}
          onChange={(event) => filter([event.target.value, status, favorites])} />
      </div>

      <div className="mt-4 grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_19rem]">
        <section aria-label="Ofertas"
          className={`${selected ? "hidden md:block" : ""} rounded-lg border border-[#d5dbe5] bg-white p-2 md:min-h-[26rem]`}>
          <div aria-hidden className={`hidden px-3 py-2 text-sm font-semibold text-[#566074] ${columns}`}>
            <span>★</span><span>Puesto</span><span>Empresa</span><span>Modalidad</span><span>Estado</span><span>Postulada</span>
          </div>
          <ul>
            {jobs.map((job) => (
              <li key={job.id}>
                <button
                  aria-current={job.id === selectedId || undefined}
                  onClick={() => setSelectedId(job.id)}
                  className={`w-full rounded-md px-3 py-2.5 text-left text-sm ${columns} ${
                    job.id === selectedId ? "bg-[#dbe7ff]" : "hover:bg-[#eef1f6]"}`}
                >
                  <span className="max-md:float-right">{job.favorite && <span role="img" aria-label="Favorita">★</span>}</span>
                  <span className="block font-medium md:truncate">{job.title}</span>
                  <span className="text-[#566074] md:truncate md:text-[#1a2130]">{job.company}</span>
                  <span className="hidden md:block">{job.modality}</span>
                  <span className="max-md:float-right">{options.statuses[job.status]}</span>
                  <span className="hidden tabular-nums md:block">{shortDate(job.applied_at)}</span>
                </button>
              </li>
            ))}
          </ul>
          {!jobs.length && <p className="px-3 py-16 text-center text-[#566074]">No hay ofertas con estos filtros.</p>}
        </section>

        <aside aria-label="Detalle"
          className={`${selected ? "" : "hidden md:grid"} rounded-lg border border-[#d5dbe5] bg-white p-4 md:min-h-[26rem]`}>
          {selected ? (
            <Detail
              job={selected}
              options={options}
              onBack={() => setSelectedId(null)}
              onEdit={() => setEditing(selected)}
              onStatus={(next) => { call("set_status", selected.id!, next); refresh(); }}
              onFavorite={() => { call("toggle_favorite", selected.id!); refresh(); }}
              onDelete={() => {
                if (!confirm(`¿Borrar «${selected.title}» de ${selected.company}?`)) return;
                call("delete", selected.id!);
                refresh();
              }}
            />
          ) : (
            <p className="place-self-center text-center text-[#566074]">Elegí una oferta para ver el detalle.</p>
          )}
        </aside>
      </div>

      {editing && (
        <JobForm
          job={editing}
          options={options}
          onClose={() => setEditing(null)}
          onSave={(job) => {
            const id = call("save", job); // si algo está mal, Python avisa con un error
            setEditing(null);
            setSelectedId(id);
            // Una oferta nueva tiene que verse aunque hubiera filtros puestos.
            if (job.id) refresh();
            else filter(["", "", false]);
          }}
        />
      )}
    </>
  );
}

function Detail({ job, options, onBack, onEdit, onStatus, onFavorite, onDelete }: {
  job: Job; options: Options; onBack(): void; onEdit(): void;
  onStatus(status: string): void; onFavorite(): void; onDelete(): void;
}) {
  const facts = [
    ["Modalidad", job.modality], ["Nivel", job.level], ["Sueldo", job.salary],
    ["Fuente", job.source], ["Postulada el", shortDate(job.applied_at)],
  ].filter(([, value]) => value);

  return (
    <div className="flex flex-col gap-3">
      <button className={`${button} self-start md:hidden`} onClick={onBack}>Volver a la lista</button>
      <div>
        <h2 className="text-lg font-bold text-balance">{job.title}</h2>
        <p className="text-sm text-[#566074]">{[job.company, job.location].filter(Boolean).join(", ")}</p>
      </div>
      <label className="text-sm text-[#566074]">
        Estado
        <select className={field} value={job.status} onChange={(event) => onStatus(event.target.value)}>
          {Object.entries(options.statuses).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
        </select>
      </label>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
        {facts.map(([name, value]) => (
          <div key={name} className="contents">
            <dt className="text-[#566074]">{name}</dt><dd className="break-words">{value}</dd>
          </div>
        ))}
      </dl>
      {job.notes && <p className="rounded-md bg-[#eef1f6] p-3 text-sm break-words whitespace-pre-wrap">{job.notes}</p>}
      {/^https?:\/\//.test(job.url) && (
        <a href={job.url} target="_blank" rel="noreferrer" className={`${primary} grid place-items-center`}>Abrir la oferta</a>
      )}
      <div className="flex gap-2 *:grow *:px-2 *:whitespace-nowrap">
        <button className={button} aria-pressed={job.favorite} onClick={onFavorite}>
          <span aria-hidden>{job.favorite ? "★" : "☆"}</span> Favorita
        </button>
        <button className={button} onClick={onEdit}>Editar</button>
        <button className={`${button} text-[#b3261e]`} onClick={onDelete}>Borrar</button>
      </div>
    </div>
  );
}

function JobForm({ job, options, onClose, onSave }: {
  job: Job; options: Options; onClose(): void; onSave(job: Job): void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState("");
  useEffect(() => dialog.current?.showModal(), []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      onSave({ ...job, ...Object.fromEntries(new FormData(event.currentTarget)) });
    } catch (problem) {
      setError((problem as Error).message);
    }
  }

  const input = (name: keyof Job, label: string, wide = false) => (
    <label className={`text-sm text-[#566074] ${wide ? "sm:col-span-2" : ""}`}>
      {label}
      <input name={name} defaultValue={String(job[name])} className={field} autoComplete="off" />
    </label>
  );

  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="form-title"
      className="m-auto w-[min(36rem,calc(100vw-2rem))] rounded-lg bg-[#eef1f6] p-5 text-[#1a2130] backdrop:bg-black/40">
      <h2 id="form-title" className="text-lg font-bold">{job.id ? "Editar oferta" : "Nueva oferta"}</h2>
      <form onSubmit={submit} noValidate className="mt-3 grid gap-3 sm:grid-cols-2">
        {input("title", "Puesto (obligatorio)")}
        {input("company", "Empresa (obligatorio)")}
        {input("url", "Link de la oferta", true)}
        {input("location", "Ubicación")}
        {input("source", "Dónde la viste")}
        {input("salary", "Sueldo")}
        {input("level", "Nivel")}
        <label className="text-sm text-[#566074]">
          Modalidad
          <select name="modality" defaultValue={job.modality} className={field}>
            <option value="">Sin definir</option>
            {options.modalities.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label className="text-sm text-[#566074]">
          Estado
          <select name="status" defaultValue={job.status} className={field}>
            {Object.entries(options.statuses).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
          </select>
        </label>
        <label className="text-sm text-[#566074] sm:col-span-2">
          Notas
          <textarea name="notes" defaultValue={job.notes} rows={3} className={`${field} py-2`} />
        </label>
        <p role="alert" className="min-h-5 text-sm font-medium text-[#b3261e] sm:col-span-2">{error}</p>
        <button type="button" className={button} onClick={() => dialog.current?.close()}>Cancelar</button>
        <button className={primary}>Guardar</button>
      </form>
    </dialog>
  );
}
