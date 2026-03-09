# Laravel + Inertia.js + PostgreSQL Integration Guide

This document provides instructions for integrating this React frontend with a Laravel backend using Inertia.js and PostgreSQL.

## Prerequisites

- PHP 8.1 or higher
- Composer
- Node.js 18+ and npm/pnpm
- PostgreSQL 13 or higher

## Backend Setup (Laravel)

### 1. Install Laravel

```bash
composer create-project laravel/laravel document-tracking-backend
cd document-tracking-backend
```

### 2. Install Inertia.js Server-Side Adapter

```bash
composer require inertiajs/inertia-laravel
```

### 3. Configure PostgreSQL Database

Edit `.env`:

```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=document_tracking
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

### 4. Create Database Migrations

```bash
php artisan make:migration create_users_table
php artisan make:migration create_documents_table
php artisan make:migration create_templates_table
php artisan make:migration create_notifications_table
php artisan make:migration create_activity_logs_table
```

#### Example User Migration

```php
Schema::create('users', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->string('username')->unique();
    $table->string('email')->unique();
    $table->timestamp('email_verified_at')->nullable();
    $table->string('password');
    $table->enum('role', ['Admin', 'Collection Staff', 'Viewer'])->default('Collection Staff');
    $table->enum('status', ['Active', 'Inactive'])->default('Active');
    $table->timestamp('last_login_at')->nullable();
    $table->rememberToken();
    $table->timestamps();
});
```

#### Example Document Migration

```php
Schema::create('documents', function (Blueprint $table) {
    $table->id();
    $table->string('reference_number')->unique();
    $table->string('title');
    $table->text('description')->nullable();
    $table->enum('type', ['Official Receipt', 'Memorandum', 'Letter', 'Report', 'Other']);
    $table->enum('status', ['Pending', 'In Progress', 'Completed', 'Archived']);
    $table->enum('priority', ['Low', 'Normal', 'High', 'Urgent'])->default('Normal');
    $table->date('received_date');
    $table->date('due_date')->nullable();
    $table->string('sender')->nullable();
    $table->string('receiver')->nullable();
    $table->foreignId('assigned_to')->nullable()->constrained('users');
    $table->foreignId('created_by')->constrained('users');
    $table->json('attachments')->nullable();
    $table->string('qr_code')->nullable();
    $table->string('barcode')->nullable();
    $table->text('remarks')->nullable();
    $table->timestamps();
    $table->softDeletes();
});
```

### 5. Create Models

```bash
php artisan make:model User
php artisan make:model Document
php artisan make:model Template
php artisan make:model Notification
php artisan make:model ActivityLog
```

### 6. Create Controllers

```bash
php artisan make:controller AuthController
php artisan make:controller DashboardController
php artisan make:controller DocumentController --resource
php artisan make:controller UserController --resource
php artisan make:controller ReportController
php artisan make:controller NotificationController
php artisan make:controller TemplateController --resource
```

### 7. Define Routes (routes/web.php)

```php
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DocumentController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\TemplateController;

// Authentication Routes
Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

// Protected Routes
Route::middleware(['auth'])->group(function () {
    
    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    // Documents
    Route::resource('documents', DocumentController::class);
    Route::post('/documents/{id}/archive', [DocumentController::class, 'archive']);
    Route::post('/documents/{id}/restore', [DocumentController::class, 'restore']);
    
    // Templates
    Route::resource('templates', TemplateController::class);
    Route::get('/templates/{id}/generate', [TemplateController::class, 'generate']);
    
    // Reports
    Route::get('/reports', [ReportController::class, 'index'])->name('reports');
    Route::post('/reports/generate', [ReportController::class, 'generate']);
    Route::get('/reports/export-csv', [ReportController::class, 'exportCsv']);
    
    // Notifications
    Route::get('/notifications', [NotificationController::class, 'index'])->name('notifications');
    Route::post('/notifications/{id}/mark-read', [NotificationController::class, 'markAsRead']);
    Route::post('/notifications/mark-all-read', [NotificationController::class, 'markAllAsRead']);
    Route::delete('/notifications/{id}', [NotificationController::class, 'destroy']);
    
    // User Settings
    Route::get('/settings', [UserController::class, 'settings'])->name('settings');
    Route::put('/settings', [UserController::class, 'updateSettings']);
    
    // User Management (Admin Only)
    Route::middleware(['can:manage-users'])->group(function () {
        Route::resource('users', UserController::class);
    });
    
    // Archive
    Route::get('/archive', [DocumentController::class, 'archive'])->name('archive');
    
    // Scanner
    Route::get('/scanner', function () {
        return inertia('Scanner/Index');
    })->name('scanner');
});
```

### 8. Create Middleware for Role-Based Access

```bash
php artisan make:middleware CheckRole
```

```php
// app/Http/Middleware/CheckRole.php
public function handle(Request $request, Closure $next, ...$roles)
{
    if (!$request->user() || !in_array($request->user()->role, $roles)) {
        abort(403, 'Unauthorized action.');
    }
    
    return $next($request);
}
```

### 9. Example Controller Implementation

```php
// app/Http/Controllers/DashboardController.php
namespace App\Http\Controllers;

