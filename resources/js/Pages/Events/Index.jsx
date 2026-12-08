import { useRef, useState } from "react";
import { Head, router } from "@inertiajs/react";
import Header from "../../Components/Header";
import Hero from "../../Components/Hero";
import CategoryList from "../../Components/CategoryList";
import SearchBar from "../../Components/SearchBar";
import AdvancedFilters from "../../Components/AdvancedFilters";
import EventList from "../../Components/EventList";
import Footer from "../../Components/Footer";

const TODOS = { id: 0, name: "Todos", slug: "todos", icon: "🌐" };

const AVANZADOS_VACIOS = {
    price_min: "",
    price_max: "",
    date_from: "",
    date_to: "",
    location: "",
};

export default function Index({ events, categories, locations, filters }) {
    const [busqueda, setBusqueda] = useState(filters.search ?? "");
    const temporizador = useRef(null);

    // El servidor es la fuente de verdad de lo que está aplicado
    const categoriaActual = filters.category ?? "todos";
    const avanzadosActuales = {
        price_min: filters.price_min ?? "",
        price_max: filters.price_max ?? "",
        date_from: filters.date_from ?? "",
        date_to: filters.date_to ?? "",
        location: filters.location ?? "",
    };

    // Arma la URL con todos los filtros y pide la lista al servidor (vuelve a la página 1)
    function pedirEventos({
        search = busqueda,
        category = categoriaActual,
        avanzados = avanzadosActuales,
    } = {}) {
        const params = {
            search,
            category: category !== "todos" ? category : "",
            ...avanzados,
        };

        // Se descartan los filtros vacíos para que la URL quede limpia
        const limpios = Object.fromEntries(
            Object.entries(params).filter(([, v]) => v !== "" && v != null)
        );

        router.get("/", limpios, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }

    // Espera 300 ms sin escribir antes de consultar, para no pedir en cada letra
    function handleBusqueda(valor) {
        setBusqueda(valor);
        clearTimeout(temporizador.current);
        temporizador.current = setTimeout(() => pedirEventos({ search: valor }), 300);
    }

    function handleCategoria(slug) {
        clearTimeout(temporizador.current);
        pedirEventos({ category: slug });
    }

    function handleAvanzados(avanzados) {
        clearTimeout(temporizador.current);
        pedirEventos({ avanzados });
    }

    function handleLimpiarAvanzados() {
        clearTimeout(temporizador.current);
        pedirEventos({ avanzados: AVANZADOS_VACIOS });
    }

    function handleClearFilters() {
        clearTimeout(temporizador.current);
        setBusqueda("");
        pedirEventos({ search: "", category: "todos", avanzados: AVANZADOS_VACIOS });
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

                {/* La key hace que el panel se reinicie si los filtros cambian desde afuera */}
                <AdvancedFilters
                    key={JSON.stringify(avanzadosActuales)}
                    valores={avanzadosActuales}
                    locations={locations}
                    onApply={handleAvanzados}
                    onClear={handleLimpiarAvanzados}
                />

                <EventList events={events} onClearFilters={handleClearFilters} />
            </main>
            <Footer />
        </div>
    );
}