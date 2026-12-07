import { Head } from "@inertiajs/react";
import AppLayout from "../../Components/AppLayout";
import EventForm from "../../Components/EventForm";

export default function Create({ categories }) {
  return (
    <AppLayout>
      <Head title="Nuevo evento | TechConnect" />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-3xl font-bold text-white">Nuevo evento</h1>
        <EventForm categories={categories} />
      </div>
    </AppLayout>
  );
}