<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reviews & Ratings - Helper-Lagba Admin</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">
    @vite(['resources/css/app.css'])
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/admin-lte@3.2/dist/css/adminlte.min.css">
</head>
<body class="hold-transition sidebar-mini layout-fixed">
    <div class="wrapper">
        <nav class="main-header navbar navbar-expand navbar-white navbar-light">
            <ul class="navbar-nav">
                <li class="nav-item"><a class="nav-link" data-widget="pushmenu" href="#"><i class="fas fa-bars"></i></a></li>
                <li class="nav-item d-none d-sm-inline-block"><a href="/admin" class="nav-link">Helper-Lagba Admin</a></li>
            </ul>
            <ul class="navbar-nav ml-auto">
                <li class="nav-item"><a class="nav-link" href="/logout"><i class="fas fa-sign-out-alt"></i> Logout</a></li>
            </ul>
        </nav>
        <aside class="main-sidebar sidebar-dark-primary elevation-4">
            <a href="/admin" class="brand-link"><span class="brand-text font-weight-light">Helper-Lagba</span></a>
            <div class="sidebar">
                <nav class="mt-2">
                    <ul class="nav nav-pills nav-sidebar flex-column">
                        <li class="nav-item"><a href="/admin" class="nav-link"><i class="nav-icon fas fa-tachometer-alt"></i><p>Dashboard</p></a></li>
                        <li class="nav-item"><a href="/admin/users" class="nav-link"><i class="nav-icon fas fa-users"></i><p>Users</p></a></li>
                        <li class="nav-item"><a href="/admin/helpers" class="nav-link"><i class="nav-icon fas fa-hands-helping"></i><p>Helpers</p></a></li>
                        <li class="nav-item"><a href="/admin/emergency-requests" class="nav-link"><i class="nav-icon fas fa-exclamation-triangle"></i><p>Requests</p></a></li>
                        <li class="nav-item"><a href="/admin/services" class="nav-link"><i class="nav-icon fas fa-tools"></i><p>Services</p></a></li>
                        <li class="nav-item"><a href="/admin/payments" class="nav-link"><i class="nav-icon fas fa-credit-card"></i><p>Payments</p></a></li>
                        <li class="nav-item"><a href="/admin/reviews" class="nav-link active"><i class="nav-icon fas fa-star"></i><p>Reviews</p></a></li>
                        <li class="nav-header">SETTINGS</li>
                        <li class="nav-item"><a href="/admin/settings" class="nav-link"><i class="nav-icon fas fa-cog"></i><p>Settings</p></a></li>
                    </ul>
                </nav>
            </div>
        </aside>
        <div class="content-wrapper">
            <div class="content-header">
                <div class="container-fluid">
                    <div class="row mb-2">
                        <div class="col-sm-6"><h1 class="m-0">Reviews & Ratings</h1></div>
                        <div class="col-sm-6">
                            <ol class="breadcrumb float-sm-right">
                                <li class="breadcrumb-item"><a href="/admin">Home</a></li>
                                <li class="breadcrumb-item active">Reviews</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
            <section class="content">
                <div class="container-fluid">
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">Customer Reviews</h3>
                        </div>
                        <div class="card-body text-center p-5">
                            <i class="fas fa-star fa-3x text-warning mb-3"></i>
                            <h4>Reviews & Ratings</h4>
                            <p class="text-muted">Manage customer reviews and helper ratings here.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
        <footer class="main-footer">
            <strong>Copyright &copy; 2024 Helper-Lagba.</strong> All rights reserved.
        </footer>
    </div>
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/admin-lte@3.2/dist/js/adminlte.min.js"></script>
    <script>
        $(function () {
            $('body').Layout();
        });
    </script>
</body>
</html>
