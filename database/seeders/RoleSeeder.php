<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        $permisos = [
            'events.create'     => 'Crear eventos',
            'events.view-any'   => 'Ver todos los eventos en el panel',
            'events.update-own' => 'Editar eventos propios',
            'events.delete-own' => 'Eliminar eventos propios',
            'events.update-any' => 'Editar cualquier evento',
            'events.delete-any' => 'Eliminar cualquier evento',
        ];

        foreach ($permisos as $name => $label) {
            Permission::firstOrCreate(['name' => $name], ['label' => $label]);
        }

        $organizador = Role::firstOrCreate(['name' => 'organizador'], ['label' => 'Organizador']);
        $admin       = Role::firstOrCreate(['name' => 'administrador'], ['label' => 'Administrador']);

        $organizador->permissions()->sync(
            Permission::whereIn('name', ['events.create', 'events.update-own', 'events.delete-own'])->pluck('id')
        );

        $admin->permissions()->sync(Permission::pluck('id'));
    }
}