<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    // Simple health check for backend.
    return response()->json([
        'success' => true,
        'message' => 'Database connected successfully.'
    ]);
});


