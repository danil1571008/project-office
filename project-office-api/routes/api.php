<?php

use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);

    // Только преподаватель
    Route::middleware('role:teacher')->group(function () {
        Route::get('/periods', fn () => response()->json(['ok' => true]));
        Route::post('/periods', fn () => response()->json(['ok' => true]));
    });

    // Обе роли
    Route::get('/projects', fn () => response()->json(['ok' => true]));
});