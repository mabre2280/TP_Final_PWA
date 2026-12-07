import { useRef, useState } from "react";
import { Head, router } from "@inertiajs/react";
import Header from "../../Components/Header";
import Hero from "../../Components/Hero";
import CategoryList from "../../Components/CategoryList";
import SearchBar from "../../Components/SearchBar";
import EventList from "../../Components/EventList";
import Footer from "../../Components/Footer";

const TODOS = { id: 0, name: "Todos", slug: "todos", icon: "🌐" };

export default function Index({ events, categories, filters }) {
    const [busqueda, setBusqueda] = useState(filters.search ?? "");
    const temporizador = useRef(null);

    // El servidor es la fuente de verdad de la categoría activa
    const categoriaActual = filters.category ?? "todos";

    // Pide al servidor la lista filtrada (vuelve a la página 1)
    function pedirEventos(search, category) {
        router.get(
            "/",
            {
                search: search || undefined,
                category: category && category !== "todos" ? category : undefined,
            },
            { preserveState: true, preserveScroll: true, replace: true }
        );
    }

    // Espera 300 ms sin escribir antes de consultar, para no pedir en cada letra
    function handleBusqueda(valor) {
        setBusqueda(valor);
        clearTimeout(temporizador.current);
        temporizador.current = setTimeout(
            () => pedirEventos(valor, categoriaActual),
            300
        );
    }

    function handleCategoria(slug) {
        clearTimeout(temporizador.current);
        pedirEventos(busqueda, slug);
    }

    function handleClearFilters() {
        clearTimeout(temporizador.current);
        setBusqueda("");
        pedirEventos("", "todos");
    }

    return (
        <div className="flex min-h-screen flex-col bg-slate-900 text-slate-100">
            <Head title="Eventos | TechConnect" />

            <Header />
            <main className="flex-1">
                <Hero />

                <CategoryList
                    categorias={[TODOS, ...categories]}
                    categoriaSeleccionada={categoriaActual}
                    onSelectCategory={handleCategoria}
                />

                <SearchBar value={busqueda} onChange={handleBusqueda} />

                <EventList events={events} onClearFilters={handleClearFilters} />
            </main>
            <Footer />
        </div>
    );
}