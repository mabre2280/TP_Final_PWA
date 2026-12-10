# TechConnect

Plataforma web para la publicación y el descubrimiento de **eventos de tecnología**: charlas, talleres, hackathons, conferencias y meetups.

Trabajo Práctico Final Integrador de **Programación Web Avanzada** (Tecnicatura Universitaria en Desarrollo Web). Es la evolución del TP3 (React + Vite) y TP4 (Laravel + Inertia): pasa de ser un listado de solo lectura a una aplicación dinámica, con usuarios, roles y permisos, subida de imágenes y base de datos relacional en MySQL.

## Integrantes

- Breide Marcos
- Leg: FAI-5695

## Descripción del producto

TechConnect reúne en un solo lugar los próximos eventos de la comunidad tecnológica. El usuario puede explorar el listado, filtrar por categoría, buscar por nombre y ver el detalle de cada evento.

## Tecnologías utilizadas

- [Laravel 12](https://laravel.com/) (PHP 8.2 o superior): backend, rutas, controladores y Eloquent.
- [MySQL](https://www.mysql.com/): base de datos (se usa mediante XAMPP).
- [Inertia.js](https://inertiajs.com/): conexión entre Laravel y React sin crear una API.
- [React](https://react.dev/): interfaz con componentes, props y `useState`.
- [Vite](https://vite.dev/): compilación del frontend.
- [Tailwind CSS v4](https://tailwindcss.com/): estilos.


## Funcionalidades

### Navegación pública (sin iniciar sesión)
- Listado de eventos **paginado desde el servidor** (6 por página).
- Búsqueda por nombre y filtro por categoría.
- **Filtros avanzados** (funcionalidad adicional): rango de precios, rango de fechas y lugar, combinables entre sí y con la búsqueda y la categoría. Los filtros viajan por la URL, por lo que se conservan al paginar y se pueden compartir.
- Detalle de cada evento.

### Autenticación manual
- Registro, inicio y cierre de sesión escritos a mano con la fachada `Auth` (sin Breeze ni Jetstream).
- Contraseñas encriptadas con `Hash::make`.
- Regeneración de sesión al iniciar sesión; invalidación de sesión y regeneración del token CSRF al cerrarla.
- Formularios en React con el hook `useForm` de Inertia, mostrando los errores de validación enviados por Laravel.

### Panel privado (`/dashboard`)
- CRUD completo de eventos: crear, editar y eliminar.
- Validación estricta en el servidor (título, descripción, fecha, precio, categoría, imagen, formato y tamaño de imagen) mediante un Form Request.
- Subida de imágenes reales (JPG, PNG, WEBP, máximo 2 MB), guardadas en `storage/app/public/events` con `Storage::disk('public')`.

### Roles, permisos y autorización
- Modelo relacional con 5 tablas: `users`, `roles`, `permissions`, `role_user`, `permission_role`.
- Todo usuario registrado recibe por defecto el rol **Organizador**. El rol **Administrador** se asigna únicamente mediante un Seeder.
- Autorización en el servidor con una **Policy** (`EventPolicy`) que consulta los permisos del usuario.
- La interfaz recibe los permisos por Inertia y oculta los botones de editar y eliminar a quien no corresponda.

| Rol | Qué puede hacer |
|---|---|
| Visitante | Ver el listado y el detalle de los eventos |
| Organizador | Crear eventos; ver, editar y eliminar **solo los suyos** |
| Administrador | Ver, editar y eliminar **cualquier** evento |

---

## Requisitos previos

- PHP 8.2 o superior (`php -v`)
- [Composer](https://getcomposer.org/) (`composer -V`)
- [Node.js](https://nodejs.org/) y npm (`node -v` y `npm -v`)
- [XAMPP](https://www.apachefriends.org/) con el servicio **MySQL** iniciado (Apache solo hace falta para usar phpMyAdmin)

## Instalación paso a paso

1. **Clonar el repositorio**

    ```bash
    git clone [URL DEL REPOSITORIO]
    cd [NOMBRE DE LA CARPETA]
    ```

2. **Instalar dependencias**

    ```bash
    composer install
    npm install
    ```

3. **Crear el archivo de entorno**

    ```bash
    copy .env.example .env
    php artisan key:generate
    ```

4. **Crear la base de datos**

Iniciar MySQL (en XAMPP: botón **Start** de MySQL) y crear una base de datos vacía llamada `techconnect` con cotejamiento `utf8mb4_unicode_ci`. Se puede hacer desde phpMyAdmin (`http://localhost/phpmyadmin`) o por consola:


5. **Configurar las variables de entorno**

Editar el archivo `.env` y dejar estas líneas (por defecto Laravel 12 viene configurado con SQLite, hay que cambiarlo a MySQL):

```env
APP_NAME=TechConnect
APP_LOCALE=es
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=techconnect
DB_USERNAME=root
DB_PASSWORD=
```

Con XAMPP el usuario es `root` y la contraseña va vacía. Si se usa otra configuración de MySQL, ajustar `DB_USERNAME` y `DB_PASSWORD`.

6. **Crear las tablas y cargar los datos de prueba**

  ```bash
  php artisan config:clear
  php artisan migrate:fresh --seed
  ```

Esto crea todas las tablas y carga roles, permisos, usuarios, 5 categorías y 10 eventos de ejemplo.

7. **Enlazar el almacenamiento público**

  ```bash
  php artisan storage:link
  ```

Este paso crea el enlace `public/storage`, necesario para mostrar las imágenes que se suban desde el panel.


8. **Iniciar la aplicación**

Abrir **dos terminales** dentro de la carpeta del proyecto:

  ```bash
  # Terminal 1: servidor de Laravel
  php artisan serve

  # Terminal 2: compilador del frontend (Vite)
  npm run dev
  ```

Abrir en el navegador: **http://localhost:8000**


## Credenciales de prueba

Todos los usuarios tienen la contraseña `password123`.

Administrador: admin@techconnect.test
Organizador: organizador@techconnect.test
Organizador: organizador2@techconnect.test

Los 10 eventos de ejemplo están repartidos entre los dos organizadores, para poder comprobar que cada uno solo gestiona los suyos y que el Administrador gestiona todos.

Para probar el rol por defecto, registrar un usuario nuevo en `/register`: queda automáticamente como Organizador.


## Cómo probar el control de permisos

1. Iniciar sesión como `organizador@techconnect.test`. El panel muestra solo sus eventos.
2. Abrir el detalle de un evento del otro organizador: no aparecen los botones **Editar** ni **Eliminar**.
3. Entrar manualmente a la URL de edición de un evento ajeno (por ejemplo `/events/2/edit`): el servidor responde **403**.
4. Cerrar sesión e iniciar como `admin@techconnect.test`. El panel muestra los 10 eventos con la columna *Organizador*, y se puede editar y eliminar cualquiera.


## Estructura de la base de datos

```
users ──< role_user >── roles ──< permission_role >── permissions

users ──< events >── categories
```

| Tabla | Descripción |
|---|---|
| `users` | Usuarios registrados |
| `roles` | Roles del sistema (`administrador`, `organizador`) |
| `permissions` | Permisos (`events.create`, `events.update-own`, `events.update-any`, etc.) |
| `role_user` | Asignación de roles a usuarios (muchos a muchos) |
| `permission_role` | Asignación de permisos a roles (muchos a muchos) |
| `categories` | Categorías de eventos (nombre, slug, ícono) |
| `events` | Eventos, con claves foráneas `user_id` y `category_id` |

Relaciones Eloquent: un evento *pertenece a* un usuario y a una categoría (`belongsTo`); un usuario y una categoría *tienen muchos* eventos (`hasMany`); usuarios, roles y permisos se vinculan con `belongsToMany`.


## Rutas principales

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| GET | `/` | Público | Listado paginado con búsqueda y filtros |
| GET | `/events/{id}` | Público | Detalle del evento |
| GET / POST | `/register` | Visitantes | Registro |
| GET / POST | `/login` | Visitantes | Inicio de sesión |
| POST | `/logout` | Autenticados | Cierre de sesión |
| GET | `/dashboard` | Autenticados | Panel de gestión |
| GET / POST | `/events/create`, `/events` | Autenticados + Policy | Crear evento |
| GET / PUT | `/events/{id}/edit`, `/events/{id}` | Autenticados + Policy | Editar evento |
| DELETE | `/events/{id}` | Autenticados + Policy | Eliminar evento |


## Estructura del proyecto (archivos principales)

```
app/
  Http/
    Controllers/
      Auth/LoginController.php, RegisterController.php
      DashboardController.php
      EventController.php
    Middleware/HandleInertiaRequests.php   # comparte usuario, roles y permisos con React
    Requests/EventRequest.php              # validaciones de eventos
  Models/                                  # User, Event, Category, Role, Permission
  Policies/EventPolicy.php                 # autorización de eventos
database/
  migrations/
  seeders/                                 # Role, Category, Event y DatabaseSeeder
resources/js/
  Components/                              # Header, Hero, EventCard, EventForm, Pagination, etc.
  Pages/
    Auth/                                  # Login y Register
    Events/                                # Index, Show, Create y Edit
    Dashboard.jsx
  utils/formatos.js
routes/web.php
```
