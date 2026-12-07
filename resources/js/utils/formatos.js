// Convierte "2026-11-14" en "14 nov 2026".
// Se agrega T00:00:00 para que JavaScript use la hora local y no corra el día.
export function formatoFecha(isoDate) {
    const dia = String(isoDate).slice(0, 10);
    return new Date(`${dia}T00:00:00`).toLocaleDateString("es-AR", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

// 0 se muestra como "Gratis"; el resto como moneda en pesos.
// Number() porque Laravel envía el precio decimal como texto
export function formatoPrecio(price) {
    const monto = Number(price);
    if (monto === 0) return "Gratis";
    return monto.toLocaleString("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0,
    });
}