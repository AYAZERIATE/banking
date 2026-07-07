<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\CardsController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\SettingController;
use App\Http\Controllers\AuthController;

// Dashboard endpoint
Route::get('/dashboard', [DashboardController::class, 'index']);

// Cards endpoints (avoid broken cardscontroller.php)
Route::get('/cards', [CardsController::class, 'index']);
Route::get('/cards/{id}', [CardsController::class, 'show']);
Route::patch('/cards/{id}/freeze', [CardsController::class, 'freeze']);

// Transactions endpoints
Route::apiResource('transactions', TransactionController::class);

// Settings endpoint
Route::get('/settings', [SettingController::class, 'index']);



Route::post('/register',[AuthController::class,'register']);
Route::post('/login',[AuthController::class,'login']);

Route::middleware('auth:sanctum')->group(function (){

    Route::post('/logout',[AuthController::class,'logout']);

    Route::get('/user',[AuthController::class,'user']);

});
