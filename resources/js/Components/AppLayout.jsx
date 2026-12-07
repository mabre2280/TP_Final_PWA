import { usePage } from "@inertiajs/react";
import Header from "./Header";
import Footer from "./Footer";

export default function AppLayout({ children }) {
  const { flash } = usePage().props;

  return (
    <div className="flex min-h-screen flex-col bg-slate-900 text-slate-100">
      <Header />
      <main className="flex-1">
        {flash?.success && (
          <div className="mx-auto mt-6 max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
              {flash.success}
            </div>
          </div>
        )}
        {children}
      </main>
      <Footer />
    </div>
  );
}