<?php

namespace App\Http\Controllers;

use App\Http\Requests\EventRequest;
use App\Models\Category;
use App\Models\Event;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class EventController extends Controller
{
    // ---------- Público ----------

    public function index(Request $request): Response
    {
        $search   = trim((string) $request->query('search', ''));
        $category = $request->query('category');

        $events = Event::with('category:id,name,slug,icon')
            ->when($search !== '', fn ($query) => $query->where('title', 'like', "%{$search}%"))
            ->when($category, fn ($query) => $query->whereHas(
                'category',
                fn ($q) => $q->where('slug', $category)
            ))
            ->orderBy('date')
            ->paginate(6)
            ->withQueryString();

        return Inertia::render('Events/Index', [
            'events'     => $events,
            'categories' => Category::orderBy('id')->get(['id', 'name', 'slug', 'icon']),
            'filters'    => ['search' => $search, 'category' => $category],
        ]);
    }

    public function show(Request $request, Event $event): Response
    {
        $event->load(['category:id,name,slug,icon', 'user:id,name']);
        $user = $request->user(); // null si es un visitante

        return Inertia::render('Events/Show', [
            'event' => $event,
            'can'   => [
                'update' => $user?->can('update', $event) ?? false,
                'delete' => $user?->can('delete', $event) ?? false,
            ],
        ]);
    }

    // ---------- Privado (middleware auth + Policy) ----------

    public function create(): Response
    {
        Gate::authorize('create', Event::class);

        return Inertia::render('Events/Create', [
            'categories' => Category::orderBy('name')->get(['id', 'name']),
        ]);
    }

    // La autorización de store() y update() ocurre en EventRequest::authorize()
    public function store(EventRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['image'] = Storage::disk('public')->putFile('events', $request->file('image'));

        $request->user()->events()->create($data);

        return redirect('/dashboard')->with('success', 'Evento creado correctamente.');
    }

    public function edit(Event $event): Response
    {
        Gate::authorize('update', $event);

        return Inertia::render('Events/Edit', [
            'event'      => $event,
            'categories' => Category::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function update(EventRequest $request, Event $event): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            $event->deleteStoredImage();
            $data['image'] = Storage::disk('public')->putFile('events', $request->file('image'));
        } else {
            unset($data['image']); // conserva la imagen actual
        }

        $event->update($data);

        return redirect('/dashboard')->with('success', 'Evento actualizado correctamente.');
    }

    public function destroy(Event $event): RedirectResponse
    {
        Gate::authorize('delete', $event);

        $event->deleteStoredImage();
        $event->delete();

        return redirect('/dashboard')->with('success', 'Evento eliminado correctamente.');
    }
}