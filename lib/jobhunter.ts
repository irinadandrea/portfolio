// Carga Python en el navegador (Pyodide) y le pasa los archivos de JobHunter.

const PYODIDE = "https://cdn.jsdelivr.net/npm/pyodide@314.0.8/";
const FILES = ["models", "database", "exporter", "demo", "web"];

export type Job = {
  id: number | null;
  title: string;
  company: string;
  location: string;
  modality: string;
  url: string;
  salary: string;
  level: string;
  source: string;
  status: string;
  favorite: boolean;
  notes: string;
  applied_at: string;
  created_at: string;
};

export type Filters = [text: string, status: string, favorites: boolean];

export type View = {
  jobs: Job[];
  stats: { total: number; applied: number; by_status: Record<string, number> };
};

export type Options = { statuses: Record<string, string>; modalities: string[] };

type Actions = {
  options: { args: []; result: Options };
  view: { args: Filters; result: View };
  save: { args: [Job]; result: number };
  set_status: { args: [id: number, status: string]; result: null };
  toggle_favorite: { args: [id: number]; result: null };
  delete: { args: [id: number]; result: null };
  export: { args: Filters; result: string };
};

export type Run = <A extends keyof Actions>(action: A, ...args: Actions[A]["args"]) => Actions[A]["result"];

type Pyodide = {
  FS: { mkdirTree(path: string): void; writeFile(path: string, data: string): void };
  runPython(code: string): unknown;
};

export async function loadJobHunter(): Promise<Run> {
  const [module, ...sources] = await Promise.all([
    import(/* webpackIgnore: true */ /* turbopackIgnore: true */ `${PYODIDE}pyodide.mjs`),
    ...FILES.map(async (name) => {
      const response = await fetch(`/demos/jobhunter/py/${name}.py`);
      if (!response.ok) throw new Error(`No se pudo bajar ${name}.py`);
      return response.text();
    }),
  ]);
  const python: Pyodide = await module.loadPyodide({ indexURL: PYODIDE });

  python.FS.mkdirTree("/app");
  FILES.forEach((name, i) => python.FS.writeFile(`/app/${name}.py`, sources[i]));
  const run = python.runPython(
    "import sys; sys.path.insert(0, '/app'); from web import run; run",
  ) as (action: string, args: string) => string;

  return (action, ...args) => {
    const { result, error } = JSON.parse(run(action, JSON.stringify(args)));
    if (error) throw new Error(error);
    return result;
  };
}
