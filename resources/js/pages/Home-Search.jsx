import React, { useState, useRef } from 'react';
import { Zap, Wrench, Sparkles, Laptop, Clock, ShieldCheck, BadgeCheck } from 'lucide-react';

// ছোট ছোট কম্পোনেন্টগুলো ইম্পোর্ট করা হচ্ছে
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Features from '../components/Features';
import PopularServices from '../components/PopularServices';
import JoinProfessional from '../components/JoinProfessional';
import { AuthProvider } from '../contexts/AuthContext';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [dropUp, setDropUp] = useState(false);
  const dropdownRef = useRef(null);

  const categories = [
    { id: 'electrician', name: 'Electrician', icon: Zap, price: '500.00', tag: 'Repair', desc: 'Expert electrical wiring, switchboard repairs, and short circuit fixes by certified professionals.' },
    { id: 'plumber', name: 'Plumber', icon: Wrench, price: '400.00', tag: 'Repair', desc: 'Fixing leaks, pipe installations, and bathroom fitting services with high-quality materials.' },
    { id: 'cleaning', name: 'Cleaning', icon: Sparkles, price: '300.00', tag: 'Home', desc: 'Deep home cleaning, sofa sanitization, and kitchen scrubbing for a spotless living space.' },
    { id: 'acrepair', name: 'AC Repair', icon: Laptop, price: '1000.00', tag: 'Repair', desc: 'AC gas charging, master servicing, and cooling issue resolution at your doorstep.' }
  ];

  const features = [
    { title: "Quick Booking", desc: "Get assigned within minutes.", icon: Clock },
    { title: "Verified Workers", desc: "Strict background verification.", icon: ShieldCheck },
    { title: "Quality Service", desc: "Rated professionals.", icon: BadgeCheck }
  ];

  const toggleDropdown = () => {
    if (!isDropdownOpen && dropdownRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      setDropUp(spaceBelow < 250);
    }
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50 font-sans overflow-x-hidden">
        <Navbar />

        <main className="pt-20">
          <Hero
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={(id) => { setSelectedCategory(id); setIsDropdownOpen(false); }}
            isDropdownOpen={isDropdownOpen}
            toggleDropdown={toggleDropdown}
            dropUp={dropUp}
          />

          <Features features={features} />

          <PopularServices categories={categories} />

          <JoinProfessional />
        </main>

        <Footer />
      </div>
    </AuthProvider>
  );
}
