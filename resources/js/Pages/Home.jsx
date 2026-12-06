import { Head } from '@inertiajs/react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <Head title="Inicio" />
      <div className="text-center">
        <span className="inline-flex w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 items-center justify-center text-2xl font-bold text-white">
          T
        </span>
        <h1 className="mt-4 text-3xl font-bold text-white">TechConnect</h1>
        <p className="mt-2 font-mono text-cyan-400">Inertia + React funcionando</p>
      </div>
    </div>
  );
}