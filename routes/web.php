<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\MenuController;

// ═══════════════════════════════════════════
// AUTH ROUTES
// ═══════════════════════════════════════════
Route::get('/login',    [AuthController::class, 'showLogin'])->name('login');
Route::post('/login',   [AuthController::class, 'login'])->name('login.post');
Route::post('/logout',  [AuthController::class, 'logout'])->name('logout');
Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
Route::post('/register',[AuthController::class, 'register'])->name('register.post');

// ═══════════════════════════════════════════
// TEST ROUTES
// ═══════════════════════════════════════════
Route::get('/test-users', function () {
    $users = \App\Models\User::all();
    return response()->json($users);
});

// ═══════════════════════════════════════════
// PUBLIC API ROUTES
// ═══════════════════════════════════════════
Route::get('/api/users',               [UserController::class, 'apiUsers']);
Route::post('/api/users',              [UserController::class, 'store']);
Route::get('/api/users/stats',         [UserController::class, 'getStats']);
Route::get('/api/users/{id}',          [UserController::class, 'show']);
Route::put('/api/users/{id}',          [UserController::class, 'update']);
Route::delete('/api/users/{id}',       [UserController::class, 'destroy']);
Route::delete('/api/users/bulk-delete',[UserController::class, 'bulkDelete']);

Route::get('/api/menu-items',          [MenuController::class, 'getMenuItems']);
Route::get('/api/emergency-stats',     [UserController::class, 'getEmergencyStats']);
Route::get('/api/emergency-requests/recent', [UserController::class, 'getRecentRequests']);

// ═══════════════════════════════════════════
// PROTECTED API ROUTES (auth required)
// ═══════════════════════════════════════════
Route::middleware(['auth'])->group(function () {

    // Current user
    Route::get('/api/user', [UserController::class, 'getCurrentUser']);

    // ── Profile Update ──
    Route::put('/api/user/profile',   [UserController::class, 'updateProfile']);
    Route::put('/api/helper/profile', [UserController::class, 'updateProfile']);

    // Emergency
    Route::post('/api/emergency/broadcast',    [UserController::class, 'broadcastEmergency']);
    Route::post('/api/emergency-requests',     [UserController::class, 'createEmergencyRequest']);
    Route::get('/api/my-emergency-requests',   [UserController::class, 'getMyEmergencyRequests']);

    // Helper
    Route::get('/api/available-requests',          [UserController::class, 'getAvailableRequests']);
    Route::get('/api/my-helper-requests',          [UserController::class, 'getMyHelperRequests']);
    Route::post('/api/accept-request',             [UserController::class, 'acceptRequest']);
    Route::post('/api/helper/update-availability', [UserController::class, 'updateAvailability']);
    Route::get('/api/helper-alerts',               [UserController::class, 'getHelperAlerts']);
});

// ═══════════════════════════════════════════
// PUBLIC PAGE ROUTES
// ═══════════════════════════════════════════
Route::get('/', function () {
    return view('modern.new-home');
});

Route::get('/find-workers', function () {
    return view('modern.find-workers');
})->name('find-workers');

Route::get('/services', function () {
    return view('modern.services');
})->name('services');

// ═══════════════════════════════════════════
// ADMIN ROUTES (auth + role:admin)
// ═══════════════════════════════════════════
Route::middleware(['auth', 'role:admin'])->prefix('/admin')->group(function () {
    Route::get('/',                  fn() => view('app'))->name('admin.dashboard');
    Route::get('/users',             fn() => view('admin.users-html'))->name('admin.users');
    Route::get('/users/advanced',    fn() => view('admin.advanced-users'))->name('admin.users.advanced');
    Route::get('/simple',            fn() => view('admin.simple'))->name('admin.simple');
    Route::get('/helpers',           fn() => view('admin.helpers'))->name('admin.helpers');
    Route::get('/emergency-requests',fn() => view('admin.emergency-requests'))->name('admin.emergency-requests');
    Route::get('/services',          fn() => view('admin.services'))->name('admin.services');
    Route::get('/payments',          fn() => view('admin.payments'))->name('admin.payments');
    Route::get('/reviews',           fn() => view('admin.reviews'))->name('admin.reviews');
    Route::get('/settings',          fn() => view('admin.settings'))->name('admin.settings');
});

// ═══════════════════════════════════════════
// MANAGER ROUTES
// ═══════════════════════════════════════════
Route::middleware(['auth', 'role:manager'])->prefix('/manager')->group(function () {
    Route::get('/', fn() => view('manager'))->name('manager.dashboard');
});

// ═══════════════════════════════════════════
// USER DASHBOARD
// ═══════════════════════════════════════════
Route::middleware(['auth'])->prefix('/dashboard')->group(function () {
    Route::get('/', fn() => view('modern.customer-dashboard'))->name('user.dashboard');
});

// ═══════════════════════════════════════════
// PROFILE PAGE ROUTES (auth required)
// ═══════════════════════════════════════════
Route::middleware(['auth'])->group(function () {

    // Helper Profile
    Route::get('/helper/profile',      fn() => view('helper.profile'))->name('helper.profile');
    Route::get('/helper/profile/edit', fn() => view('helper.edit-profile'))->name('helper.profile.edit');

    // User Profile
    Route::get('/user/profile',        fn() => view('user.profile'))->name('user.profile');
    Route::get('/user/profile/edit',   fn() => view('user.edit-profile'))->name('user.profile.edit');
});