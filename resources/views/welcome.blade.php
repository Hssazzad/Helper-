<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Helper-Lagba - Emergency Services Platform</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <!-- Google Font: Source Sans Pro -->
    <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Source+Sans+Pro:300,400,400i,700&display=fallback">
    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- AdminLTE Theme style -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/admin-lte@3.2/dist/css/adminlte.min.css">

    @vite(['resources/css/app.css'])
</head>
<body class="hold-transition layout-top-nav">
    <div class="wrapper">
        <!-- Navbar -->
        <nav class="main-header navbar navbar-expand navbar-white navbar-light">
            <ul class="navbar-nav">
                <li class="nav-item">
                    <a class="nav-link" href="#">
                        <i class="fas fa-home"></i> Helper-Lagba
                    </a>
                </li>
            </ul>

            <!-- Right navbar links -->
            <ul class="navbar-nav ml-auto">
                <li class="nav-item">
                    <a href="/login" class="nav-link">
                        <i class="fas fa-sign-in-alt"></i> Login
                    </a>
                </li>
                <li class="nav-item">
                    <a href="/register" class="nav-link">
                        <i class="fas fa-user-plus"></i> Register
                    </a>
                </li>
            </ul>
        </nav>

        <!-- Content Wrapper -->
        <div class="content-wrapper">
            <div class="content-header">
                <div class="container-fluid">
                    <div class="row mb-2">
                        <div class="col-sm-12">
                            <h1 class="m-0 text-center text-primary">
                                <i class="fas fa-hands-helping"></i> Helper-Lagba
                            </h1>
                            <p class="text-center text-muted">Emergency Services Platform</p>
                        </div>
                    </div>
                </div>
            </div>

            <section class="content">
                <div class="container-fluid">
                    <!-- Hero Section -->
                    <div class="row mb-4">
                        <div class="col-12 text-center">
                            <h2 class="mb-4">Get Emergency Help 24/7</h2>
                            <p class="lead mb-4">Connect with verified helpers for any emergency situation</p>
                            <div class="mb-4">
                                <a href="/login" class="btn btn-primary btn-lg mr-2">
                                    <i class="fas fa-sign-in-alt"></i> Login
                                </a>
                                <a href="/register" class="btn btn-success btn-lg">
                                    <i class="fas fa-user-plus"></i> Register
                                </a>
                            </div>
                        </div>
                    </div>

                    <!-- Services Grid -->
                    <div class="row text-center mb-4">
                        <div class="col-md-2 col-sm-4 col-6 mb-3">
                            <div class="p-3 border rounded">
                                <i class="fas fa-heartbeat fa-3x text-danger mb-2"></i>
                                <h6>Medical</h6>
                                <small class="text-muted">24/7 Medical Help</small>
                            </div>
                        </div>
                        <div class="col-md-2 col-sm-4 col-6 mb-3">
                            <div class="p-3 border rounded">
                                <i class="fas fa-wrench fa-3x text-warning mb-2"></i>
                                <h6>Mechanical</h6>
                                <small class="text-muted">Vehicle Repair</small>
                            </div>
                        </div>
                        <div class="col-md-2 col-sm-4 col-6 mb-3">
                            <div class="p-3 border rounded">
                                <i class="fas fa-home fa-3x text-info mb-2"></i>
                                <h6>Home</h6>
                                <small class="text-muted">Home Services</small>
                            </div>
                        </div>
                        <div class="col-md-2 col-sm-4 col-6 mb-3">
                            <div class="p-3 border rounded">
                                <i class="fas fa-laptop fa-3x text-primary mb-2"></i>
                                <h6>Technical</h6>
                                <small class="text-muted">IT Support</small>
                            </div>
                        </div>
                        <div class="col-md-2 col-sm-4 col-6 mb-3">
                            <div class="p-3 border rounded">
                                <i class="fas fa-car fa-3x text-success mb-2"></i>
                                <h6>Transport</h6>
                                <small class="text-muted">Emergency Rides</small>
                            </div>
                        </div>
                        <div class="col-md-2 col-sm-4 col-6 mb-3">
                            <div class="p-3 border rounded">
                                <i class="fas fa-ellipsis-h fa-3x text-secondary mb-2"></i>
                                <h6>Other</h6>
                                <small class="text-muted">Custom Services</small>
                            </div>
                        </div>
                    </div>

                    <!-- Features -->
                    <div class="row">
                        <div class="col-md-4">
                            <div class="card">
                                <div class="card-body text-center">
                                    <i class="fas fa-clock fa-3x text-info mb-2"></i>
                                    <h5>24/7 Available</h5>
                                    <p class="text-muted">Get help anytime, anywhere</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="card">
                                <div class="card-body text-center">
                                    <i class="fas fa-shield-alt fa-3x text-success mb-2"></i>
                                    <h5>Verified Helpers</h5>
                                    <p class="text-muted">All helpers are background checked</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="card">
                                <div class="card-body text-center">
                                    <i class="fas fa-bolt fa-3x text-warning mb-2"></i>
                                    <h5>Fast Response</h5>
                                    <p class="text-muted">Average 5-minute response time</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>

        <!-- Footer -->
        <footer class="main-footer">
            <div class="float-right d-none d-sm-block">
                <b>Version</b> 1.0.0
            </div>
            <strong>Copyright &copy; 2024 <a href="#">Helper-Lagba</a>.</strong> All rights reserved.
        </footer>
    </div>

    <!-- jQuery -->
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <!-- Bootstrap 4 -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js"></script>
    <!-- AdminLTE App -->
    <script src="https://cdn.jsdelivr.net/npm/admin-lte@3.2/dist/js/adminlte.min.js"></script>

    <script>
        $(function () {
            $('body').Layout();
        });
    </script>
</body>
</html>
