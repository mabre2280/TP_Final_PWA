import { useState } from "react";

const input =
  "w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500";

function Campo({ label, htmlFor, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1 block text-xs font-medium text-slate-400">
        {label}
      </label>
      {children}
    </div>
  );
}

export default function AdvancedFilters({ valores, locations, onApply, onClear }) {
  const activos = Object.values(valores).filter((v) => v !== "").length;

  const [abierto, setAbierto] = useState(activos > 0);
  const [borrador, setBorrador] = useState(valores);

  const cambiar = (campo, valor) => setBorrador((b) => ({ ...b, [campo]: valor }));

  const enviar = (e) => {
    e.preventDefault();
    onApply(borrador);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => setAbierto((a) => !a)}
        aria-expanded={abierto}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-300 transition-all hover:border-cyan-500/50 hover:text-white"
      >
        <span aria-hidden="true">⚙️</span>
        Filtros avanzados
        {activos > 0 && (
          <span className="rounded-full bg-cyan-500 px-2 py-0.5 text-xs font-bold text-slate-900">
            {activos}
          </span>
        )}
        <span aria-hidden="true">{abierto ? "▲" : "▼"}</span>
      </button>

      {abierto && (
        <form
          onSubmit={enviar}
          className="mt-3 rounded-2xl border border-slate-700 bg-slate-800 p-5"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <Campo label="Precio mínimo (ARS)" htmlFor="price_min">
              <input id="price_min" type="number" min="0" step="any" className={input}
                value={borrador.price_min}
                onChange={(e) => cambiar("price_min", e.target.value)} />
            </Campo>

            <Campo label="Precio máximo (ARS)" htmlFor="price_max">
              <input id="price_max" type="number" min="0" step="any" className={input}
                value={borrador.price_max}
                onChange={(e) => cambiar("price_max", e.target.value)} />
            </Campo>

            <Campo label="Fecha desde" htmlFor="date_from">
              <input id="date_from" type="date" className={input}
                value={borrador.date_from}
                onChange={(e) => cambiar("date_from", e.target.value)} />
            </Campo>

            <Campo label="Fecha hasta" htmlFor="date_to">
              <input id="date_to" type="date" className={input}
                value={borrador.date_to}
                onChange={(e) => cambiar("date_to", e.target.value)} />
            </Campo>

            <Campo label="Lugar" htmlFor="location">
              <select id="location" className={input}
                value={borrador.location}
                onChange={(e) => cambiar("location", e.target.value)}>
                <option value="">Todos los lugares</option>
                {locations.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </Campo>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="submit"
              className="rounded-lg bg-linear-to-r from-cyan-500 to-blue-600 px-5 py-2 text-sm font-semibold text-white hover:opacity-90">
              Aplicar filtros
            </button>
            <button type="button" onClick={onClear}
              className="text-sm text-slate-400 hover:text-white">
              Limpiar filtros avanzados
            </button>
          </div>
        </form>
      )}
    </section>
  );
}