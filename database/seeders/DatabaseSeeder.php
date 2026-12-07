<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Primero roles y permisos: los usuarios los necesitan
        $this->call(RoleSeeder::class);

        $rolAdmin       = Role::where('name', 'administrador')->firstOrFail();
        $rolOrganizador = Role::where('name', 'organizador')->firstOrFail();

        // El rol Administrador se asigna SOLO desde este seeder
        $admin = User::create([
            'name'     => 'Administrador',
            'email'    => 'admin@techconnect.test',
            'password' => Hash::make('password123'),
        ]);
        $admin->roles()->attach($rolAdmin);

        $organizador = User::create([
            'name'     => 'Organizador Demo',
            'email'    => 'organizador@techconnect.test',
            'password' => Hash::make('password123'),
        ]);
        $organizador->roles()->attach($rolOrganizador);

        // Segundo organizador, para demostrar que no puede tocar eventos ajenos
        $organizador2 = User::create([
            'name'     => 'Segundo Organizador',
            'email'    => 'organizador2@techconnect.test',
            'password' => Hash::make('password123'),
        ]);
        $organizador2->roles()->attach($rolOrganizador);

        $this->call([
            CategorySeeder::class,
            EventSeeder::class,
        ]);
    }
}