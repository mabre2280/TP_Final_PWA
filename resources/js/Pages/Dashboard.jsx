import { Head, Link, router, usePage } from '@inertiajs/react';

export default function Dashboard() {
  const { auth } = usePage().props;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-8">
      <Head title="Dashboard" />
      <h1 className="text-2xl font-bold">Hola, {auth.user.name} 👋</h1>
      <p className="font-mono text-slate-400 mt-2">Panel en construcción (Consigna 3)</p>
      <div className="mt-6 flex gap-4">
        <Link href="/" className="text-cyan-400 hover:underline">Ir al inicio</Link>
        <button onClick={() => router.post('/logout')} className="text-red-400 hover:underline">
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}