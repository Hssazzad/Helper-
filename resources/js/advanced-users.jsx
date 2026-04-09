import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../css/app.css';

function AdvancedUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const [totalUsers, setTotalUsers] = useState(0);
    const [showModal, setShowModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [stats, setStats] = useState(null);
    const [sortField, setSortField] = useState('created_at');
    const [sortDirection, setSortDirection] = useState('desc');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: 'user'
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        // Initialize AdminLTE
        if (typeof $ !== 'undefined' && typeof $.Layout !== 'undefined') {
            $('body').Layout();
        }

        fetchUsers();
        fetchStats();
    }, [search, roleFilter, currentPage, perPage, sortField, sortDirection]);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams({
                search,
                role: roleFilter,
                page: currentPage,
                per_page: perPage,
                sort: sortField,
                direction: sortDirection
            });

            const response = await fetch(`/api/users?${params}`);
            const data = await response.json();

            console.log('API Response:', data);

            // Handle both paginated and non-paginated responses
            const usersData = data.data || data;
            setUsers(Array.isArray(usersData) ? usersData : []);
            setTotalUsers(data.total || usersData.length || 0);
        } catch (error) {
            console.error('Error fetching users:', error);
            setUsers([]);
        } finally {
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await fetch('/api/users/stats');
            const data = await response.json();
            setStats(data);
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});

        try {
            const url = editingUser ? `/api/users/${editingUser.id}` : '/api/users';
            const method = editingUser ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                setShowModal(false);
                resetForm();
                fetchUsers();
                fetchStats();
                alert(editingUser ? 'User updated successfully!' : 'User created successfully!');
            } else {
                setErrors(data.errors || {});
                const errorMessages = Object.values(data.errors || {}).flat().join('\n');
                alert(errorMessages || 'Error saving user');
            }
        } catch (error) {
            console.error('Error saving user:', error);
            alert('An error occurred while saving the user.');
        }
    };

    const handleEdit = (user) => {
        setEditingUser(user);
        setFormData({
            name: user.name,
            email: user.email,
            password: '',
            password_confirmation: '',
            role: user.role
        });
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this user?')) return;

        try {
            const response = await fetch(`/api/users/${id}`, {
                method: 'DELETE',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
                }
            });

            const data = await response.json();

            if (response.ok) {
                fetchUsers();
                fetchStats();
                alert('User deleted successfully!');
            } else {
                alert(data.error || 'Error deleting user');
            }
        } catch (error) {
            console.error('Error deleting user:', error);
            alert('An error occurred while deleting the user.');
        }
    };

    const handleBulkDelete = async () => {
        if (selectedUsers.length === 0) {
            alert('Please select users to delete');
            return;
        }

        if (!confirm(`Are you sure you want to delete ${selectedUsers.length} users?`)) return;

        try {
            const response = await fetch('/api/users/bulk-delete', {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
                },
                body: JSON.stringify({ ids: selectedUsers })
            });

            const data = await response.json();

            if (response.ok) {
                setSelectedUsers([]);
                fetchUsers();
                fetchStats();
                alert('Users deleted successfully!');
            } else {
                alert(data.error || 'Error deleting users');
            }
        } catch (error) {
            console.error('Error bulk deleting users:', error);
            alert('An error occurred while deleting users.');
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            email: '',
            password: '',
            password_confirmation: '',
            role: 'user'
        });
        setEditingUser(null);
        setErrors({});
    };

    const handleSort = (field) => {
        if (sortField === field) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortDirection('asc');
        }
    };

    const toggleUserSelection = (id) => {
        setSelectedUsers(prev =>
            prev.includes(id)
                ? prev.filter(uid => uid !== id)
                : [...prev, id]
        );
    };

    const toggleAllUsers = () => {
        if (selectedUsers.length === users.length) {
            setSelectedUsers([]);
        } else {
            setSelectedUsers(users.map(user => user.id));
        }
    };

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
                                <a href="#" className="nav-link">
                                    <i className="nav-icon fas fa-cog"></i>
                                    <p>Settings</p>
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
                                <h1 className="m-0">Advanced User Management</h1>
                            </div>
                            <div className="col-sm-6">
                                <ol className="breadcrumb float-sm-right">
                                    <li className="breadcrumb-item"><a href="/admin">Home</a></li>
                                    <li className="breadcrumb-item active">Users</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>

                <section className="content">
                    <div className="container-fluid">
                        {/* Statistics Cards */}
                        {stats && (
                            <div className="row">
                                <div className="col-lg-3 col-6">
                                    <div className="small-box bg-info">
                                        <div className="inner">
                                            <h3>{stats.total_users}</h3>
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
                                            <h3>{stats.admin_count}</h3>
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
                                            <h3>{stats.manager_count}</h3>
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
                                            <h3>{stats.user_count}</h3>
                                            <p>Regular Users</p>
                                        </div>
                                        <div className="icon">
                                            <i className="fas fa-user"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Controls */}
                        <div className="row">
                            <div className="col-12">
                                <div className="card">
                                    <div className="card-header">
                                        <h3 className="card-title">User Management</h3>
                                        <div className="card-tools">
                                            <button
                                                className="btn btn-primary btn-sm"
                                                onClick={() => { resetForm(); setShowModal(true); }}
                                            >
                                                <i className="fas fa-plus"></i> Add User
                                            </button>
                                            {selectedUsers.length > 0 && (
                                                <button
                                                    className="btn btn-danger btn-sm ml-2"
                                                    onClick={handleBulkDelete}
                                                >
                                                    <i className="fas fa-trash"></i> Delete Selected ({selectedUsers.length})
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                    <div className="card-body">
                                        {/* Search and Filters */}
                                        <div className="row mb-3">
                                            <div className="col-md-4">
                                                <div className="input-group">
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        placeholder="Search users..."
                                                        value={search}
                                                        onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                                                    />
                                                    <div className="input-group-append">
                                                        <span className="input-group-text">
                                                            <i className="fas fa-search"></i>
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-md-3">
                                                <select
                                                    className="form-control"
                                                    value={roleFilter}
                                                    onChange={(e) => { setRoleFilter(e.target.value); setCurrentPage(1); }}
                                                >
                                                    <option value="all">All Roles</option>
                                                    <option value="admin">Admin</option>
                                                    <option value="manager">Manager</option>
                                                    <option value="user">User</option>
                                                </select>
                                            </div>
                                            <div className="col-md-2">
                                                <select
                                                    className="form-control"
                                                    value={perPage}
                                                    onChange={(e) => { setPerPage(e.target.value); setCurrentPage(1); }}
                                                >
                                                    <option value="10">10 per page</option>
                                                    <option value="25">25 per page</option>
                                                    <option value="50">50 per page</option>
                                                    <option value="100">100 per page</option>
                                                </select>
                                            </div>
                                        </div>

                                        {/* Users Table */}
                                        {loading ? (
                                            <div className="text-center p-4">
                                                <i className="fas fa-spinner fa-spin fa-2x"></i>
                                                <p className="mt-2">Loading users...</p>
                                            </div>
                                        ) : (
                                            <>
                                                <div className="table-responsive">
                                                    <table className="table table-hover">
                                                        <thead>
                                                            <tr>
                                                                <th>
                                                                    <input
                                                                        type="checkbox"
                                                                        checked={selectedUsers.length === users.length}
                                                                        onChange={toggleAllUsers}
                                                                    />
                                                                </th>
                                                                <th
                                                                    className="cursor-pointer"
                                                                    onClick={() => handleSort('id')}
                                                                >
                                                                    ID {sortField === 'id' && (sortDirection === 'asc' ? '↑' : '↓')}
                                                                </th>
                                                                <th
                                                                    className="cursor-pointer"
                                                                    onClick={() => handleSort('name')}
                                                                >
                                                                    Name {sortField === 'name' && (sortDirection === 'asc' ? '↑' : '↓')}
                                                                </th>
                                                                <th
                                                                    className="cursor-pointer"
                                                                    onClick={() => handleSort('email')}
                                                                >
                                                                    Email {sortField === 'email' && (sortDirection === 'asc' ? '↑' : '↓')}
                                                                </th>
                                                                <th
                                                                    className="cursor-pointer"
                                                                    onClick={() => handleSort('role')}
                                                                >
                                                                    Role {sortField === 'role' && (sortDirection === 'asc' ? '↑' : '↓')}
                                                                </th>
                                                                <th
                                                                    className="cursor-pointer"
                                                                    onClick={() => handleSort('created_at')}
                                                                >
                                                                    Created {sortField === 'created_at' && (sortDirection === 'asc' ? '↑' : '↓')}
                                                                </th>
                                                                <th>Actions</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {users.map(user => (
                                                                <tr key={user.id}>
                                                                    <td>
                                                                        <input
                                                                            type="checkbox"
                                                                            checked={selectedUsers.includes(user.id)}
                                                                            onChange={() => toggleUserSelection(user.id)}
                                                                        />
                                                                    </td>
                                                                    <td>{user.id}</td>
                                                                    <td>{user.name}</td>
                                                                    <td>{user.email}</td>
                                                                    <td>
                                                                        <span className={`badge ${user.role === 'admin' ? 'bg-danger' : user.role === 'manager' ? 'bg-warning' : 'bg-info'}`}>
                                                                            {user.role}
                                                                        </span>
                                                                    </td>
                                                                    <td>{new Date(user.created_at).toLocaleDateString()}</td>
                                                                    <td>
                                                                        <button
                                                                            className="btn btn-sm btn-info"
                                                                            onClick={() => handleEdit(user)}
                                                                        >
                                                                            <i className="fas fa-edit"></i>
                                                                        </button>
                                                                        <button
                                                                            className="btn btn-sm btn-danger ml-1"
                                                                            onClick={() => handleDelete(user.id)}
                                                                        >
                                                                            <i className="fas fa-trash"></i>
                                                                        </button>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>

                                                {/* Pagination */}
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <div>
                                                        Showing {users.length} of {totalUsers} users
                                                    </div>
                                                    <nav>
                                                        <ul className="pagination">
                                                            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                                                                <button
                                                                    className="page-link"
                                                                    onClick={() => setCurrentPage(currentPage - 1)}
                                                                    disabled={currentPage === 1}
                                                                >
                                                                    Previous
                                                                </button>
                                                            </li>
                                                            {[...Array(Math.ceil(totalUsers / perPage))].map((_, i) => (
                                                                <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                                                                    <button
                                                                        className="page-link"
                                                                        onClick={() => setCurrentPage(i + 1)}
                                                                    >
                                                                        {i + 1}
                                                                    </button>
                                                                </li>
                                                            ))}
                                                            <li className={`page-item ${currentPage >= Math.ceil(totalUsers / perPage) ? 'disabled' : ''}`}>
                                                                <button
                                                                    className="page-link"
                                                                    onClick={() => setCurrentPage(currentPage + 1)}
                                                                    disabled={currentPage >= Math.ceil(totalUsers / perPage)}
                                                                >
                                                                    Next
                                                                </button>
                                                            </li>
                                                        </ul>
                                                    </nav>
                                                </div>
                                            </>
                                        )}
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

            {/* User Modal */}
            {showModal && (
                <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h4 className="modal-title">{editingUser ? 'Edit User' : 'Add New User'}</h4>
                                <button type="button" className="close" onClick={() => setShowModal(false)}>
                                    <span>&times;</span>
                                </button>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="modal-body">
                                    <div className="form-group">
                                        <label>Name</label>
                                        <input
                                            type="text"
                                            className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                            value={formData.name}
                                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                                            required
                                        />
                                        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                                    </div>
                                    <div className="form-group">
                                        <label>Email</label>
                                        <input
                                            type="email"
                                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                            value={formData.email}
                                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                                            required
                                        />
                                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                                    </div>
                                    <div className="form-group">
                                        <label>Role</label>
                                        <select
                                            className={`form-control ${errors.role ? 'is-invalid' : ''}`}
                                            value={formData.role}
                                            onChange={(e) => setFormData({...formData, role: e.target.value})}
                                            required
                                        >
                                            <option value="user">User</option>
                                            <option value="manager">Manager</option>
                                            <option value="admin">Admin</option>
                                        </select>
                                        {errors.role && <div className="invalid-feedback">{errors.role}</div>}
                                    </div>
                                    <div className="form-group">
                                        <label>Password {editingUser && '(leave blank to keep current)'}</label>
                                        <input
                                            type="password"
                                            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                                            value={formData.password}
                                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                                            required={!editingUser}
                                        />
                                        {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                                    </div>
                                    {!editingUser && (
                                        <div className="form-group">
                                            <label>Confirm Password</label>
                                            <input
                                                type="password"
                                                className={`form-control ${errors.password_confirmation ? 'is-invalid' : ''}`}
                                                value={formData.password_confirmation}
                                                onChange={(e) => setFormData({...formData, password_confirmation: e.target.value})}
                                                required
                                            />
                                            {errors.password_confirmation && <div className="invalid-feedback">{errors.password_confirmation}</div>}
                                        </div>
                                    )}
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary">
                                        {editingUser ? 'Update' : 'Create'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// Mount the React app
if (document.getElementById('app')) {
    const root = createRoot(document.getElementById('app'));
    root.render(<AdvancedUsers />);
}

export default AdvancedUsers;
