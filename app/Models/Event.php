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

    // Sirve para las imágenes del seeder (/images/...), links externos
    // y las que se suban en la Consigna 4 (guardadas en storage/public)
    protected function imageUrl(): Attribute
    {
        return Attribute::get(function () {
            if (! $this->image) {
                return null;
            }

            return Str::startsWith($this->image, ['http://', 'https://', '/'])
                ? $this->image
                : Storage::disk('public')->url($this->image);
        });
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