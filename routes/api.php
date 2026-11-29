<?php

use App\Http\Controllers\Api\ContactMessageController;
use App\Http\Controllers\Api\GitHubController;
use App\Http\Controllers\Api\PortfolioController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\SkillController;
use App\Http\Controllers\Api\TestimonialController;
use Illuminate\Support\Facades\Route;

// Public Portfolio API routes (no authentication required)
Route::get('/health', fn () => response()->json(['status' => 'ok']));

Route::get('/portfolio', [PortfolioController::class, 'index']);
Route::get('/github/contributions', [GitHubController::class, 'contributions']);
Route::get('/github/tech-stack', [GitHubController::class, 'techStack']);
Route::get('/profile', [PortfolioController::class, 'profile']);
Route::put('/profile', [PortfolioController::class, 'updateProfile']);

Route::apiResource('projects', ProjectController::class);
Route::apiResource('skills', SkillController::class)->except(['show']);
Route::apiResource('testimonials', TestimonialController::class)->except(['show']);

Route::get('/contacts', [ContactMessageController::class, 'index']);
Route::post('/contact', [ContactMessageController::class, 'store']);
Route::post('/contacts', [ContactMessageController::class, 'store']);
Route::patch('/contacts/{contactMessage}/read', [ContactMessageController::class, 'markAsRead']);
Route::delete('/contacts/{contactMessage}', [ContactMessageController::class, 'destroy']);
