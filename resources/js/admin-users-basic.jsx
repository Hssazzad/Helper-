import React from 'react';
import { createRoot } from 'react-dom/client';
import '../css/app.css';

function AdminUsers() {
    const [users, setUsers] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        // Initialize AdminLTE after component mounts
        if (typeof $ !== 'undefined' && typeof $.Layout !== 'undefined') {
            $('body').Layout();
        }

        // Fetch users data
        fetch('/api/users')
            .then(response => response.json())
            .then(data => {
                const usersData = data.data || data;
                setUsers(Array.isArray(usersData) ? usersData : []);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching users:', error);
                setUsers([]);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="wrapper">
                <div className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <h1 className="m-0">Users Management</h1>
                        </div>
                    </div>
                    <section className="content">
                        <div className="container-fluid">
                            <div className="text-center p-4">
                                <i className="fas fa-spinner fa-spin fa-2x"></i>
                                <p className="mt-2">Loading users...</p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        );
    }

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
                        <a className="nav-link" href="/logout">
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
                                <a href="/admin/users" className="nav-link active">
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

            {/* Content */}
            <div className="content-wrapper">
                <div className="content-header">
                    <div className="container-fluid">
                        <h1 className="m-0">Users Management</h1>
                    </div>
                </div>
                <section className="content">
                    <div className="container-fluid">
                        <div className="card">
                            <div className="card-header">
                                <h3 className="card-title">All Users</h3>
                            </div>
                            <div className="card-body">
                                <table className="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Role</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.map(user => (
                                            <tr key={user.id}>
                                                <td>{user.id}</td>
                                                <td>{user.name}</td>
                                                <td>{user.email}</td>
                                                <td>
                                                    <span className={`badge ${user.role === 'admin' ? 'bg-danger' : user.role === 'manager' ? 'bg-warning' : 'bg-info'}`}>
                                                        {user.role}
                                                    </span>
                                                </td>
                                                <td>
                                                    <button className="btn btn-sm btn-info">
                                                        <i className="fas fa-edit"></i>
                                                    </button>
                                                    <button className="btn btn-sm btn-danger ml-1">
                                                        <i className="fas fa-trash"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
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
if (document.getElementById('app')) {
    const root = createRoot(document.getElementById('app'));
    root.render(<AdminUsers />);
}
