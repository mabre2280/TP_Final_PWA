<?php

namespace App\Http\Requests;

use App\Models\Event;
use Illuminate\Foundation\Http\FormRequest;

class EventRequest extends FormRequest
{
    public function authorize(): bool
    {
        $event = $this->route('event'); // null al crear, el evento al editar

        return $event
            ? $this->user()->can('update', $event)
            : $this->user()->can('create', Event::class);
    }

    public function rules(): array
    {
        $esCreacion = $this->isMethod('post');

        return [
            'title'       => ['required', 'string', 'max:255'],
            'description' => ['required', 'string', 'min:20', 'max:2000'],
            'date'        => array_merge(['required', 'date'], $esCreacion ? ['after_or_equal:today'] : []),
            'location'    => ['required', 'string', 'max:255'],
            'price'       => ['required', 'numeric', 'min:0', 'max:99999999'],
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'image'       => [$esCreacion ? 'required' : 'nullable', 'file', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ];
    }

    public function messages(): array
    {
        return [
            'title.required'       => 'El título es obligatorio.',
            'title.max'            => 'El título no puede superar los 255 caracteres.',
            'description.required' => 'La descripción es obligatoria.',
            'description.min'      => 'La descripción debe tener al menos 20 caracteres.',
            'description.max'      => 'La descripción no puede superar los 2000 caracteres.',
            'date.required'        => 'La fecha es obligatoria.',
            'date.date'            => 'La fecha no es válida.',
            'date.after_or_equal'  => 'La fecha no puede ser anterior a hoy.',
            'location.required'    => 'El lugar es obligatorio.',
            'price.required'       => 'El precio es obligatorio (usá 0 si es gratis).',
            'price.numeric'        => 'El precio debe ser un número.',
            'price.min'            => 'El precio no puede ser negativo.',
            'category_id.required' => 'Elegí una categoría.',
            'category_id.exists'   => 'La categoría elegida no existe.',
            'image.required'       => 'La imagen es obligatoria.',
            'image.file'           => 'El archivo de imagen no es válido.',
            'image.mimes'          => 'La imagen debe ser JPG, PNG o WEBP.',
            'image.max'            => 'La imagen no puede pesar más de 2 MB.',
            'image.uploaded'       => 'No se pudo subir la imagen (revisá que pese menos de 2 MB).',
        ];
    }
}
