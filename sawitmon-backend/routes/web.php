<?php

use Illuminate\Support\Facades\Route;

// Web routes: This is a pure API backend - all logic is in routes/api.php
// Frontend is served separately by React (Vite on port 5173)
// Root endpoint returns JSON status (no HTML/Blade templates)

Route::get('/', function () {
    return response()->json([
        'message' => 'SawitMON API Backend',
        'version' => '1.0.0',
        'status' => 'running',
        'documentation' => 'All API endpoints are under /api/* - see routes/api.php',
    ]);
});
