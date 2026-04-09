import React from 'react';
import { createRoot } from 'react-dom/client';
import FindWorkers from './FindWorkers';

function App() {
    return <FindWorkers />;
}

const container = document.getElementById('app');
if (container) {
    const root = createRoot(container);
    root.render(<App />);
} else {
    console.error('Container #app not found');
}
