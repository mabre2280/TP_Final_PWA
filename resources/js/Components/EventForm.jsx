import { useState } from "react";
import { Link, useForm } from "@inertiajs/react";

const input =
  "w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-slate-100 placeholder-slate-500 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500";

function Campo({ label, name, error, children }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm text-slate-300">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
    </div>
  );
}

export default function EventForm({ event = null, categories }) {
  const esEdicion = Boolean(event);
  const [preview, setPreview] = useState(null);

  const { data, setData, post, processing, errors } = useForm({
    _method: esEdicion ? "put" : "post",
    title: event?.title ?? "",
    description: event?.description ?? "",
    date: event?.date ?? "",
    location: event?.location ?? "",
    price: event?.price ?? "",
    category_id: event?.category_id ?? "",
    image: null,
  });

  const enviar = (e) => {
    e.preventDefault();
    // Con archivos se envía por POST + _method=put (PHP no lee archivos en un PUT real)
    post(esEdicion ? `/events/${event.id}` : "/events", { forceFormData: true });
  };

  const elegirImagen = (e) => {
    const archivo = e.target.files[0] ?? null;
    setData("image", archivo);
    setPreview(archivo ? URL.createObjectURL(archivo) : null);
  };

  const imagenMostrada = preview ?? event?.image_url;

  return (
    <form onSubmit={enviar} noValidate className="space-y-5 rounded-2xl border border-slate-700 bg-slate-800 p-6 sm:p-8">
      <Campo label="Título" name="title" error={errors.title}>
        <input id="title" type="text" value={data.title} className={input}
          onChange={(e) => setData("title", e.target.value)} />
      </Campo>

      <Campo label="Descripción" name="description" error={errors.description}>
        <textarea id="description" rows={5} value={data.description} className={input}
          onChange={(e) => setData("description", e.target.value)} />
      </Campo>

      <div className="grid gap-5 sm:grid-cols-2">
        <Campo label="Fecha" name="date" error={errors.date}>
          <input id="date" type="date" value={data.date} className={input}
            onChange={(e) => setData("date", e.target.value)} />
        </Campo>

        <Campo label="Lugar" name="location" error={errors.location}>
          <input id="location" type="text" value={data.location} className={input}
            onChange={(e) => setData("location", e.target.value)} />
        </Campo>

        <Campo label="Precio (ARS, 0 = gratis)" name="price" error={errors.price}>
          <input id="price" type="number" min="0" step="0.01" value={data.price} className={input}
            onChange={(e) => setData("price", e.target.value)} />
        </Campo>

        <Campo label="Categoría" name="category_id" error={errors.category_id}>
          <select id="category_id" value={data.category_id} className={input}
            onChange={(e) => setData("category_id", e.target.value)}>
            <option value="">Elegí una categoría</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </Campo>
      </div>

      <Campo label="Imagen (JPG, PNG o WEBP, máx. 2 MB)" name="image" error={errors.image}>
        {imagenMostrada && (
          <img src={imagenMostrada} alt="Vista previa"
            className="mb-3 aspect-video w-full max-w-sm rounded-lg border border-slate-700 object-cover" />
        )}
        <input id="image" type="file" accept=".jpg,.jpeg,.png,.webp"
          onChange={elegirImagen}
          className="block w-full text-sm text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-cyan-500/10 file:px-4 file:py-2 file:font-semibold file:text-cyan-300 hover:file:bg-cyan-500 hover:file:text-white" />
        {esEdicion && (
          <p className="mt-1 text-xs text-slate-500">Dejalo vacío para conservar la imagen actual.</p>
        )}
      </Campo>

      <div className="flex items-center gap-3 pt-2">
        <button type="submit" disabled={processing}
          className="rounded-lg bg-linear-to-r from-cyan-500 to-blue-600 px-6 py-2.5 font-semibold text-white hover:opacity-90 disabled:opacity-50">
          {processing ? "Guardando..." : esEdicion ? "Guardar cambios" : "Crear evento"}
        </button>
        <Link href="/dashboard" className="text-sm text-slate-400 hover:text-white">
          Cancelar
        </Link>
      </div>
    </form>
  );
}