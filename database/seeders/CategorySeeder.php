<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categorias = [
            ['name' => 'Hackathons',   'slug' => 'hackathons',   'icon' => '🏆'],
            ['name' => 'Charlas',      'slug' => 'charlas',      'icon' => '🎤'],
            ['name' => 'Talleres',     'slug' => 'talleres',     'icon' => '🛠️'],
            ['name' => 'Conferencias', 'slug' => 'conferencias', 'icon' => '🎓'],
            ['name' => 'Meetups',      'slug' => 'meetups',      'icon' => '🤝'],
        ];

        foreach ($categorias as $categoria) {
            Category::firstOrCreate(['slug' => $categoria['slug']], $categoria);
        }
    }
}
