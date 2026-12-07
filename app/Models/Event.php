<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Event extends Model
{
    protected $fillable = [
        'user_id',
        'category_id',
        'title',
        'description',
        'date',
        'location',
        'image',
        'price',
    ];

    // image_url viaja siempre a React junto con el resto de los datos
    protected $appends = ['image_url'];

    protected function casts(): array
    {
        return [
            'date'  => 'date:Y-m-d',
            'price' => 'decimal:2',
        ];
    }

    
    // imagenes (guardadas en storage/public)
        protected function imageUrl(): Attribute
    {
        return Attribute::get(function () {
            if (! $this->image) {
                return null;
            }

            return Str::startsWith($this->image, ['http://', 'https://', '/'])
                ? $this->image
                : '/storage/' . $this->image;
        });
    }

    // Borra el archivo solo si fue subido por la app (las del seeder viven en /public/images)
    public function deleteStoredImage(): void
    {
        if ($this->image && ! Str::startsWith($this->image, ['http://', 'https://', '/'])) {
            Storage::disk('public')->delete($this->image);
        }
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }
}