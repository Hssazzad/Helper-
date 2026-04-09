import React, { useEffect, useState } from 'react';
import { Wrench, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const { isAuthenticated, user } = useAuth();
  const [csrfToken, setCsrfToken] = useState('');

  useEffect(() => {
    // Get CSRF token from meta tag
    const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
    setCsrfToken(token || '');
  }, []);

  const handleLogout = (e) => {
    e.preventDefault();

    // Create form element
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = '/logout';
    form.style.display = 'none';

    // Add CSRF token
    const csrfInput = document.createElement('input');
    csrfInput.type = 'hidden';
    csrfInput.name = '_token';
    csrfInput.value = csrfToken;
    form.appendChild(csrfInput);

    // Submit form
    document.body.appendChild(form);
    form.submit();

    // After logout, user will be redirected to home page automatically by Laravel
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="bg-blue-600 p-1.5 rounded-lg text-white shadow-lg shadow-blue-500/20">
          <Wrench size={24} />
        </div>
        <span className="text-2xl font-bold text-slate-900 tracking-tight">Helper <span className="text-blue-600">Lagbe</span></span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-gray-600 font-semibold">
        <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
        <a href="/services" className="hover:text-blue-600 transition-colors">Services</a>
        <a href="/find-workers" className="hover:text-blue-600 transition-colors">Find Workers</a>
      </div>
      <div className="flex items-center gap-5">
        {isAuthenticated && user ? (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 rounded-lg p-2 transition-colors"
                 onClick={() => window.location.href = user.role === 'helper' ? '/helper/profile' : '/user/profile'}
              >
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <User size={16} className="text-white" />
                </div>
                <span className="text-slate-900 font-semibold">{user.name}</span>
              </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold transition-colors cursor-pointer"
            >
              <LogOut size={16} />
              Log out
            </button>
          </div>
        ) : (
          <>
            <a href="/login" className="text-slate-900 font-bold hover:text-blue-600 transition-colors">Log in</a>
            <a href="/register" className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/25 active:scale-95">
              Get Started
            </a>
          </>
        )}
      </div>
    </nav>
  );
}
