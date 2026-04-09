import React from 'react';
import { Search, ChevronDown, CheckCircle } from 'lucide-react';

export default function Hero({ 
  categories, selectedCategory, setSelectedCategory, 
  isDropdownOpen, toggleDropdown, dropUp 
}) {
  return (
    <section className="relative h-[550px] flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069" className="w-full h-full object-cover" alt="Banner" />
        <div className="absolute inset-0 bg-slate-900/75 backdrop-blur-[1px]"></div>
      </div>
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6">Helper <span className="text-blue-400">Lagbe</span></h1>
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-2.5 flex flex-col md:flex-row items-stretch gap-2.5">
          <div className="relative flex-1">
            <button onClick={toggleDropdown} className="w-full h-full flex items-center justify-between px-6 py-4 bg-gray-50 hover:bg-gray-100 rounded-xl text-gray-700 font-bold transition-all">
              {selectedCategory ? categories.find(c => c.id === selectedCategory)?.name : 'What service do you need?'}
              <ChevronDown className={`w-5 h-5 text-blue-600 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            {isDropdownOpen && (
              <div className={`absolute left-0 right-0 w-full bg-white border border-gray-100 rounded-2xl shadow-2xl z-50 py-2 ${dropUp ? 'bottom-full mb-3' : 'top-full mt-3'}`}>
                {categories.map((cat) => (
                  <button key={cat.id} onClick={() => { setSelectedCategory(cat.id); }} className="w-full text-left px-6 py-3.5 text-gray-700 hover:bg-blue-600 hover:text-white transition-all flex items-center justify-between group font-bold">
                    {cat.name}
                    <CheckCircle size={16} className="opacity-0 group-hover:opacity-100" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex-[1.5] flex items-center bg-gray-50 rounded-xl px-5 border-2 border-transparent focus-within:bg-white focus-within:border-blue-500/40 transition-all">
            <Search className="w-6 h-6 text-blue-500 mr-3" />
            <input type="text" placeholder="Enter your location..." className="w-full py-4 bg-transparent outline-none text-gray-700 font-bold" />
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl font-black shadow-xl shadow-blue-500/40 transition-all text-lg">Search</button>
        </div>
      </div>
    </section>
  );
}