<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Profile - Helper-Lagba</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

    @viteReactRefresh

    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
</head>
<body class="bg-gray-50 text-slate-900 font-sans antialiased overflow-x-hidden">

    <!-- Main App with Header and Footer -->
    <div id="app" data-user="{{ json_encode(auth()->user()) }}"></div>

    <!-- Profile Content -->
    @yield('content')

</body>
</html>
