import { Link } from "@inertiajs/react";

const traducir = (label) =>
  label
    .replace("Previous", "Anterior")
    .replace("Next", "Siguiente")
    .replace("&laquo;", "«")
    .replace("&raquo;", "»");

export default function Pagination({ links }) {
  if (!links || links.length <= 3) return null;

  return (
    <nav aria-label="Paginación" className="mt-10 flex flex-wrap justify-center gap-2">
      {links.map((link, i) =>
        link.url ? (
          <Link
            key={i}
            href={link.url}
            preserveScroll
            className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition-all ${
              link.active
                ? "border-transparent bg-linear-to-br from-cyan-500 to-blue-600 text-white"
                : "border-slate-700 bg-slate-800 text-slate-300 hover:border-cyan-500/50 hover:text-white"
            }`}
          >
            {traducir(link.label)}
          </Link>
        ) : (
          <span
            key={i}
            className="rounded-lg border border-slate-800 px-3.5 py-2 text-sm text-slate-600"
          >
            {traducir(link.label)}
          </span>
        )
      )}
    </nav>
  );
}