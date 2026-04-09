import React from 'react';
import { createRoot } from 'react-dom/client';
import '../css/app.css';

function SimpleAdmin() {
    return (
        <div className="wrapper">
            {/* Navbar */}
            <nav className="main-header navbar navbar-expand navbar-white navbar-light">
                <ul className="navbar-nav">
                    <li className="nav-item">
                        <a className="nav-link" data-widget="pushmenu" href="#" role="button">
                            <i className="fas fa-bars"></i>
                        </a>
                    </li>
                    <li className="nav-item d-none d-sm-inline-block">
                        <a href="/admin" className="nav-link">Helper-Lagba</a>
                    </li>
                </ul>
                <ul className="navbar-nav ml-auto">
                    <li className="nav-item">
                        <a className="nav-link" href="/logout" onClick={(e) => { e.preventDefault(); document.getElementById('logout-form').submit(); }}>
                            <i className="fas fa-sign-out-alt"></i> Logout
                        </a>
                    </li>
                </ul>
            </nav>

            {/* Sidebar */}
            <aside className="main-sidebar sidebar-dark-primary elevation-4">
                <a href="/admin" className="brand-link">
                    <span className="brand-text font-weight-light">Helper-Lagba</span>
                </a>
                <div className="sidebar">
                    <nav className="mt-2">
                        <ul className="nav nav-pills nav-sidebar flex-column">
                            <li className="nav-item">
                                <a href="/admin" className="nav-link">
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
                                <a href="/admin/users/advanced" className="nav-link active">
                                    <i className="nav-icon fas fa-users-cog"></i>
                                    <p>Advanced Users</p>
                                </a>
                            </li>
                        </ul>
                    </nav>
                </div>
            </aside>

            {/* Content */}
            <div className="content-wrapper">
                <div className="content-header">
                    <div className="container-fluid">
                        <h1 className="m-0">Advanced Users</h1>
                    </div>
                </div>
                <section className="content">
                    <div className="container-fluid">
                        <div className="card">
                            <div className="card-header">
                                <h3 className="card-title">User Management</h3>
                            </div>
                            <div className="card-body">
                                <p>Advanced user management system is loading...</p>
                                <button className="btn btn-primary" onClick={() => alert('React is working!')}>
                                    Test React
                                </button>
                                <br /><br />
                                <div className="row">
                                    <div className="col-md-3">
                                        <div className="small-box bg-info">
                                            <div className="inner">
                                                <h3>3</h3>
                                                <p>Total Users</p>
                                            </div>
                                            <div className="icon">
                                                <i className="fas fa-users"></i>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-3">
                                        <div className="small-box bg-danger">
                                            <div className="inner">
                                                <h3>1</h3>
                                                <p>Admins</p>
                                            </div>
                                            <div className="icon">
                                                <i className="fas fa-user-shield"></i>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* Footer */}
            <footer className="main-footer">
                <strong>Helper-Lagba</strong> - Admin System
            </footer>
        </div>
    );
}

// Mount the React app
console.log('Simple Admin component loaded');
if (document.getElementById('app')) {
    console.log('Found app element, mounting React');
    const root = createRoot(document.getElementById('app'));
    root.render(<SimpleAdmin />);
    console.log('React mounted successfully');
} else {
    console.log('App element not found');
}

export default SimpleAdmin;
