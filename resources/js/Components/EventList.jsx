import EventCard from "./EventCard";
import NoResults from "./NoResults";
import Pagination from "./Pagination";

export default function EventList({ events, onClearFilters }) {
    return (
        <section
            id="eventos"
            className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
        >
            <div className="mb-8 flex items-end justify-between gap-4">
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Próximos eventos
                </h2>
                <span className="font-mono text-sm text-slate-400">
                    {events.total} {events.total === 1 ? "evento" : "eventos"}
                </span>
            </div>

            {events.data.length > 0 ? (
                <>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {events.data.map((event) => (
                            <EventCard key={event.id} {...event} />
                        ))}
                    </div>
                    <Pagination links={events.links} />
                </>
            ) : (
                <NoResults onClearFilters={onClearFilters} />
            )}
        </section>
    );
}