use App\Models\Document;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $stats = [
            'total' => Document::count(),
            'pending' => Document::where('status', 'Pending')->count(),
            'completed' => Document::where('status', 'Completed')->count(),
            'overdue' => Document::where('due_date', '<', now())
                ->whereNotIn('status', ['Completed', 'Archived'])
                ->count(),
        ];
        
        $recentActivity = Document::with('createdBy')
            ->latest()
            ->take(5)
            ->get();
        
        $chartData = Document::selectRaw('MONTH(created_at) as month, COUNT(*) as count')
            ->whereYear('created_at', date('Y'))
            ->groupBy('month')
            ->get();
        
        return Inertia::render('Dashboard', [
            'stats' => $stats,
            'recentActivity' => $recentActivity,
            'chartData' => $chartData,
        ]);
    }
}
```

### 10. Example Authentication Controller

```php
// app/Http/Controllers/AuthController.php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AuthController extends Controller
{
    public function showLogin()
    {
        return Inertia::render('Auth/Login');
    }
    
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'username' => 'required|string',
            'password' => 'required|string',
        ]);
        
        if (Auth::attempt(['username' => $credentials['username'], 'password' => $credentials['password']])) {
            $request->session()->regenerate();
            
            // Update last login
            Auth::user()->update(['last_login_at' => now()]);
            
            return redirect()->intended('/dashboard');
        }
        
        return back()->withErrors([
            'username' => 'The provided credentials do not match our records.',
        ]);
    }
    
    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        
        return redirect('/login');
    }
}
```

### 11. Configure Policies for Authorization

```bash
php artisan make:policy UserPolicy --model=User
php artisan make:policy DocumentPolicy --model=Document
```

```php
// app/Policies/UserPolicy.php
public function manageUsers(User $user)
{
    return $user->role === 'Admin';
}
```

## Frontend Integration

### 1. Install Inertia.js Client-Side (Already Done)

The `@inertiajs/react` package is already installed in this project.

### 2. Update App.tsx for Inertia.js

When integrating with Laravel, replace the React Router setup with Inertia's `createInertiaApp`:

```tsx
// src/app/App.tsx (Production Version)
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';

createInertiaApp({
  resolve: (name) => resolvePageComponent(
    `./pages/${name}.tsx`,
    import.meta.glob('./pages/**/*.tsx')
  ),
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />);
  },
});
```

### 3. Shared Data

In Laravel, configure shared data in `HandleInertiaRequests` middleware:

```php
// app/Http/Middleware/HandleInertiaRequests.php
public function share(Request $request): array
{
    return array_merge(parent::share($request), [
        'auth' => [
            'user' => $request->user() ? [
                'id' => $request->user()->id,
                'name' => $request->user()->name,
                'email' => $request->user()->email,
                'username' => $request->user()->username,
                'role' => $request->user()->role,
                'status' => $request->user()->status,
            ] : null,
        ],
        'flash' => [
            'success' => fn () => $request->session()->get('success'),
            'error' => fn () => $request->session()->get('error'),
        ],
        'unreadNotifications' => $request->user() 
            ? $request->user()->unreadNotifications()->count() 
            : 0,
    ]);
}
```

## Database Schema

### PostgreSQL Tables

1. **users** - User accounts and authentication
2. **documents** - Main document records
3. **templates** - Document templates
4. **notifications** - User notifications
5. **activity_logs** - Audit trail
6. **attachments** - File attachments (if using separate table)
7. **password_resets** - Password reset tokens
8. **sessions** - Session data

### Recommended Indexes

```sql
-- For documents table
CREATE INDEX idx_documents_status ON documents(status);
CREATE INDEX idx_documents_due_date ON documents(due_date);
CREATE INDEX idx_documents_reference_number ON documents(reference_number);
CREATE INDEX idx_documents_assigned_to ON documents(assigned_to);

-- For activity_logs table
CREATE INDEX idx_activity_logs_user_id ON activity_logs(user_id);
CREATE INDEX idx_activity_logs_created_at ON activity_logs(created_at);
```

## Security Considerations

1. **CSRF Protection**: Enabled by default in Laravel
2. **XSS Prevention**: Use `{{ }}` in Blade, sanitize user input
3. **SQL Injection**: Use Eloquent ORM and parameter binding
4. **Authentication**: Use Laravel's built-in authentication
5. **Role-Based Access Control**: Implement using Gates and Policies
6. **Session Security**: Use secure, httpOnly cookies
7. **File Upload Validation**: Validate file types and sizes
8. **Rate Limiting**: Implement on login and API routes

## Environment Variables

```env
# Laravel .env
APP_NAME="Document Tracking System"
APP_ENV=production
APP_KEY=base64:xxxxx
APP_DEBUG=false
APP_URL=https://yourdomain.gov

DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=document_tracking
DB_USERNAME=your_username
DB_PASSWORD=your_password

SESSION_DRIVER=database
QUEUE_CONNECTION=database

MAIL_MAILER=smtp
MAIL_HOST=your_smtp_host
MAIL_PORT=587
```

## Deployment

1. **Build Frontend**: `npm run build` or `pnpm build`
2. **Optimize Laravel**: 
   - `php artisan config:cache`
   - `php artisan route:cache`
   - `php artisan view:cache`
3. **Run Migrations**: `php artisan migrate --force`
4. **Set Permissions**: Ensure `storage` and `bootstrap/cache` are writable
5. **Configure Web Server**: Nginx or Apache to point to `public` directory
6. **Enable HTTPS**: Use SSL certificate for production

## Testing

- Use Laravel's built-in testing for backend
- Use React Testing Library for frontend components
- Implement Feature tests for user flows
- Set up CI/CD pipeline for automated testing

## Maintenance

- Regular database backups
- Monitor error logs
- Keep dependencies updated
- Regular security audits
- Performance monitoring

---

For more information:
- Laravel Documentation: https://laravel.com/docs
- Inertia.js Documentation: https://inertiajs.com
- PostgreSQL Documentation: https://www.postgresql.org/docs
