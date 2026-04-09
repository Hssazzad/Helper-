<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Helper-Lagba - Emergency Services Platform</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <!-- Bootstrap 5 -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

    @vite(['resources/css/app.css'])

    <style>
        :root {
            --primary-color: #FF6B35;
            --secondary-color: #F7931E;
            --dark-color: #2C3E50;
            --light-bg: #F8F9FA;
            --success-color: #27AE60;
            --danger-color: #E74C3C;
            --warning-color: #F39C12;
            --info-color: #3498DB;
        }

        body {
            font-family: 'Inter', sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            margin: 0;
            padding: 0;
        }

        .navbar {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            box-shadow: 0 2px 20px rgba(0,0,0,0.1);
            padding: 1rem 0;
        }

        .navbar-nav {
            display: flex !important;
            flex-direction: row !important;
        }

        .navbar-collapse {
            display: block !important;
        }

        .navbar-toggler {
            display: none !important;
        }

        .hero-section {
            padding: 140px 0 100px;
            background: linear-gradient(135deg, #FF6B35 0%, #F7931E 50%, #FF6B35 100%);
            position: relative;
            overflow: hidden;
        }

        .hero-section::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="%23ffffff" fill-opacity="0.1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,133.3C960,128,1056,96,1152,90.7C1248,85,1344,107,1392,117.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg>');
            background-size: cover;
            opacity: 0.3;
        }

        .service-card {
            background: white;
            border-radius: 20px;
            padding: 30px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.1);
            transition: all 0.3s ease;
            border: none;
            height: 100%;
            position: relative;
            overflow: hidden;
        }

        .service-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 5px;
            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
        }

        .service-card:hover {
            transform: translateY(-15px);
            box-shadow: 0 25px 60px rgba(0,0,0,0.2);
        }

        .service-icon {
            width: 80px;
            height: 80px;
            border-radius: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2rem;
            margin-bottom: 20px;
            color: white;
            position: relative;
            z-index: 1;
        }

        .medical-icon {
            background: linear-gradient(135deg, #E74C3C, #C0392B);
            box-shadow: 0 10px 25px rgba(231, 76, 60, 0.3);
        }
        .mechanical-icon {
            background: linear-gradient(135deg, #F39C12, #D68910);
            box-shadow: 0 10px 25px rgba(243, 156, 18, 0.3);
        }
        .home-icon {
            background: linear-gradient(135deg, #3498DB, #2980B9);
            box-shadow: 0 10px 25px rgba(52, 152, 219, 0.3);
        }
        .tech-icon {
            background: linear-gradient(135deg, #9B59B6, #8E44AD);
            box-shadow: 0 10px 25px rgba(155, 89, 182, 0.3);
        }
        .transport-icon {
            background: linear-gradient(135deg, #27AE60, #229954);
            box-shadow: 0 10px 25px rgba(39, 174, 96, 0.3);
        }
        .other-icon {
            background: linear-gradient(135deg, #95A5A6, #7F8C8D);
            box-shadow: 0 10px 25px rgba(149, 165, 166, 0.3);
        }

        .stats-card {
            background: white;
            border-radius: 15px;
            padding: 25px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.08);
            text-align: center;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }

        .stats-card::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent);
            transform: rotate(45deg);
            transition: all 0.5s ease;
        }

        .stats-card:hover::before {
            animation: shine 0.5s ease;
        }

        @keyframes shine {
            0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
            100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
        }

        .stats-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 15px 40px rgba(0,0,0,0.15);
        }

        .btn-primary-custom {
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            border: none;
            border-radius: 50px;
            padding: 15px 40px;
            font-weight: 600;
            transition: all 0.3s ease;
            color: white;
            position: relative;
            overflow: hidden;
            box-shadow: 0 5px 20px rgba(255, 107, 53, 0.3);
        }

        .btn-primary-custom::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            transition: left 0.5s ease;
        }

        .btn-primary-custom:hover::before {
            left: 100%;
        }

        .btn-primary-custom:hover {
            transform: translateY(-3px);
            box-shadow: 0 15px 40px rgba(255, 107, 53, 0.4);
            color: white;
        }

        .btn-outline-custom {
            border: 2px solid var(--primary-color);
            color: var(--primary-color);
            border-radius: 50px;
            padding: 15px 40px;
            font-weight: 600;
            transition: all 0.3s ease;
            background: transparent;
        }

        .btn-outline-custom:hover {
            background: var(--primary-color);
            color: white;
            transform: translateY(-3px);
            box-shadow: 0 10px 30px rgba(255, 107, 53, 0.3);
        }

        .hero-title {
            font-size: 3.5rem;
            font-weight: 800;
            margin-bottom: 20px;
            color: white;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
            animation: fadeInUp 1s ease;
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .hero-subtitle {
            font-size: 1.3rem;
            margin-bottom: 40px;
            color: rgba(255,255,255,0.95);
            font-weight: 400;
            animation: fadeInUp 1s ease 0.2s both;
        }

        .section-title {
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 20px;
            color: var(--dark-color);
            position: relative;
            display: inline-block;
        }

        .section-title::after {
            content: '';
            position: absolute;
            bottom: -10px;
            left: 50%;
            transform: translateX(-50%);
            width: 60px;
            height: 4px;
            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
            border-radius: 2px;
        }

        .section-subtitle {
            font-size: 1.1rem;
            color: #6c757d;
            margin-bottom: 50px;
        }

        .floating-shapes {
            position: absolute;
            width: 100%;
            height: 100%;
            overflow: hidden;
            z-index: -1;
        }

        .shape {
            position: absolute;
            opacity: 0.1;
            animation: float 6s ease-in-out infinite;
        }

        .shape-1 {
            width: 100px;
            height: 100px;
            background: white;
            border-radius: 50%;
            top: 10%;
            left: 10%;
            animation-delay: 0s;
        }

        .shape-2 {
            width: 60px;
            height: 60px;
            background: white;
            border-radius: 10px;
            top: 70%;
            right: 10%;
            animation-delay: 2s;
        }

        .shape-3 {
            width: 80px;
            height: 80px;
            background: white;
            border-radius: 50%;
            bottom: 20%;
            left: 20%;
            animation-delay: 1s;
        }

        @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(180deg); }
        }

        .worker-card {
            border: none;
            border-radius: 15px;
            overflow: hidden;
            transition: all 0.3s ease;
            box-shadow: 0 5px 20px rgba(0,0,0,0.1);
        }

        .worker-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 15px 40px rgba(0,0,0,0.2);
        }

        .worker-card .card-img-top {
            height: 200px;
            object-fit: cover;
            transition: transform 0.3s ease;
        }

        .worker-card:hover .card-img-top {
            transform: scale(1.05);
        }

        .worker-card .card-title {
            font-weight: 600;
            color: var(--dark-color);
            margin-bottom: 5px;
        }

        .worker-card .badge {
            padding: 5px 10px;
            font-size: 0.75rem;
            margin: 2px;
        }

        .badge-success {
            background: var(--success-color);
        }

        .badge-warning {
            background: var(--warning-color);
        }

        .badge-info {
            background: var(--info-color);
        }

        .navbar-brand {
            font-weight: 700;
            font-size: 1.5rem;
            color: var(--primary-color) !important;
        }

        .nav-link {
            font-weight: 500;
            color: var(--dark-color) !important;
            margin: 0 10px;
            transition: color 0.3s ease;
            display: flex !important;
            align-items: center !important;
        }

        .nav-link:hover {
            color: var(--primary-color) !important;
        }

        .nav-link i {
            margin-right: 5px;
        }
    </style>
