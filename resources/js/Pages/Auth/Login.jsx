import { Head, Link, useForm } from '@inertiajs/react';

export default function Login() {
  const { data, setData, post, processing, errors, reset } = useForm({
    email: '',
    password: '',
    remember: false,
  });

  const enviar = (e) => {
    e.preventDefault();
    post('/login', { onFinish: () => reset('password') });
  };

  const campo =
    'w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500';

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <Head title="Iniciar sesión" />
      <div className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-2xl p-8">
        <Link href="/" className="flex items-center gap-2 mb-6">
          <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center font-bold text-white">
            T
          </span>
          <span className="text-xl font-bold text-white">TechConnect</span>
        </Link>

        <h1 className="text-2xl font-bold text-white mb-1">Iniciar sesión</h1>
        <p className="text-sm font-mono text-slate-400 mb-6">Accedé a tu panel</p>

        <form onSubmit={enviar} className="space-y-4" noValidate>
          <div>
            <label className="block text-sm text-slate-300 mb-1" htmlFor="email">Email</label>
            <input id="email" type="email" value={data.email} className={campo}
              onChange={(e) => setData('email', e.target.value)} autoFocus />
            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-1" htmlFor="password">Contraseña</label>
            <input id="password" type="password" value={data.password} className={campo}
              onChange={(e) => setData('password', e.target.value)} />
            {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
          </div>

          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input type="checkbox" checked={data.remember}
              onChange={(e) => setData('remember', e.target.checked)} />
            Recordarme
          </label>

          <button type="submit" disabled={processing}
            className="w-full rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 py-2.5 font-semibold text-white hover:opacity-90 disabled:opacity-50">
            {processing ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>

        <p className="text-sm text-slate-400 mt-6 text-center">
          ¿No tenés cuenta?{' '}
          <Link href="/register" className="text-cyan-400 hover:underline">Registrate</Link>
        </p>
      </div>
    </div>
  );
}