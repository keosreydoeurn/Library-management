<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'author',
        'isbn',
        'published_year',
        'genre',
        'description',
        'available',
        'cover_image',
        'copies'
    ];

    protected $casts = [
        'available' => 'boolean',
        'published_year' => 'integer',
        'copies' => 'integer'
    ];
}
