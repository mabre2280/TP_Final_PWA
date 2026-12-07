import { Head, Link, router, usePage } from "@inertiajs/react";
import AppLayout from "../Components/AppLayout";
import Pagination from "../Components/Pagination";
import { formatoFecha, formatoPrecio } from "../utils/formatos";

export default function Dashboard({ events, viewingAll }) {
  const { auth } = usePage().props;
  const puedeCrear = auth.user.permissions.includes("events.create");
  const esAdmin = auth.user.roles.includes("administrador");

  function eliminar(event) {
    if (window.confirm(`¿Eliminar "${event.title}"? Esta acción no se puede deshacer.`)) {
      router.delete(`/events/${event.id}`, { preserveScroll: true });
    }
  }

  return (
    <AppLayout>
      <Head title="Dashboard | TechConnect" />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">
              {viewingAll ? "Todos los eventos" : "Mi panel"}
            </h1>
            <p className="mt-1 font-mono text-sm text-slate-400">
              Hola, {auth.user.name} ·{" "}
              <span className="text-cyan-400">{esAdmin ? "Administrador" : "Organizador"}</span> ·{" "}
              {events.total} {events.total === 1 ? "evento" : "eventos"}
            </p>
          </div>
          {puedeCrear && (
            <Link href="/events/create"
              className="rounded-lg bg-linear-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90">
              + Nuevo evento
            </Link>
          )}
        </div>

        {events.data.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-800/50 px-6 py-16 text-center text-slate-400">
            Todavía no creaste ningún evento.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-slate-700">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-800 text-slate-400">
                <tr>
                  <th className="px-4 py-3">Evento</th>
                  <th className="px-4 py-3">Categoría</th>
                  {viewingAll && <th className="px-4 py-3">Organizador</th>}
                  <th className="px-4 py-3">Fecha</th>
                  <th className="px-4 py-3">Precio</th>
                  <th className="px-4 py-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {events.data.map((e) => (
                  <tr key={e.id} className="bg-slate-900 hover:bg-slate-800/60">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {e.image_url ? (
                          <img src={e.image_url} alt="" className="h-10 w-16 rounded object-cover" />
                        ) : (
                          <div className="h-10 w-16 rounded bg-slate-700" />
                        )}
                        <Link href={`/events/${e.id}`} className="font-semibold text-white hover:text-cyan-400">
                          {e.title}
                        </Link>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-300">{e.category?.name}</td>
                    {viewingAll && <td className="px-4 py-3 text-slate-300">{e.user?.name}</td>}
                    <td className="px-4 py-3 text-slate-300">{formatoFecha(e.date)}</td>
                    <td className="px-4 py-3 font-mono text-slate-300">{formatoPrecio(e.price)}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-3">
                        {e.can.update && (
                          <Link href={`/events/${e.id}/edit`} className="text-cyan-400 hover:underline">
                            Editar
                          </Link>
                        )}
                        {e.can.delete && (
                          <button onClick={() => eliminar(e)} className="text-red-400 hover:underline">
                            Eliminar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <Pagination links={events.links} />
      </div>
    </AppLayout>
  );
}