<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $events = $request->user()
            ->events()
            ->with('category:id,name')
            ->orderBy('date')
            ->paginate(8);

        return Inertia::render('Dashboard', [
            'events' => $events,
        ]);
    }
}
