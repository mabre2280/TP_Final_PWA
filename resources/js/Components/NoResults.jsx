
export default function NoResultados({ onClearFilters }) {
    return (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-700 bg-slate-800/50 px-6 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-800 text-cyan-400">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="h-7 w-7"
                    aria-hidden="true"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607ZM13.5 10.5h-6"
                    />
                </svg>
            </div>

            <h3 className="mt-5 text-xl font-bold text-white">
                No encontramos eventos
            </h3>
            <p className="mt-2 max-w-md text-slate-400">
                Ningún evento coincide con tu búsqueda o con la categoría
                elegida. Probá con otro nombre o quitá los filtros.
            </p>

            <button
                type="button"
                onClick={onClearFilters}
                className="mt-6 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-5 py-2.5 text-sm font-semibold text-cyan-300 transition-all hover:bg-cyan-500 hover:text-white active:scale-95"
            >
                Limpiar filtros
            </button>
        </div>
    );
}