import React from 'react';
import { Wrench, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg text-white"><Wrench size={24} /></div>
              <span className="text-2xl font-bold tracking-tight">Helper <span className="text-blue-500">Lagbe</span></span>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed">Connecting you with trusted local professionals.</p>
          </div>
          <div className="space-y-6">
            <h3 className="text-xl font-bold border-b border-gray-800 pb-2 w-fit">Platform</h3>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><a href="#" className="hover:text-blue-500">Home</a></li>
              <li><a href="#" className="hover:text-blue-500">Services</a></li>
            </ul>
          </div>
          <div className="space-y-6">
             <h3 className="text-xl font-bold border-b border-gray-800 pb-2 w-fit">Contact Us</h3>
             <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-3"><MapPin size={20} className="text-blue-500" /> Dhaka, Bangladesh</li>
                <li className="flex items-center gap-3"><Phone size={20} className="text-blue-500" /> +880 1234...</li>
             </ul>
          </div>
          <div className="space-y-6">
            <h3 className="text-xl font-bold border-b border-gray-800 pb-2 w-fit">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="bg-gray-900 p-3 rounded-xl hover:bg-blue-600"><Facebook size={20} /></a>
              <a href="#" className="bg-gray-900 p-3 rounded-xl hover:bg-pink-600"><Instagram size={20} /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-900 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Helper Lagbe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}