</head>
<body>
    <!-- Navigation -->
    <nav style="background: white; padding: 15px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); position: fixed; top: 0; width: 100%; z-index: 1000;">
        <div style="max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center;">
            <a href="#" style="font-size: 1.5rem; font-weight: bold; color: #FF6B35; text-decoration: none;">
                <i class="fas fa-hands-helping"></i> Helper-Lagba
            </a>
            <div style="display: flex; gap: 20px; align-items: center;">
                <a href="/" style="color: #2C3E50; text-decoration: none; font-weight: 500;">
                    <i class="fas fa-home"></i> Home
                </a>
                <a href="#services" style="color: #2C3E50; text-decoration: none; font-weight: 500;">
                    <i class="fas fa-concierge-bell"></i> Services
                </a>
                <a href="/find-workers" style="color: #2C3E50; text-decoration: none; font-weight: 500;">
                    <i class="fas fa-search"></i> Find Workers
                </a>
                <a href="/login" style="color: #2C3E50; text-decoration: none; font-weight: 500;">
                    <i class="fas fa-sign-in-alt"></i> Login
                </a>
                <a href="/register" style="background: linear-gradient(135deg, #FF6B35, #F7931E); color: white; padding: 8px 20px; border-radius: 25px; text-decoration: none; font-weight: 600;">
                    <i class="fas fa-user-plus"></i> Get Started
                </a>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="hero-section">
        <div class="floating-shapes">
            <div class="shape shape-1"></div>
            <div class="shape shape-2"></div>
            <div class="shape shape-3"></div>
        </div>
        <div class="container">
            <div class="row align-items-center">
                <div class="col-lg-6">
                    <h1 class="hero-title">Emergency Help at Your Fingertips</h1>
                    <p class="hero-subtitle">Connect with verified helpers for any emergency situation. Fast, reliable, and available 24/7.</p>
                    <div class="d-flex gap-3">
                        <a href="/register" class="btn btn-primary-custom btn-lg">
                            <i class="fas fa-rocket"></i> Get Started Now
                        </a>
                        <a href="#services" class="btn btn-outline-custom btn-lg">
                            <i class="fas fa-play-circle"></i> Learn More
                        </a>
                    </div>
                </div>
                <div class="col-lg-6">
                    <div class="text-center">
                        <img src="https://via.placeholder.com/500x400/FF6B35/FFFFFF?text=Emergency+Services" alt="Emergency Services" class="img-fluid rounded-3 shadow-lg">
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Featured Workers Section -->
    <section class="py-5 bg-white">
        <div class="container">
            <div class="text-center mb-5">
                <h2 class="section-title">Featured Home Service Workers</h2>
                <p class="section-subtitle">Verified professionals ready to help with your home needs</p>
            </div>
            <div class="row g-4">
                <div class="col-lg-3 col-md-6">
                    <div class="card worker-card">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face" class="card-img-top" alt="Electrician">
                        <div class="card-body text-center">
                            <h5 class="card-title">Ahmed Rahman</h5>
                            <p class="text-muted">Electrician</p>
                            <div class="mb-2">
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star text-warning"></i>
                                <small class="text-muted">5.0 (45 reviews)</small>
                            </div>
                            <div class="mb-3">
                                <span class="badge badge-success">Available Now</span>
                                <span class="badge badge-info">15 min response</span>
                            </div>
                            <button class="btn btn-primary-custom btn-sm">Contact Worker</button>
                        </div>
                    </div>
                </div>
                <div class="col-lg-3 col-md-6">
                    <div class="card worker-card">
                        <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face" class="card-img-top" alt="Plumber">
                        <div class="card-body text-center">
                            <h5 class="card-title">Karim Uddin</h5>
                            <p class="text-muted">Plumber</p>
                            <div class="mb-2">
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star-half-alt text-warning"></i>
                                <small class="text-muted">4.8 (32 reviews)</small>
                            </div>
                            <div class="mb-3">
                                <span class="badge badge-success">Available Now</span>
                                <span class="badge badge-info">10 min response</span>
                            </div>
                            <button class="btn btn-primary-custom btn-sm">Contact Worker</button>
                        </div>
                    </div>
                </div>
                <div class="col-lg-3 col-md-6">
                    <div class="card worker-card">
                        <img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop&crop=face" class="card-img-top" alt="Carpenter">
                        <div class="card-body text-center">
                            <h5 class="card-title">Mohammad Ali</h5>
                            <p class="text-muted">Carpenter</p>
                            <div class="mb-2">
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star text-warning"></i>
                                <i class="far fa-star text-warning"></i>
                                <small class="text-muted">4.2 (28 reviews)</small>
                            </div>
                            <div class="mb-3">
                                <span class="badge badge-warning">Busy</span>
                                <span class="badge badge-info">30 min response</span>
                            </div>
                            <button class="btn btn-primary-custom btn-sm">Contact Worker</button>
                        </div>
                    </div>
                </div>
                <div class="col-lg-3 col-md-6">
                    <div class="card worker-card">
                        <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop&crop=face" class="card-img-top" alt="Painter">
                        <div class="card-body text-center">
                            <h5 class="card-title">Rashid Khan</h5>
                            <p class="text-muted">Painter</p>
                            <div class="mb-2">
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star text-warning"></i>
                                <i class="fas fa-star text-warning"></i>
                                <small class="text-muted">4.9 (51 reviews)</small>
                            </div>
                            <div class="mb-3">
                                <span class="badge badge-success">Available Now</span>
                                <span class="badge badge-info">5 min response</span>
                            </div>
                            <button class="btn btn-primary-custom btn-sm">Contact Worker</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Stats Section -->
    <section class="py-5 bg-white">
        <div class="container">
            <div class="row g-4">
                <div class="col-md-3 col-6">
                    <div class="stats-card">
                        <h3 class="text-primary mb-2">24/7</h3>
                        <p class="text-muted mb-0">Available</p>
                    </div>
                </div>
                <div class="col-md-3 col-6">
                    <div class="stats-card">
                        <h3 class="text-success mb-2">5min</h3>
                        <p class="text-muted mb-0">Avg Response</p>
                    </div>
                </div>
                <div class="col-md-3 col-6">
                    <div class="stats-card">
                        <h3 class="text-warning mb-2">500+</h3>
                        <p class="text-muted mb-0">Verified Helpers</p>
                    </div>
                </div>
                <div class="col-md-3 col-6">
                    <div class="stats-card">
                        <h3 class="text-info mb-2">4.8★</h3>
                        <p class="text-muted mb-0">Avg Rating</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Services Section -->
    <section id="services" class="py-5 bg-light">
        <div class="container">
            <div class="text-center mb-5">
                <h2 class="section-title">Our Emergency Services</h2>
                <p class="section-subtitle">Professional help available for any emergency situation</p>
            </div>
            <div class="row g-4">
                <div class="col-lg-4 col-md-6">
                    <div class="service-card">
                        <div class="service-icon medical-icon">
                            <i class="fas fa-heartbeat"></i>
                        </div>
                        <h4>Medical Emergency</h4>
                        <p class="text-muted">24/7 medical assistance, doctors, nurses, and ambulance services</p>
                        <a href="#" class="btn btn-outline-primary btn-sm mt-3">Learn More</a>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6">
                    <div class="service-card">
                        <div class="service-icon mechanical-icon">
                            <i class="fas fa-wrench"></i>
                        </div>
                        <h4>Mechanical Repair</h4>
                        <p class="text-muted">Car repair, tire change, towing, and roadside assistance</p>
                        <a href="#" class="btn btn-outline-primary btn-sm mt-3">Learn More</a>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6">
                    <div class="service-card">
                        <div class="service-icon home-icon">
                            <i class="fas fa-home"></i>
                        </div>
                        <h4>Home Services</h4>
                        <p class="text-muted">Plumber, electrician, locksmith, and home repair services</p>
                        <a href="#" class="btn btn-outline-primary btn-sm mt-3">Learn More</a>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6">
                    <div class="service-card">
                        <div class="service-icon tech-icon">
                            <i class="fas fa-laptop"></i>
                        </div>
                        <h4>Technical Support</h4>
                        <p class="text-muted">IT support, internet issues, computer repair, and tech help</p>
                        <a href="#" class="btn btn-outline-primary btn-sm mt-3">Learn More</a>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6">
                    <div class="service-card">
                        <div class="service-icon transport-icon">
                            <i class="fas fa-car"></i>
                        </div>
                        <h4>Transportation</h4>
                        <p class="text-muted">Emergency rides, delivery services, and transportation help</p>
                        <a href="#" class="btn btn-outline-primary btn-sm mt-3">Learn More</a>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6">
                    <div class="service-card">
                        <div class="service-icon other-icon">
                            <i class="fas fa-ellipsis-h"></i>
                        </div>
                        <h4>Other Services</h4>
                        <p class="text-muted">Custom emergency services tailored to your specific needs</p>
                        <a href="#" class="btn btn-outline-primary btn-sm mt-3">Learn More</a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- How It Works -->
    <section id="how-it-works" class="py-5 bg-white">
        <div class="container">
            <div class="text-center mb-5">
                <h2 class="section-title">How It Works</h2>
                <p class="section-subtitle">Get emergency help in 3 simple steps</p>
            </div>
            <div class="row g-4">
                <div class="col-md-4">
                    <div class="feature-box">
                        <div class="feature-icon">
                            <i class="fas fa-search"></i>
                        </div>
                        <h4>1. Find Help</h4>
                        <p class="text-muted">Select your emergency service type and describe your situation</p>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="feature-box">
                        <div class="feature-icon">
                            <i class="fas fa-users"></i>
                        </div>
                        <h4>2. Connect</h4>
                        <p class="text-muted">Get matched with verified helpers in your area instantly</p>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="feature-box">
                        <div class="feature-icon">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <h4>3. Get Help</h4>
                        <p class="text-muted">Receive professional assistance and pay securely after service</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="py-5 bg-light">
        <div class="container">
            <div class="text-center mb-5">
                <h2 class="section-title">Why Choose Helper-Lagba</h2>
                <p class="section-subtitle">The most reliable emergency services platform</p>
            </div>
            <div class="row g-4">
                <div class="col-md-6">
                    <div class="d-flex align-items-start mb-4">
                        <div class="feature-icon me-3" style="width: 50px; height: 50px; font-size: 1rem;">
                            <i class="fas fa-shield-alt"></i>
                        </div>
                        <div>
                            <h5>Verified Helpers</h5>
                            <p class="text-muted">All helpers are background checked and verified for your safety</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="d-flex align-items-start mb-4">
                        <div class="feature-icon me-3" style="width: 50px; height: 50px; font-size: 1rem;">
                            <i class="fas fa-bolt"></i>
                        </div>
                        <div>
                            <h5>Lightning Fast</h5>
                            <p class="text-muted">Average response time of just 5 minutes for emergency situations</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="d-flex align-items-start mb-4">
                        <div class="feature-icon me-3" style="width: 50px; height: 50px; font-size: 1rem;">
                            <i class="fas fa-lock"></i>
                        </div>
                        <div>
                            <h5>Secure Payments</h5>
                            <p class="text-muted">Safe and secure payment system with escrow protection</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="d-flex align-items-start mb-4">
                        <div class="feature-icon me-3" style="width: 50px; height: 50px; font-size: 1rem;">
                            <i class="fas fa-star"></i>
                        </div>
                        <div>
                            <h5>Rated Services</h5>
                            <p class="text-muted">Transparent rating system to ensure quality service</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
        <div class="container text-center">
            <h2 class="mb-4">Ready to Get Emergency Help?</h2>
            <p class="mb-4">Join thousands of satisfied customers who trust Helper-Lagba</p>
            <div class="d-flex gap-3 justify-content-center">
                <a href="/register" class="btn btn-light btn-lg">
                    <i class="fas fa-user-plus"></i> Sign Up Now
                </a>
                <a href="/login" class="btn btn-outline-light btn-lg">
                    <i class="fas fa-sign-in-alt"></i> Login
                </a>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-dark text-white py-4">
        <div class="container">
            <div class="row">
                <div class="col-md-6">
                    <h5><i class="fas fa-hands-helping"></i> Helper-Lagba</h5>
                    <p class="text-muted">Your trusted emergency services platform</p>
                </div>
                <div class="col-md-6 text-md-end">
                    <p class="mb-0">&copy; 2024 Helper-Lagba. All rights reserved.</p>
                </div>
            </div>
        </div>
    </footer>

    <!-- Bootstrap 5 JS -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>

    <script>
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Navbar background on scroll
        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            }
        });
    </script>
</body>
</html>
