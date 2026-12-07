<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Event;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EventController extends Controller
{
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

    public function show(Event $event): Response
    {
        $event->load(['category:id,name,slug,icon', 'user:id,name']);

        return Inertia::render('Events/Show', [
            'event' => $event,
        ]);
    }
}