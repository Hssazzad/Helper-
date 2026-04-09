import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import Home from './pages/Home-Search';
import ProfileView from './components/ProfileView';

function App() {
    const [currentPath, setCurrentPath] = useState(window.location.pathname);

    useEffect(() => {
        const handlePopState = () => setCurrentPath(window.location.pathname);
        window.addEventListener('popstate', handlePopState);

        const interval = setInterval(() => {
            if (window.location.pathname !== currentPath) {
                setCurrentPath(window.location.pathname);
            }
        }, 100);

        return () => {
            window.removeEventListener('popstate', handlePopState);
            clearInterval(interval);
        };
    }, [currentPath]);

    // /helper/profile        → profile view (isHelper=true,  isEdit=false)
    // /helper/profile/edit   → edit view   (isHelper=true,  isEdit=true)
    // /user/profile          → profile view (isHelper=false, isEdit=false)
    // /user/profile/edit     → edit view   (isHelper=false, isEdit=true)

    const isHelperProfile = currentPath.startsWith('/helper/profile');
    const isUserProfile   = currentPath.startsWith('/user/profile');
    const isEditProfile   = currentPath.endsWith('/edit');  // ← fixed

    if (isHelperProfile || isUserProfile) {
        return (
            <ProfileView
                isHelper={isHelperProfile}
                isEdit={isEditProfile}
            />
        );
    }

    return <Home />;
}

const container = document.getElementById('app');
if (container) {
    const root = createRoot(container);
    root.render(<App />);
} else {
    console.error('Container #app not found');
}