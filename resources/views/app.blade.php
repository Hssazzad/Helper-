<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Helper-Lagba Admin</title>

    <!-- Google Font: Source Sans Pro -->
    <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Source+Sans+Pro:300,400,400i,700&display=fallback">
    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- AdminLTE Theme style -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/admin-lte@3.2/dist/css/adminlte.min.css">

    @vite(['resources/js/admin-dashboard.js', 'resources/css/app.css'])
</head>
<body class="hold-transition sidebar-mini layout-fixed">
    <div id="app"></div>

    <!-- Logout form -->
    <form id="logout-form" action="/logout" method="POST" style="display: none;">
        @csrf
    </form>

    <!-- jQuery -->
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <!-- Bootstrap 4 -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js"></script>
    <!-- AdminLTE App -->
    <script src="https://cdn.jsdelivr.net/npm/admin-lte@3.2/dist/js/adminlte.min.js"></script>

    <script>
        // Wait for DOM and React to load
        document.addEventListener('DOMContentLoaded', function() {
            // Wait a bit for React to mount
            setTimeout(function() {
                if (typeof $ !== 'undefined' && typeof $.Layout !== 'undefined') {
                    $('body').Layout();
                    console.log('AdminLTE initialized');
                } else {
                    console.log('AdminLTE not available');
                }
            }, 100);
        });
    </script>
</body>
</html>
