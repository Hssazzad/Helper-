import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../css/app.css';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        total_users: 0,
        admin_count: 0,
        manager_count: 0,
        user_count: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Initialize AdminLTE after component mounts
        if (typeof $ !== 'undefined' && typeof $.Layout !== 'undefined') {
            $('body').Layout();
            console.log('AdminLTE initialized from React Dashboard');
        }

        // Fetch stats data
        fetch('/api/users/stats')
            .then(response => response.json())
            .then(data => {
                setStats(data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching stats:', error);
                setLoading(false);
            });
    }, []);

    return (
        <div className="wrapper">
            {/* Navbar */}
            <nav className="main-header navbar navbar-expand navbar-white navbar-light">
                <ul className="navbar-nav">
                    <li className="nav-item">
                        <a className="nav-link" data-widget="pushmenu" href="#" role="button" onClick={(e) => { e.preventDefault(); }}>
                            <i className="fas fa-bars"></i>
                        </a>
                    </li>
                    <li className="nav-item d-none d-sm-inline-block">
                        <a href="/admin" className="nav-link">Helper-Lagba</a>
                    </li>
                </ul>

                {/* Right navbar links */}
                <ul className="navbar-nav ml-auto">
                    <li className="nav-item">
                        <a className="nav-link" href="/logout" onClick={(e) => { e.preventDefault(); document.getElementById('logout-form').submit(); }}>
                            <i className="fas fa-sign-out-alt"></i> Logout
                        </a>
                    </li>
                </ul>
            </nav>

            {/* Main Sidebar Container */}
            <aside className="main-sidebar sidebar-dark-primary elevation-4">
                <a href="/admin" className="brand-link">
                    <span className="brand-text font-weight-light">Helper-Lagba</span>
                </a>

                <div className="sidebar">
                    <nav className="mt-2">
                        <ul className="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu">
                            <li className="nav-item">
                                <a href="/admin" className="nav-link active">
                                    <i className="nav-icon fas fa-tachometer-alt"></i>
                                    <p>Dashboard</p>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="/admin/users" className="nav-link">
                                    <i className="nav-icon fas fa-users"></i>
                                    <p>Users</p>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="/admin/users/advanced" className="nav-link">
                                    <i className="nav-icon fas fa-users-cog"></i>
                                    <p>Advanced Users</p>
                                </a>
                            </li>
                        </ul>
                    </nav>
                </div>
            </aside>

            {/* Content Wrapper */}
            <div className="content-wrapper">
                <div className="content-header">
                    <div className="container-fluid">
                        <div className="row mb-2">
                            <div className="col-sm-6">
                                <h1 className="m-0">Dashboard</h1>
                            </div>
                            <div className="col-sm-6">
                                <ol className="breadcrumb float-sm-right">
                                    <li className="breadcrumb-item active">Home</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>

                <section className="content">
                    <div className="container-fluid">
                        {/* Statistics Cards */}
                        <div className="row">
                            <div className="col-lg-3 col-6">
                                <div className="small-box bg-info">
                                    <div className="inner">
                                        <h3>{loading ? '...' : stats.total_users}</h3>
                                        <p>Total Users</p>
                                    </div>
                                    <div className="icon">
                                        <i className="fas fa-users"></i>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-6">
                                <div className="small-box bg-danger">
                                    <div className="inner">
                                        <h3>{loading ? '...' : stats.admin_count}</h3>
                                        <p>Admins</p>
                                    </div>
                                    <div className="icon">
                                        <i className="fas fa-user-shield"></i>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-6">
                                <div className="small-box bg-warning">
                                    <div className="inner">
                                        <h3>{loading ? '...' : stats.manager_count}</h3>
                                        <p>Managers</p>
                                    </div>
                                    <div className="icon">
                                        <i className="fas fa-user-tie"></i>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-6">
                                <div className="small-box bg-success">
                                    <div className="inner">
                                        <h3>{loading ? '...' : stats.user_count}</h3>
                                        <p>Regular Users</p>
                                    </div>
                                    <div className="icon">
                                        <i className="fas fa-user"></i>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Dashboard Content */}
                        <div className="row">
                            <div className="col-md-6">
                                <div className="card">
                                    <div className="card-header">
                                        <h3 className="card-title">Quick Actions</h3>
                                    </div>
                                    <div className="card-body">
                                        <div className="d-grid gap-2">
                                            <a href="/admin/users" className="btn btn-primary">
                                                <i className="fas fa-users"></i> Manage Users
                                            </a>
                                            <a href="/admin/users/advanced" className="btn btn-info">
                                                <i className="fas fa-users-cog"></i> Advanced User Management
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="card">
                                    <div className="card-header">
                                        <h3 className="card-title">System Information</h3>
                                    </div>
                                    <div className="card-body">
                                        <p><strong>Application:</strong> Helper-Lagba</p>
                                        <p><strong>Version:</strong> 1.0.0</p>
                                        <p><strong>Environment:</strong> Local Development</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* Footer */}
            <footer className="main-footer">
                <div className="float-right d-none d-sm-block">
                    <b>Version</b> 1.0.0
                </div>
                <strong>Copyright &copy; 2024 <a href="#">Helper-Lagba</a>.</strong> All rights reserved.
            </footer>
        </div>
    );
};

// Mount the React app
if (document.getElementById('app')) {
    const root = createRoot(document.getElementById('app'));
    root.render(<AdminDashboard />);
}

export default AdminDashboard;
