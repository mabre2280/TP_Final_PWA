<?php

namespace App\Http\Controllers;

use App\Models\Event;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();

        // El Administrador ve todos los eventos; el Organizador, solo los suyos
        $verTodos = Gate::allows('viewAny', Event::class);
        $consulta = $verTodos ? Event::query() : $user->events();

        $events = $consulta
            ->with(['category:id,name', 'user:id,name'])
            ->orderBy('date')
            ->paginate(8)
            ->through(function (Event $event) use ($user) {
                // Lo que puede hacer ESTE usuario con ESTE evento, decidido por la Policy
                $event->setAttribute('can', [
                    'update' => $user->can('update', $event),
                    'delete' => $user->can('delete', $event),
                ]);

                return $event;
            });

        return Inertia::render('Dashboard', [
            'events'     => $events,
            'viewingAll' => $verTodos,
        ]);
    }
}
