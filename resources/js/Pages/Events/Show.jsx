import { Head, Link } from "@inertiajs/react";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import { formatoFecha, formatoPrecio } from "../../utils/formatos";

export default function Show({ event }) {
    const esGratis = Number(event.price) === 0;

    return (
        <div className="flex min-h-screen flex-col bg-slate-900 text-slate-100">
            <Head title={`${event.title} | TechConnect`} />

            <Header />
            <main className="flex-1">
                <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-cyan-400"
                    >
                        ← Volver a los eventos
                    </Link>

                    <article className="mt-6 overflow-hidden rounded-2xl border border-slate-700 bg-slate-800 shadow-2xl shadow-cyan-500/10">
                        {event.image_url ? (
                            <img
                                src={event.image_url}
                                alt={event.title}
                                className="aspect-video w-full object-cover"
                            />
                        ) : (
                            <div className="flex aspect-video w-full items-center justify-center bg-slate-700 font-mono text-slate-500">
                                Sin imagen
                            </div>
                        )}

                        <div className="p-6 sm:p-8">
                            <span className="rounded-full bg-slate-900/80 px-3 py-1 text-xs font-semibold text-cyan-300">
                                {event.category?.icon} {event.category?.name}
                            </span>

                            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                                {event.title}
                            </h1>

                            <p className="mt-4 text-lg leading-relaxed text-slate-300">
                                {event.description}
                            </p>

                            <dl className="mt-8 grid gap-6 border-t border-slate-700 pt-6 sm:grid-cols-4">
                                <div>
                                    <dt className="text-sm text-slate-400">Fecha</dt>
                                    <dd className="mt-1 font-semibold text-white">
                                        {formatoFecha(event.date)}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-slate-400">Lugar</dt>
                                    <dd className="mt-1 font-semibold text-white">
                                        {event.location}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-slate-400">Precio</dt>
                                    <dd
                                        className={`mt-1 font-mono text-lg font-bold ${
                                            esGratis ? "text-emerald-400" : "text-white"
                                        }`}
                                    >
                                        {formatoPrecio(event.price)}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-slate-400">Organiza</dt>
                                    <dd className="mt-1 font-semibold text-white">
                                        {event.user?.name}
                                    </dd>
                                </div>
                            </dl>
                        </div>
                    </article>
                </div>
            </main>
            <Footer />
        </div>
    );
}