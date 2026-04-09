import React from 'react';
import { createRoot } from 'react-dom/client';
import Services from './Services';

function App() {
    return <Services />;
}

const container = document.getElementById('app');
if (container) {
    const root = createRoot(container);
    root.render(<App />);
} else {
    console.error('Container #app not found');
}
