import React from 'react';
import { createRoot } from 'react-dom/client';

console.log('Debug script loading with React imports...');

function DebugComponent() {
    return (
        <div style={{ background: 'blue', color: 'white', padding: '20px' }}>
            <h1>REACT IS WORKING!</h1>
            <p>If you see this, React is properly imported and rendering.</p>
        </div>
    );
}

// Mount the React app
if (document.getElementById('app')) {
    console.log('Found #app div, mounting React component');
    const root = createRoot(document.getElementById('app'));
    root.render(<DebugComponent />);
} else {
    console.error('Could not find #app div');
}

console.log('Debug script loaded');
