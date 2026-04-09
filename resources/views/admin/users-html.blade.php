<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Advanced User Management - Helper-Lagba Admin</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <!-- Google Font: Source Sans Pro -->
    <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Source+Sans+Pro:300,400,400i,700&display=fallback">
    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- AdminLTE Theme style -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/admin-lte@3.2/dist/css/adminlte.min.css">

    @vite(['resources/css/app.css'])
</head>
<body class="hold-transition sidebar-mini layout-fixed">
    <div class="wrapper">
        <!-- Navbar -->
        <nav class="main-header navbar navbar-expand navbar-white navbar-light">
            <ul class="navbar-nav">
                <li class="nav-item">
                    <a class="nav-link" data-widget="pushmenu" href="#" role="button">
                        <i class="fas fa-bars"></i>
                    </a>
                </li>
                <li class="nav-item d-none d-sm-inline-block">
                    <a href="/admin" class="nav-link">Helper-Lagba</a>
                </li>
            </ul>
            <ul class="navbar-nav ml-auto">
                <li class="nav-item">
                    <a class="nav-link" href="/logout">
                        <i class="fas fa-sign-out-alt"></i> Logout
                    </a>
                </li>
            </ul>
        </nav>

        <!-- Sidebar -->
        <aside class="main-sidebar sidebar-dark-primary elevation-4">
            <a href="/admin" class="brand-link">
                <span class="brand-text font-weight-light">Helper-Lagba</span>
            </a>
            <div class="sidebar">
                <nav class="mt-2">
                    <ul class="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu">
                        <li class="nav-item">
                            <a href="/admin" class="nav-link">
                                <i class="nav-icon fas fa-tachometer-alt"></i>
                                <p>Dashboard</p>
                            </a>
                        </li>
                        <li class="nav-item">
                            <a href="/admin/users" class="nav-link">
                                <i class="nav-icon fas fa-users"></i>
                                <p>Users</p>
                            </a>
                        </li>
                        <li class="nav-item">
                            <a href="/admin/users/advanced" class="nav-link active">
                                <i class="nav-icon fas fa-users-cog"></i>
                                <p>Advanced Users</p>
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
        </aside>

        <!-- Content -->
        <div class="content-wrapper">
            <div class="content-header">
                <div class="container-fluid">
                    <div class="row mb-2">
                        <div class="col-sm-6">
                            <h1 class="m-0">Advanced User Management</h1>
                        </div>
                        <div class="col-sm-6">
                            <ol class="breadcrumb float-sm-right">
                                <li class="breadcrumb-item"><a href="/admin">Home</a></li>
                                <li class="breadcrumb-item active">Users</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>

            <section class="content">
                <div class="container-fluid">
                    <!-- Statistics Cards -->
                    <div class="row">
                        <div class="col-lg-3 col-6">
                            <div class="small-box bg-info">
                                <div class="inner">
                                    <h3 id="total-users">0</h3>
                                    <p>Total Users</p>
                                </div>
                                <div class="icon">
                                    <i class="fas fa-users"></i>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-3 col-6">
                            <div class="small-box bg-danger">
                                <div class="inner">
                                    <h3 id="admin-count">0</h3>
                                    <p>Admins</p>
                                </div>
                                <div class="icon">
                                    <i class="fas fa-user-shield"></i>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-3 col-6">
                            <div class="small-box bg-warning">
                                <div class="inner">
                                    <h3 id="manager-count">0</h3>
                                    <p>Managers</p>
                                </div>
                                <div class="icon">
                                    <i class="fas fa-user-tie"></i>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-3 col-6">
                            <div class="small-box bg-success">
                                <div class="inner">
                                    <h3 id="user-count">0</h3>
                                    <p>Regular Users</p>
                                </div>
                                <div class="icon">
                                    <i class="fas fa-user"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Main Card -->
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">User Management</h3>
                            <div class="card-tools">
                                <button type="button" class="btn btn-primary btn-sm" onclick="openAddUserModal()">
                                    <i class="fas fa-plus"></i> Add User
                                </button>
                                <button type="button" class="btn btn-danger btn-sm ml-2" onclick="bulkDeleteUsers()" id="bulk-delete-btn" style="display: none;">
                                    <i class="fas fa-trash"></i> Delete Selected (<span id="selected-count">0</span>)
                                </button>
                                <button type="button" class="btn btn-tool" data-card-widget="collapse" title="Collapse">
                                    <i class="fas fa-minus"></i>
                                </button>
                            </div>
                        </div>
                        <div class="card-body">
                            <!-- Search and Filters -->
                            <div class="row mb-3">
                                <div class="col-md-4">
                                    <div class="input-group">
                                        <input type="text" class="form-control" id="search-input" placeholder="Search users..." onkeyup="searchUsers()">
                                        <div class="input-group-append">
                                            <span class="input-group-text">
                                                <i class="fas fa-search"></i>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <select class="form-control" id="role-filter" onchange="filterUsers()">
                                        <option value="all">All Roles</option>
                                        <option value="admin">Admin</option>
                                        <option value="manager">Manager</option>
                                        <option value="user">User</option>
                                    </select>
                                </div>
                                <div class="col-md-2">
                                    <select class="form-control" id="per-page" onchange="changePerPage()">
                                        <option value="10">10 per page</option>
                                        <option value="25">25 per page</option>
                                        <option value="50">50 per page</option>
                                        <option value="100">100 per page</option>
                                    </select>
                                </div>
                            </div>

                            <!-- Users Table -->
                            <div class="table-responsive">
                                <table class="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>
                                                <input type="checkbox" id="select-all" onchange="toggleSelectAll()">
                                            </th>
                                            <th onclick="sortTable('id')">
                                                ID <i class="fas fa-sort"></i>
                                            </th>
                                            <th onclick="sortTable('name')">
                                                Name <i class="fas fa-sort"></i>
                                            </th>
                                            <th onclick="sortTable('email')">
                                                Email <i class="fas fa-sort"></i>
                                            </th>
                                            <th onclick="sortTable('role')">
                                                Role <i class="fas fa-sort"></i>
                                            </th>
                                            <th onclick="sortTable('created_at')">
                                                Created <i class="fas fa-sort"></i>
                                            </th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody id="users-tbody">
                                        <tr>
                                            <td colspan="7" class="text-center">
                                                <i class="fas fa-spinner fa-spin"></i> Loading users...
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <!-- Pagination -->
                            <div class="d-flex justify-content-between align-items-center mt-3">
                                <div>
                                    Showing <span id="showing-count">0</span> of <span id="total-count">0</span> users
                                </div>
                                <nav>
                                    <ul class="pagination" id="pagination">
                                        <!-- Pagination will be generated here -->
                                    </ul>
                                </nav>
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

    <!-- Add/Edit User Modal -->
    <div class="modal fade" id="userModal" tabindex="-1">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h4 class="modal-title" id="modal-title">Add New User</h4>
                    <button type="button" class="close" data-dismiss="modal">
                        <span>&times;</span>
                    </button>
                </div>
                <form id="user-form" onsubmit="saveUser(event)">
                    <div class="modal-body">
                        <div class="form-group">
                            <label for="user-name">Name</label>
                            <input type="text" class="form-control" id="user-name" required>
                            <div class="invalid-feedback" id="name-error"></div>
                        </div>
                        <div class="form-group">
                            <label for="user-email">Email</label>
                            <input type="email" class="form-control" id="user-email" required>
                            <div class="invalid-feedback" id="email-error"></div>
                        </div>
                        <div class="form-group">
                            <label for="user-role">Role</label>
                            <select class="form-control" id="user-role" required>
                                <option value="user">User</option>
                                <option value="manager">Manager</option>
                                <option value="admin">Admin</option>
                            </select>
                            <div class="invalid-feedback" id="role-error"></div>
                        </div>
                        <div class="form-group">
                            <label for="user-password">Password <small id="password-label">(leave blank to keep current)</small></label>
                            <input type="password" class="form-control" id="user-password">
                            <div class="invalid-feedback" id="password-error"></div>
                        </div>
                        <div class="form-group" id="password-confirm-group">
                            <label for="user-password-confirm">Confirm Password</label>
                            <input type="password" class="form-control" id="user-password-confirm">
                            <div class="invalid-feedback" id="password-confirm-error"></div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-primary" id="save-btn">Create User</button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <!-- jQuery -->
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <!-- Bootstrap 4 -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js"></script>
    <!-- AdminLTE App -->
    <script src="https://cdn.jsdelivr.net/npm/admin-lte@3.2/dist/js/adminlte.min.js"></script>

    <script>
        let allUsers = [];
        let filteredUsers = [];
        let currentPage = 1;
        let perPage = 10;
        let sortField = 'id';
        let sortDirection = 'asc';
        let selectedUsers = new Set();
        let editingUserId = null;

        document.addEventListener('DOMContentLoaded', function() {
            console.log('Advanced Users page loading...');

            // Initialize AdminLTE
            setTimeout(function() {
                if (typeof $ !== 'undefined' && typeof $.Layout !== 'undefined') {
                    $('body').Layout();
                    console.log('AdminLTE initialized');
                }
            }, 100);

            // Fetch users and stats
            fetchUsers();
            fetchStats();
        });

        function fetchUsers() {
            console.log('Fetching users...');

            fetch('/api/users')
                .then(response => response.json())
                .then(data => {
                    console.log('API Response:', data);

                    const usersData = data.data || data;
                    if (Array.isArray(usersData)) {
                        allUsers = usersData;
                        filteredUsers = [...allUsers];
                        updateTable();
                        updateStats();
                    } else {
                        throw new Error('Invalid data format');
                    }
                })
                .catch(err => {
                    console.error('Error fetching users:', err);
                    document.getElementById('users-tbody').innerHTML = `
                        <tr>
                            <td colspan="7" class="text-center text-danger">
                                <i class="fas fa-exclamation-triangle"></i> Error loading users
                            </td>
                        </tr>
                    `;
                });
        }

        function fetchStats() {
            fetch('/api/users/stats')
                .then(response => response.json())
                .then(data => {
                    document.getElementById('total-users').textContent = data.total_users || 0;
                    document.getElementById('admin-count').textContent = data.admin_count || 0;
                    document.getElementById('manager-count').textContent = data.manager_count || 0;
                    document.getElementById('user-count').textContent = data.user_count || 0;
                })
                .catch(err => console.error('Error fetching stats:', err));
        }

        function updateStats() {
            const stats = {
                total_users: allUsers.length,
                admin_count: allUsers.filter(u => u.role === 'admin').length,
                manager_count: allUsers.filter(u => u.role === 'manager').length,
                user_count: allUsers.filter(u => u.role === 'user').length
            };

            document.getElementById('total-users').textContent = stats.total_users;
            document.getElementById('admin-count').textContent = stats.admin_count;
            document.getElementById('manager-count').textContent = stats.manager_count;
            document.getElementById('user-count').textContent = stats.user_count;
        }

        function updateTable() {
            const tbody = document.getElementById('users-tbody');
            const start = (currentPage - 1) * perPage;
            const end = start + perPage;
            const paginatedUsers = filteredUsers.slice(start, end);

            tbody.innerHTML = paginatedUsers.map(user => `
                <tr>
                    <td>
                        <input type="checkbox" class="user-checkbox" value="${user.id}" onchange="toggleUserSelection(${user.id})">
                    </td>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>
                        <span class="badge ${user.role === 'admin' ? 'bg-danger' : user.role === 'manager' ? 'bg-warning' : 'bg-info'}">
                            ${user.role}
                        </span>
                    </td>
                    <td>${new Date(user.created_at).toLocaleDateString()}</td>
                    <td>
                        <button class="btn btn-sm btn-info" onclick="editUser(${user.id})" title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger ml-1" onclick="deleteUser(${user.id})" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `).join('');

            updatePagination();
            updateCounts();
        }

        function updatePagination() {
            const totalPages = Math.ceil(filteredUsers.length / perPage);
            const pagination = document.getElementById('pagination');

            let paginationHTML = '';

            // Previous button
            paginationHTML += `
                <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
                    <button class="page-link" onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
                        Previous
                    </button>
                </li>
            `;

            // Page numbers
            for (let i = 1; i <= totalPages; i++) {
                paginationHTML += `
                    <li class="page-item ${currentPage === i ? 'active' : ''}">
                        <button class="page-link" onclick="changePage(${i})">${i}</button>
                    </li>
                `;
            }

            // Next button
            paginationHTML += `
                <li class="page-item ${currentPage >= totalPages ? 'disabled' : ''}">
                    <button class="page-link" onclick="changePage(${currentPage + 1})" ${currentPage >= totalPages ? 'disabled' : ''}>
                        Next
                    </button>
                </li>
            `;

            pagination.innerHTML = paginationHTML;
        }

        function updateCounts() {
            const start = (currentPage - 1) * perPage;
            const end = Math.min(start + perPage, filteredUsers.length);

            document.getElementById('showing-count').textContent = filteredUsers.length > 0 ? `${start + 1}-${end}` : '0';
            document.getElementById('total-count').textContent = filteredUsers.length;
        }

        function changePage(page) {
            const totalPages = Math.ceil(filteredUsers.length / perPage);
            if (page >= 1 && page <= totalPages) {
                currentPage = page;
                updateTable();
            }
        }

        function changePerPage() {
            perPage = parseInt(document.getElementById('per-page').value);
            currentPage = 1;
            updateTable();
        }

        function searchUsers() {
            const searchTerm = document.getElementById('search-input').value.toLowerCase();
            const roleFilter = document.getElementById('role-filter').value;

            filteredUsers = allUsers.filter(user => {
                const matchesSearch = user.name.toLowerCase().includes(searchTerm) ||
                                     user.email.toLowerCase().includes(searchTerm);
                const matchesRole = roleFilter === 'all' || user.role === roleFilter;
                return matchesSearch && matchesRole;
            });

            currentPage = 1;
            updateTable();
        }

        function filterUsers() {
            searchUsers();
        }

        function sortTable(field) {
            if (sortField === field) {
                sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
            } else {
                sortField = field;
                sortDirection = 'asc';
            }

            filteredUsers.sort((a, b) => {
                let aVal = a[field];
                let bVal = b[field];

                if (field === 'created_at') {
                    aVal = new Date(aVal);
                    bVal = new Date(bVal);
                }

                if (sortDirection === 'asc') {
                    return aVal > bVal ? 1 : -1;
                } else {
                    return aVal < bVal ? 1 : -1;
                }
            });

            updateTable();
        }

        function toggleSelectAll() {
            const selectAll = document.getElementById('select-all').checked;
            const checkboxes = document.querySelectorAll('.user-checkbox');

            checkboxes.forEach(checkbox => {
                checkbox.checked = selectAll;
                const userId = parseInt(checkbox.value);
                if (selectAll) {
                    selectedUsers.add(userId);
                } else {
                    selectedUsers.delete(userId);
                }
            });

            updateBulkDeleteButton();
        }

        function toggleUserSelection(userId) {
            if (selectedUsers.has(userId)) {
                selectedUsers.delete(userId);
            } else {
                selectedUsers.add(userId);
            }

            updateBulkDeleteButton();
        }

        function updateBulkDeleteButton() {
            const bulkDeleteBtn = document.getElementById('bulk-delete-btn');
            const selectedCount = document.getElementById('selected-count');

            if (selectedUsers.size > 0) {
                bulkDeleteBtn.style.display = 'inline-block';
                selectedCount.textContent = selectedUsers.size;
            } else {
                bulkDeleteBtn.style.display = 'none';
            }
        }

        function bulkDeleteUsers() {
            if (selectedUsers.size === 0) return;

            if (confirm(`Are you sure you want to delete ${selectedUsers.size} users?`)) {
                const ids = Array.from(selectedUsers);

                fetch('/api/users/bulk-delete', {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                    },
                    body: JSON.stringify({ ids: ids })
                })
                .then(response => response.json())
                .then(data => {
                    if (response.ok) {
                        alert('Users deleted successfully!');
                        selectedUsers.clear();
                        fetchUsers();
                        updateBulkDeleteButton();
                    } else {
                        alert(data.error || 'Error deleting users');
                    }
                })
                .catch(err => {
                    console.error('Error bulk deleting users:', err);
                    alert('Error deleting users');
                });
            }
        }

        function openAddUserModal() {
            editingUserId = null;
            document.getElementById('modal-title').textContent = 'Add New User';
            document.getElementById('save-btn').textContent = 'Create User';
            document.getElementById('password-label').textContent = '';
            document.getElementById('password-confirm-group').style.display = 'block';
            document.getElementById('user-form').reset();
            clearErrors();

            $('#userModal').modal('show');
        }

        function editUser(userId) {
            const user = allUsers.find(u => u.id === userId);
            if (!user) return;

            editingUserId = userId;
            document.getElementById('modal-title').textContent = 'Edit User';
            document.getElementById('save-btn').textContent = 'Update User';
            document.getElementById('password-label').textContent = '(leave blank to keep current)';
            document.getElementById('password-confirm-group').style.display = 'none';

            document.getElementById('user-name').value = user.name;
            document.getElementById('user-email').value = user.email;
            document.getElementById('user-role').value = user.role;
            document.getElementById('user-password').value = '';
            document.getElementById('user-password-confirm').value = '';

            clearErrors();
            $('#userModal').modal('show');
        }

        function saveUser(event) {
            event.preventDefault();
            clearErrors();

            const formData = {
                name: document.getElementById('user-name').value,
                email: document.getElementById('user-email').value,
                role: document.getElementById('user-role').value,
                password: document.getElementById('user-password').value,
                password_confirmation: document.getElementById('user-password-confirm').value
            };

            const url = editingUserId ? `/api/users/${editingUserId}` : '/api/users';
            const method = editingUserId ? 'PUT' : 'POST';

            fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                },
                body: JSON.stringify(formData)
            })
            .then(response => response.json())
            .then(data => {
                if (response.ok) {
                    alert(editingUserId ? 'User updated successfully!' : 'User created successfully!');
                    $('#userModal').modal('hide');
                    fetchUsers();
                    fetchStats();
                } else {
                    showErrors(data.errors || {});
                }
            })
            .catch(err => {
                console.error('Error saving user:', err);
                alert('Error saving user');
            });
        }

        function deleteUser(userId) {
            if (confirm('Are you sure you want to delete this user?')) {
                fetch(`/api/users/${userId}`, {
                    method: 'DELETE',
                    headers: {
                        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                    }
                })
                .then(response => response.json())
                .then(data => {
                    if (response.ok) {
                        alert('User deleted successfully!');
                        fetchUsers();
                        fetchStats();
                    } else {
                        alert(data.error || 'Error deleting user');
                    }
                })
                .catch(err => {
                    console.error('Error deleting user:', err);
                    alert('Error deleting user');
                });
            }
        }

        function showErrors(errors) {
            if (errors.name) {
                document.getElementById('name-error').textContent = errors.name[0];
                document.getElementById('user-name').classList.add('is-invalid');
            }
            if (errors.email) {
                document.getElementById('email-error').textContent = errors.email[0];
                document.getElementById('user-email').classList.add('is-invalid');
            }
            if (errors.role) {
                document.getElementById('role-error').textContent = errors.role[0];
                document.getElementById('user-role').classList.add('is-invalid');
            }
            if (errors.password) {
                document.getElementById('password-error').textContent = errors.password[0];
                document.getElementById('user-password').classList.add('is-invalid');
            }
            if (errors.password_confirmation) {
                document.getElementById('password-confirm-error').textContent = errors.password_confirmation[0];
                document.getElementById('user-password-confirm').classList.add('is-invalid');
            }
        }

        function clearErrors() {
            const errorElements = document.querySelectorAll('.invalid-feedback');
            const inputElements = document.querySelectorAll('.is-invalid');

            errorElements.forEach(el => el.textContent = '');
            inputElements.forEach(el => el.classList.remove('is-invalid'));
        }
    </script>
</body>
</html>
