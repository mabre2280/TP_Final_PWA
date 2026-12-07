import { Link, router, usePage } from "@inertiajs/react";

export default function Header() {
  const { auth } = usePage().props;

  return (
    <header className="border-b border-slate-800 bg-slate-800 text-slate-100 sticky top-0 z-50 backdrop-blur-md bg-opacity-90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-cyan-500 to-blue-600 font-mono text-xl font-black text-white shadow-lg shadow-cyan-500/20">
            T
          </div>
          <span className="text-xl font-bold tracking-tight bg-linear-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Tech<span className="text-cyan-400">Connect</span>
          </span>
        </Link>

        {/* Navegación */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="text-cyan-400 transition-colors">
            Inicio
          </Link>
          <a href="/#eventos" className="text-slate-300 hover:text-white transition-colors">
            Eventos
          </a>
          <a href="#" className="text-slate-300 hover:text-white transition-colors flex items-center gap-1">
            Favoritos
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-slate-400">
              0
            </span>
          </a>
        </nav>

        {/* Sesión */}
        <div className="flex items-center gap-3 text-sm">
          {auth.user ? (
            <>
              <Link href="/dashboard" className="text-slate-300 hover:text-cyan-400">
                Mi panel
              </Link>
              <span className="hidden font-mono text-slate-500 sm:inline">{auth.user.name}</span>
              <button
                onClick={() => router.post("/logout")}
                className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 font-medium text-slate-200 transition-all hover:border-red-400 hover:text-red-400 active:scale-95"
              >
                Salir
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-slate-300 hover:text-cyan-400">
                Ingresar
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-linear-to-r from-cyan-500 to-blue-600 px-4 py-2 font-semibold text-white transition-all hover:opacity-90 active:scale-95"
              >
                Registrarme
              </Link>
            </>
          )}
        </div>

      </div>
    </header>
  );
}