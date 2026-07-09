<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\GoogleAuthController;
use App\Http\Controllers\Api\PemupukanController;
use App\Http\Controllers\Api\PenyiramanController;
use App\Http\Controllers\Api\PanenController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\GrafikController;
use App\Http\Controllers\Api\RiwayatController;
use App\Http\Controllers\Api\BlokKebunController;

// Public routes
Route::post('/auth/login', [AuthController::class, 'login']);
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/google', [GoogleAuthController::class, 'handleGoogleLogin']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/profile', [AuthController::class, 'profile']);
    Route::get('/me', [AuthController::class, 'me']);

    // Petani only routes
    Route::middleware('role:petani')->group(function () {
        Route::get('/blok-kebun', [BlokKebunController::class, 'index']);
        Route::apiResource('pemupukan', PemupukanController::class)->only(['index', 'store', 'show', 'update', 'destroy']);
        Route::apiResource('penyiraman', PenyiramanController::class)->only(['index', 'store', 'show', 'update', 'destroy']);
        Route::apiResource('panen', PanenController::class)->only(['index', 'store', 'show', 'update', 'destroy']);
    });

    // Pemilik only routes
    Route::middleware('role:pemilik')->group(function () {
        Route::get('/dashboard', [DashboardController::class, 'summary']);
        Route::get('/grafik/panen', [GrafikController::class, 'panen']);
        Route::get('/grafik/aktivitas', [GrafikController::class, 'aktivitas']);
        Route::get('/riwayat', [RiwayatController::class, 'index']);
    });
});
