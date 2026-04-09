import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import '../css/app.css';

const SimpleAdmin = () => {
    useEffect(() => {
        console.log('SimpleAdmin component mounted');

        // Initialize AdminLTE after a delay
        setTimeout(() => {
            if (typeof $ !== 'undefined') {
                console.log('jQuery is available');
                if (typeof $.Layout !== 'undefined') {
                    $('body').Layout();
                    console.log('AdminLTE Layout initialized');
                } else {
                    console.log('AdminLTE Layout not available');
                }
            } else {
                console.log('jQuery not available');
            }
        }, 1000);
    }, []);

    return React.createElement('div', { className: 'wrapper' },
        // Navbar
        React.createElement('nav', { className: 'main-header navbar navbar-expand navbar-white navbar-light' },
            React.createElement('ul', { className: 'navbar-nav' },
                React.createElement('li', { className: 'nav-item' },
                    React.createElement('a', { className: 'nav-link', 'data-widget': 'pushmenu', href: '#', role: 'button' },
                        React.createElement('i', { className: 'fas fa-bars' })
                    )
                ),
                React.createElement('li', { className: 'nav-item d-none d-sm-inline-block' },
                    React.createElement('a', { href: '/admin', className: 'nav-link' }, 'Helper-Lagba Admin')
                )
            ),
            React.createElement('ul', { className: 'navbar-nav ml-auto' },
                React.createElement('li', { className: 'nav-item' },
                    React.createElement('a', { href: '/logout', className: 'nav-link' },
                        React.createElement('i', { className: 'fas fa-sign-out-alt' }),
                        ' Logout'
                    )
                )
            )
        ),

        // Sidebar
        React.createElement('aside', { className: 'main-sidebar sidebar-dark-primary elevation-4' },
            React.createElement('a', { href: '/admin', className: 'brand-link' },
                React.createElement('span', { className: 'brand-text font-weight-light' }, 'Helper-Lagba')
            ),
            React.createElement('div', { className: 'sidebar' },
                React.createElement('nav', { className: 'mt-2' },
                    React.createElement('ul', { className: 'nav nav-pills nav-sidebar flex-column', 'data-widget': 'treeview', role: 'menu' },
                        React.createElement('li', { className: 'nav-item' },
                            React.createElement('a', { href: '/admin', className: 'nav-link active' },
                                React.createElement('i', { className: 'nav-icon fas fa-tachometer-alt' }),
                                React.createElement('p', {}, 'Dashboard')
                            )
                        ),
                        React.createElement('li', { className: 'nav-item' },
                            React.createElement('a', { href: '/admin/users', className: 'nav-link' },
                                React.createElement('i', { className: 'nav-icon fas fa-users' }),
                                React.createElement('p', {}, 'Users Management')
                            )
                        ),
                        React.createElement('li', { className: 'nav-item' },
                            React.createElement('a', { href: '/admin/users/advanced', className: 'nav-link' },
                                React.createElement('i', { className: 'nav-icon fas fa-cog' }),
                                React.createElement('p', {}, 'Settings')
                            )
                        )
                    )
                )
            )
        ),

        // Content
        React.createElement('div', { className: 'content-wrapper' },
            React.createElement('div', { className: 'content-header' },
                React.createElement('div', { className: 'container-fluid' },
                    React.createElement('div', { className: 'row mb-2' },
                        React.createElement('div', { className: 'col-sm-6' },
                            React.createElement('h1', { className: 'm-0' }, 'Dashboard')
                        )
                    )
                )
            ),
            React.createElement('section', { className: 'content' },
                React.createElement('div', { className: 'container-fluid' },
                    React.createElement('div', { className: 'row' },
                        React.createElement('div', { className: 'col-12' },
                            React.createElement('div', { className: 'card' },
                                React.createElement('div', { className: 'card-header' },
                                    React.createElement('h3', { className: 'card-title' }, 'Welcome to Admin Dashboard')
                                ),
                                React.createElement('div', { className: 'card-body' },
                                    React.createElement('p', {}, 'Admin LTE is working! You should see the sidebar menu on the left.'),
                                    React.createElement('div', { className: 'alert alert-success' },
                                        React.createElement('strong', {}, 'Success!'),
                                        ' Admin LTE dashboard is loading properly.'
                                    )
                                )
                            )
                        )
                    )
                )
            )
        ),

        // Footer
        React.createElement('footer', { className: 'main-footer' },
            React.createElement('strong', {}, 'Copyright © 2024 Helper-Lagba.'),
            ' All rights reserved.'
        )
    );
};

// Mount the React app
if (document.getElementById('app')) {
    const root = createRoot(document.getElementById('app'));
    root.render(React.createElement(SimpleAdmin));
}

export default SimpleAdmin;
