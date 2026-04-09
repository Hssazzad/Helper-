import React from 'react';
import { createRoot } from 'react-dom/client';
import '../css/app.css';

function Welcome() {
    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full mx-4">
                <h1 className="text-3xl font-bold text-blue-600 mb-4 text-center">
                    Helper-Lagba
                </h1>
                <p className="text-gray-700 mb-6 text-center">
                    Welcome to your Laravel React application!
                </p>
                <div className="space-y-4">
                    <a 
                        href="/admin" 
                        className="block w-full bg-blue-600 text-white text-center py-2 px-4 rounded hover:bg-blue-700 transition-colors"
                    >
                        Go to Admin Dashboard
                    </a>
                    <div className="text-center text-sm text-gray-500">
                        <p>Laravel has an incredibly rich ecosystem.</p>
                        <p>We suggest starting with the documentation.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Mount the React app
if (document.getElementById('welcome')) {
    const root = createRoot(document.getElementById('welcome'));
    root.render(<Welcome />);
}

export default Welcome;
