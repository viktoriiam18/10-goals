<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\GoalController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/goals/multiple', [GoalController::class, 'storeMultiple']);
    Route::get('/goals/today', [GoalController::class, 'getTodayGoals']);
    Route::post('/store-fcm-token', [UserController::class, 'storeFcmToken']);
    Route::put('/user/profile', [UserController::class, 'updateProfile']);
    Route::put('/user/change-password', [UserController::class, 'changePassword']);
    // Add this route to get goals by date
    Route::get('/goals/by-date', [GoalController::class, 'getGoalsByDate']);

    // Add this route to allow users to delete their own account
    Route::delete('/user/delete-account', [UserController::class, 'deleteAccount']);
});

Route::post('/register', [AuthController::class, 'register']);
Route::post('/forgot-password', [AuthController::class, 'sendPasswordResetEmail']);
Route::post('/reset-password', [AuthController::class, 'resetPassword']);

//Create a new goal
Route::post('/goals', [GoalController::class, 'store']);

// Retrieve all goals
Route::get('/goals', [GoalController::class, 'index']);

// Retrieve a specific goal
Route::get('/goals/{goal}', [GoalController::class, 'show']);

// Update a specific goal
Route::put('/goals/{goal}', [GoalController::class, 'update']);

// Delete a specific goal
Route::delete('/goals/{goal}', [GoalController::class, 'destroy']);


Route::get('/test', function () {
    return response()->json(['message' => 'Test route works']);
});

Route::post('/login', [AuthController::class, 'login']);



