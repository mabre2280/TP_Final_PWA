<?php

namespace App\Policies;

use App\Models\Event;
use App\Models\User;

class EventPolicy
{
    // ¿Puede ver todos los eventos en el panel? (Administrador)
    public function viewAny(User $user): bool
    {
        return $user->hasPermission('events.view-any');
    }

    public function create(User $user): bool
    {
        return $user->hasPermission('events.create');
    }

    public function update(User $user, Event $event): bool
    {
        return $user->hasPermission('events.update-any')
            || ($user->hasPermission('events.update-own') && $event->user_id === $user->id);
    }

    public function delete(User $user, Event $event): bool
    {
        return $user->hasPermission('events.delete-any')
            || ($user->hasPermission('events.delete-own') && $event->user_id === $user->id);
    }
}