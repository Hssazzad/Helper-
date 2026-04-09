import React from 'react';
import { createRoot } from 'react-dom/client';

function Test() {
    return (
        <div style={{ padding: '20px', background: 'red', color: 'white' }}>
            <h1>TEST COMPONENT IS WORKING!</h1>
            <p>If you see this, React is working.</p>
        </div>
    );
}

if (document.getElementById('app')) {
    const root = createRoot(document.getElementById('app'));
    root.render(<Test />);
}

export default Test;
