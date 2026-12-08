<?php

namespace App\Http\Controllers;

use App\Http\Requests\EventRequest;
use App\Models\Category;
use App\Models\Event;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;
use Inertia\Response;

class EventController extends Controller
{
    // ---------- Público ----------

        public function index(Request $request): Response
    {
        // Se validan los filtros de la URL. valid() devuelve solo los que pasaron:
        // un valor inválido se ignora en vez de romper la página.
        $f = Validator::make($request->query(), [
            'search'    => ['nullable', 'string', 'max:100'],
            'category'  => ['nullable', 'string', 'max:100'],
            'price_min' => ['nullable', 'numeric', 'min:0'],
            'price_max' => ['nullable', 'numeric', 'min:0'],
            'date_from' => ['nullable', 'date_format:Y-m-d'],
            'date_to'   => ['nullable', 'date_format:Y-m-d'],
            'location'  => ['nullable', 'string', 'max:100'],
        ])->valid();

        $search    = trim((string) ($f['search'] ?? ''));
        $category  = $f['category'] ?? null;
        $location  = $f['location'] ?? null;
        $priceMin  = $f['price_min'] ?? null;
        $priceMax  = $f['price_max'] ?? null;
        $dateFrom  = $f['date_from'] ?? null;
        $dateTo    = $f['date_to'] ?? null;

        // Si el usuario puso los rangos al revés, se corrigen
        if ($priceMin !== null && $priceMax !== null && (float) $priceMin > (float) $priceMax) {
            [$priceMin, $priceMax] = [$priceMax, $priceMin];
        }
        if ($dateFrom !== null && $dateTo !== null && $dateFrom > $dateTo) {
            [$dateFrom, $dateTo] = [$dateTo, $dateFrom];
        }

        $events = Event::with('category:id,name,slug,icon')
            ->when($search !== '', fn ($q) => $q->where('title', 'like', "%{$search}%"))
            ->when($category, fn ($q) => $q->whereHas(
                'category',
                fn ($c) => $c->where('slug', $category)
            ))
            ->when($location, fn ($q) => $q->where('location', $location))
            ->when($priceMin !== null, fn ($q) => $q->where('price', '>=', $priceMin))
            ->when($priceMax !== null, fn ($q) => $q->where('price', '<=', $priceMax))
            ->when($dateFrom !== null, fn ($q) => $q->whereDate('date', '>=', $dateFrom))
            ->when($dateTo !== null, fn ($q) => $q->whereDate('date', '<=', $dateTo))
            ->orderBy('date')
            ->paginate(6)
            ->withQueryString();

        return Inertia::render('Events/Index', [
            'events'     => $events,
            'categories' => Category::orderBy('id')->get(['id', 'name', 'slug', 'icon']),
            'locations'  => Event::select('location')->distinct()->orderBy('location')->pluck('location'),
            'filters'    => [
                'search'    => $search,
                'category'  => $category,
                'location'  => $location,
                'price_min' => $priceMin,
                'price_max' => $priceMax,
                'date_from' => $dateFrom,
                'date_to'   => $dateTo,
            ],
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