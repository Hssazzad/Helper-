<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Customer Dashboard - Helper-Lagba</title>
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
            background: var(--light-bg);
        }
        
        .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            height: 100vh;
            width: 280px;
            background: linear-gradient(135deg, var(--dark-color), #34495E);
            padding: 20px;
            z-index: 1000;
            transition: all 0.3s ease;
        }
        
        .sidebar.collapsed {
            width: 80px;
        }
        
        .main-content {
            margin-left: 280px;
            padding: 20px;
            transition: all 0.3s ease;
        }
        
        .main-content.expanded {
            margin-left: 80px;
        }
        
        .brand {
            color: white;
            font-size: 1.5rem;
            font-weight: 700;
            margin-bottom: 40px;
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .nav-item {
            margin-bottom: 10px;
        }
        
        .nav-link {
            color: rgba(255,255,255,0.8);
            text-decoration: none;
            padding: 15px;
            border-radius: 10px;
            display: flex;
            align-items: center;
            gap: 15px;
            transition: all 0.3s ease;
            font-weight: 500;
        }
        
        .nav-link:hover, .nav-link.active {
            background: rgba(255,255,255,0.1);
            color: white;
        }
        
        .nav-link i {
            width: 20px;
            text-align: center;
        }
        
        .card {
            border: none;
            border-radius: 15px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.08);
            margin-bottom: 20px;
        }
        
        .card-header {
            background: white;
            border-bottom: 1px solid #f0f0f0;
            border-radius: 15px 15px 0 0 !important;
            padding: 20px;
            font-weight: 600;
        }
        
        .form-control, .form-select {
            border-radius: 10px;
            border: 1px solid #e0e0e0;
            padding: 12px 15px;
            font-weight: 500;
        }
        
        .form-control:focus, .form-select:focus {
            border-color: var(--primary-color);
            box-shadow: 0 0 0 0.2rem rgba(255, 107, 53, 0.25);
        }
        
        .btn-primary {
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            border: none;
            border-radius: 10px;
            padding: 12px 30px;
            font-weight: 600;
            transition: all 0.3s ease;
        }
        
        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 30px rgba(255, 107, 53, 0.3);
        }
        
        .service-badge {
            padding: 8px 15px;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 600;
        }
        
        .priority-badge {
            padding: 5px 12px;
            border-radius: 15px;
            font-size: 0.75rem;
            font-weight: 600;
        }
        
        .request-card {
            border: 1px solid #f0f0f0;
            border-radius: 15px;
            padding: 20px;
            margin-bottom: 15px;
            transition: all 0.3s ease;
        }
        
        .request-card:hover {
            box-shadow: 0 5px 20px rgba(0,0,0,0.1);
            transform: translateY(-2px);
        }
        
        .status-badge {
            padding: 5px 12px;
            border-radius: 15px;
            font-size: 0.75rem;
            font-weight: 600;
        }
        
        .top-bar {
            background: white;
            padding: 15px 20px;
            border-radius: 15px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
            margin-bottom: 20px;
            display: flex;
            justify-content: between;
            align-items: center;
        }
        
        .user-avatar {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: 600;
        }
        
        .service-icon {
            width: 50px;
            height: 50px;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 1.2rem;
        }
        
        .medical-icon { background: linear-gradient(135deg, #E74C3C, #C0392B); }
        .mechanical-icon { background: linear-gradient(135deg, #F39C12, #D68910); }
        .home-icon { background: linear-gradient(135deg, #3498DB, #2980B9); }
        .tech-icon { background: linear-gradient(135deg, #9B59B6, #8E44AD); }
        .transport-icon { background: linear-gradient(135deg, #27AE60, #229954); }
        .other-icon { background: linear-gradient(135deg, #95A5A6, #7F8C8D); }
        
        .emergency-btn {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--danger-color), #C0392B);
            border: none;
            color: white;
            font-size: 1.5rem;
            box-shadow: 0 5px 20px rgba(231, 76, 60, 0.4);
            transition: all 0.3s ease;
            z-index: 999;
        }
        
        .emergency-btn:hover {
            transform: scale(1.1);
            box-shadow: 0 8px 30px rgba(231, 76, 60, 0.6);
        }
        
        .stats-card {
            background: white;
            border-radius: 15px;
            padding: 20px;
            text-align: center;
            box-shadow: 0 3px 15px rgba(0,0,0,0.08);
            transition: all 0.3s ease;
        }
        
        .stats-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 5px 25px rgba(0,0,0,0.12);
        }
        
        .stats-number {
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 5px;
        }
        
        .toggle-sidebar {
            position: fixed;
            top: 20px;
            left: 20px;
            z-index: 1001;
            background: var(--primary-color);
            border: none;
            color: white;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: none;
        }
        
        @media (max-width: 768px) {
            .sidebar {
                transform: translateX(-100%);
            }
            
            .sidebar.show {
                transform: translateX(0);
            }
            
            .main-content {
                margin-left: 0;
            }
            
            .toggle-sidebar {
                display: block;
            }
        }
    </style>
</head>
<body>
    <!-- Toggle Sidebar Button (Mobile) -->
    <button class="toggle-sidebar" onclick="toggleSidebar()">
        <i class="fas fa-bars"></i>
    </button>

    <!-- Sidebar -->
    <div class="sidebar" id="sidebar">
        <a href="#" class="brand">
            <i class="fas fa-hands-helping"></i>
            <span>Helper-Lagba</span>
        </a>
        
        <div class="nav-menu">
            <div class="nav-item">
                <a href="#" class="nav-link active">
                    <i class="fas fa-home"></i>
                    <span>Dashboard</span>
                </a>
            </div>
            <div class="nav-item">
                <a href="#" class="nav-link">
                    <i class="fas fa-exclamation-triangle"></i>
                    <span>Request Help</span>
                </a>
            </div>
            <div class="nav-item">
                <a href="#" class="nav-link">
                    <i class="fas fa-history"></i>
                    <span>My Requests</span>
                </a>
            </div>
            <div class="nav-item">
                <a href="#" class="nav-link">
                    <i class="fas fa-user"></i>
                    <span>Profile</span>
                </a>
            </div>
            <div class="nav-item">
                <a href="#" class="nav-link">
                    <i class="fas fa-cog"></i>
                    <span>Settings</span>
                </a>
            </div>
        </div>
        
        <div class="mt-auto">
            <div class="nav-item">
                <a href="#" class="nav-link" onclick="document.getElementById('logout-form').submit()">
                    <i class="fas fa-sign-out-alt"></i>
                    <span>Logout</span>
                </a>
            </div>
        </div>
    </div>

    <!-- Main Content -->
    <div class="main-content" id="mainContent">
        <!-- Top Bar -->
        <div class="top-bar">
            <div class="d-flex justify-content-between align-items-center w-100">
                <div>
                    <h4 class="mb-0">Welcome back, <span id="userName">User</span>!</h4>
                    <small class="text-muted">Get emergency help anytime, anywhere</small>
                </div>
                <div class="d-flex align-items-center gap-3">
                    <div class="text-end">
                        <div class="user-avatar" id="userAvatar">U</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Emergency Request Form -->
        <div class="row">
            <div class="col-lg-8">
                <div class="card">
                    <div class="card-header">
                        <i class="fas fa-exclamation-triangle text-danger"></i> Request Emergency Help
                    </div>
                    <div class="card-body">
                        <form id="emergencyRequestForm">
                            <div class="row">
                                <div class="col-md-6 mb-3">
                                    <label class="form-label">Service Type</label>
                                    <select class="form-select" id="serviceType" required>
                                        <option value="">Choose service...</option>
                                        <option value="1">🏥 Medical Emergency</option>
                                        <option value="2">🔧 Mechanical Repair</option>
                                        <option value="3">🏠 Home Services</option>
                                        <option value="4">💻 Technical Support</option>
                                        <option value="5">🚗 Transportation</option>
                                        <option value="6">⚡ Other Services</option>
                                    </select>
                                </div>
                                <div class="col-md-6 mb-3">
                                    <label class="form-label">Priority Level</label>
                                    <select class="form-select" id="priority" required>
                                        <option value="low">Low - Not urgent</option>
                                        <option value="medium" selected>Medium - Normal</option>
                                        <option value="urgent">Urgent - Emergency</option>
                                    </select>
                                </div>
                            </div>
                            
                            <div class="mb-3">
                                <label class="form-label">Title</label>
                                <input type="text" class="form-control" id="title" placeholder="Brief description of your emergency" required>
                            </div>
                            
                            <div class="mb-3">
                                <label class="form-label">Description</label>
                                <textarea class="form-control" id="description" rows="4" placeholder="Describe your emergency in detail..." required></textarea>
                            </div>
                            
                            <div class="mb-3">
                                <label class="form-label">Location</label>
                                <div class="input-group">
                                    <input type="text" class="form-control" id="location" placeholder="Enter your address" required>
                                    <button class="btn btn-outline-secondary" type="button" onclick="getCurrentLocation()">
                                        <i class="fas fa-map-marker-alt"></i> Use Location
                                    </button>
                                </div>
                            </div>
                            
                            <div class="mb-3">
                                <label class="form-label">Offered Price (Optional)</label>
                                <div class="input-group">
                                    <span class="input-group-text">$</span>
                                    <input type="number" class="form-control" id="offeredPrice" placeholder="0.00" step="0.01">
                                </div>
                                <small class="text-muted">Leave empty for helper to suggest price</small>
                            </div>
                            
                            <button type="submit" class="btn btn-primary btn-lg">
                                <i class="fas fa-paper-plane"></i> Submit Emergency Request
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            
            <div class="col-lg-4">
                <!-- Quick Stats -->
                <div class="row">
                    <div class="col-12 mb-3">
                        <div class="stats-card">
                            <div class="stats-number text-primary">24/7</div>
                            <div class="text-muted">Available</div>
                        </div>
                    </div>
                    <div class="col-12 mb-3">
                        <div class="stats-card">
                            <div class="stats-number text-success">5min</div>
                            <div class="text-muted">Avg Response</div>
                        </div>
                    </div>
                </div>
                
                <!-- Service Categories -->
                <div class="card">
                    <div class="card-header">
                        <i class="fas fa-th-large"></i> Available Services
                    </div>
                    <div class="card-body">
                        <div class="row text-center">
                            <div class="col-6 mb-3">
                                <div class="service-icon medical-icon mx-auto mb-2">
                                    <i class="fas fa-heartbeat"></i>
                                </div>
                                <small>Medical</small>
                            </div>
                            <div class="col-6 mb-3">
                                <div class="service-icon mechanical-icon mx-auto mb-2">
                                    <i class="fas fa-wrench"></i>
                                </div>
                                <small>Mechanical</small>
                            </div>
                            <div class="col-6 mb-3">
                                <div class="service-icon home-icon mx-auto mb-2">
                                    <i class="fas fa-home"></i>
                                </div>
                                <small>Home</small>
                            </div>
                            <div class="col-6 mb-3">
                                <div class="service-icon tech-icon mx-auto mb-2">
                                    <i class="fas fa-laptop"></i>
                                </div>
                                <small>Technical</small>
                            </div>
                            <div class="col-6 mb-3">
                                <div class="service-icon transport-icon mx-auto mb-2">
                                    <i class="fas fa-car"></i>
                                </div>
                                <small>Transport</small>
                            </div>
                            <div class="col-6 mb-3">
                                <div class="service-icon other-icon mx-auto mb-2">
                                    <i class="fas fa-ellipsis-h"></i>
                                </div>
                                <small>Other</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- My Requests -->
        <div class="row">
            <div class="col-12">
                <div class="card">
                    <div class="card-header">
                        <i class="fas fa-history"></i> My Recent Requests
                    </div>
                    <div class="card-body">
                        <div id="myRequests">
                            <div class="text-center py-5">
                                <i class="fas fa-spinner fa-spin"></i> Loading your requests...
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Emergency Button -->
    <button class="emergency-btn" onclick="scrollToForm()">
        <i class="fas fa-exclamation-triangle"></i>
    </button>

    <!-- Logout Form -->
    <form id="logout-form" action="/logout" method="POST" style="display: none;">
        @csrf
    </form>

    <!-- Bootstrap 5 JS -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    
    <script>
        // Load user info
        fetch('/api/user')
            .then(response => response.json())
            .then(data => {
                document.getElementById('userName').textContent = data.name;
                document.getElementById('userAvatar').textContent = data.name.charAt(0).toUpperCase();
            });

        // Load my requests
        function loadMyRequests() {
            fetch('/api/my-emergency-requests')
                .then(response => response.json())
                .then(data => {
                    const container = document.getElementById('myRequests');
                    if (data.length > 0) {
                        container.innerHTML = data.map(request => `
                            <div class="request-card">
                                <div class="d-flex justify-content-between align-items-start">
                                    <div>
                                        <h6 class="mb-2">${request.title}</h6>
                                        <div class="mb-2">
                                            <span class="service-badge bg-info text-white">${request.service_type}</span>
                                            <span class="priority-badge bg-${getPriorityColor(request.priority)} text-white ms-2">${request.priority}</span>
                                        </div>
                                        <small class="text-muted">${request.created_at}</small>
                                    </div>
                                    <div>
                                        <span class="status-badge bg-${getStatusColor(request.status)} text-white">${request.status}</span>
                                    </div>
                                </div>
                                ${request.helper_name ? `<small class="text-info mt-2 d-block">Helper: ${request.helper_name}</small>` : ''}
                            </div>
                        `).join('');
                    } else {
                        container.innerHTML = '<div class="text-center py-5 text-muted"><i class="fas fa-inbox"></i><br>No emergency requests yet.</div>';
                    }
                })
                .catch(error => {
                    document.getElementById('myRequests').innerHTML = '<div class="text-center py-5 text-danger"><i class="fas fa-exclamation-triangle"></i><br>Unable to load requests.</div>';
                });
        }

        // Submit emergency request
        document.getElementById('emergencyRequestForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                service_id: document.getElementById('serviceType').value,
                priority: document.getElementById('priority').value,
                title: document.getElementById('title').value,
                description: document.getElementById('description').value,
                location: document.getElementById('location').value,
                offered_price: document.getElementById('offeredPrice').value || null,
                requested_at: new Date().toISOString()
            };

            fetch('/api/emergency-requests', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                },
                body: JSON.stringify(formData)
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert('Emergency request submitted successfully! Helpers will be notified.');
                    document.getElementById('emergencyRequestForm').reset();
                    loadMyRequests();
                } else {
                    alert('Error submitting request: ' + (data.message || 'Unknown error'));
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Error submitting request. Please try again.');
            });
        });

        // Get current location
        function getCurrentLocation() {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(function(position) {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;
                    document.getElementById('location').value = `Lat: ${lat.toFixed(6)}, Lng: ${lng.toFixed(6)}`;
                    alert('Location captured! (In production, this will convert to actual address)');
                }, function(error) {
                    alert('Unable to get your location. Please enter address manually.');
                });
            } else {
                alert('Geolocation is not supported by your browser.');
            }
        }

        // Scroll to form
        function scrollToForm() {
            document.getElementById('emergencyRequestForm').scrollIntoView({ behavior: 'smooth' });
        }

        // Toggle sidebar (mobile)
        function toggleSidebar() {
            document.getElementById('sidebar').classList.toggle('show');
        }

        // Helper functions
        function getPriorityColor(priority) {
            const colors = {
                'urgent': 'danger',
                'medium': 'warning',
                'low' => 'info'
            };
            return colors[priority] || 'secondary';
        }

        function getStatusColor(status) {
            const colors = {
                'pending' => 'warning',
                'accepted' => 'info',
                'in_progress' => 'primary',
                'completed' => 'success',
                'cancelled' => 'danger'
            };
            return colors[status] || 'secondary';
        }

        // Initialize
        loadMyRequests();
    </script>
</body>
</html>
