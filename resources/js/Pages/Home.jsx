import { Head, Link, usePage } from '@inertiajs/react';

export default function Home() {
  const { auth } = usePage().props;

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <Head title="Inicio" />
      <div className="text-center">
        <span className="inline-flex w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 items-center justify-center text-2xl font-bold text-white">
          T
        </span>
        <h1 className="mt-4 text-3xl font-bold text-white">TechConnect</h1>
        <p className="mt-2 font-mono text-cyan-400">
          {auth.user ? `Sesión iniciada: ${auth.user.name}` : 'Visitante'}
        </p>
        <div className="mt-6 flex justify-center gap-4 text-sm">
          {auth.user ? (
            <Link href="/dashboard" className="text-cyan-400 hover:underline">Ir al panel</Link>
          ) : (
            <>
              <Link href="/login" className="text-cyan-400 hover:underline">Ingresar</Link>
              <Link href="/register" className="text-cyan-400 hover:underline">Registrarme</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}