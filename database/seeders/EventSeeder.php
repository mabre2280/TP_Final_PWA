<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Event;
use App\Models\User;
use Illuminate\Database\Seeder;

class EventSeeder extends Seeder
{
    public function run(): void
    {
        $organizadores = User::whereHas('roles', fn ($q) => $q->where('name', 'organizador'))->get();
        $categorias = Category::pluck('id', 'slug');

        $events = [
            [
                'title' => 'Hackathon de Inteligencia Artificial',
                'description' => '48 horas para armar en equipo un prototipo que use IA para resolver un problema real. Incluye mentores y premios.',
                'category' => 'hackathons',
                'date' => '2026-11-14',
                'location' => 'Buenos Aires',
                'image' => '/images/events/hackathon_ia.webp',
                'price' => 0,
            ],
            [
                'title' => 'React Conf Argentina',
                'description' => 'Un día completo de charlas sobre React, rendimiento y arquitectura de aplicaciones con speakers de la región.',
                'category' => 'conferencias',
                'date' => '2026-11-21',
                'location' => 'Córdoba',
                'image' => '/images/events/react_conf_argentina.webp',
                'price' => 45000,
            ],
            [
                'title' => 'Git y GitHub desde cero',
                'description' => 'Aprendé a versionar tu código, trabajar con ramas y colaborar mediante pull requests. Ideal para quienes recién empiezan.',
                'category' => 'talleres',
                'date' => '2026-11-18',
                'location' => 'Online',
                'image' => '/images/events/taller_git_github.webp',
                'price' => 0,
            ],
            [
                'title' => 'Meetup de Node.js',
                'description' => 'Encuentro mensual de la comunidad con dos charlas relámpago sobre APIs y herramientas del ecosistema Node.js.',
                'category' => 'meetups',
                'date' => '2026-11-12',
                'location' => 'Rosario',
                'image' => '/images/events/meetup_nodejs.webp',
                'price' => 0,
            ],
            [
                'title' => 'Introducción a la ciberseguridad',
                'description' => 'Charla abierta sobre las amenazas más comunes en aplicaciones web y buenas prácticas para prevenirlas.',
                'category' => 'charlas',
                'date' => '2026-11-25',
                'location' => 'Mendoza',
                'image' => '/images/events/charla_ciberseguridad.webp',
                'price' => 0,
            ],
            [
                'title' => 'Tailwind CSS y diseño responsive',
                'description' => 'Taller práctico para construir interfaces adaptables a celular, tablet y escritorio usando clases utilitarias.',
                'category' => 'talleres',
                'date' => '2026-12-02',
                'location' => 'Online',
                'image' => '/images/events/taller_tailwind_responsive.webp',
                'price' => 8000,
            ],
            [
                'title' => 'Game Jam Patagonia',
                'description' => 'Crea un videojuego completo en un fin de semana a partir de una temática sorpresa. Equipos de hasta cuatro personas.',
                'category' => 'hackathons',
                'date' => '2026-12-05',
                'location' => 'La Plata',
                'image' => '/images/events/game_jam_patagonia.webp',
                'price' => 5000,
            ],
            [
                'title' => 'Cloud para principiantes',
                'description' => 'Charla introductoria sobre servidores, contenedores y servicios en la nube, con ejemplos de despliegue de una app.',
                'category' => 'charlas',
                'date' => '2026-12-09',
                'location' => 'Online',
                'image' => '/images/events/charla_cloud_principiantes.webp',
                'price' => 0,
            ],
            [
                'title' => 'DevOps Day',
                'description' => 'Jornada sobre integración continua, automatización y monitoreo, con casos reales de equipos de desarrollo.',
                'category' => 'conferencias',
                'date' => '2026-12-12',
                'location' => 'Buenos Aires',
                'image' => '/images/events/devops_day.webp',
                'price' => 60000,
            ],
            [
                'title' => 'Meetup de Python y Datos',
                'description' => 'Espacio para compartir proyectos de análisis de datos y automatización con Python. Abierto a todos los niveles.',
                'category' => 'meetups',
                'date' => '2026-12-16',
                'location' => 'Tucumán',
                'image' => '/images/events/meetup_python-datos.webp',
                'price' => 0,
            ],
        ];

        foreach ($events as $i => $event) {
            Event::create([
                'user_id'     => $organizadores[$i % $organizadores->count()]->id,
                'category_id' => $categorias[$event['category']],
                'title'       => $event['title'],
                'description' => $event['description'],
                'date'        => $event['date'],
                'location'    => $event['location'],
                'image'       => $event['image'],
                'price'       => $event['price'],
            ]);
        }
    }
}
