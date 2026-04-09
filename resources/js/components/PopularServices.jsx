import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function PopularServices({ categories }) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">Popular Services</h2>
            <p className="text-gray-500 text-lg font-medium">Most requested services near you</p>
          </div>
          <button className="flex items-center gap-2 text-slate-900 font-bold border-2 border-slate-200 px-6 py-2.5 rounded-xl hover:bg-slate-900 hover:text-white transition-all group">
            View All <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 [perspective:1200px]">
          {categories.map((service) => (
            <div key={service.id} className="group relative h-full">
              <div className="relative bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.1)] transition-all duration-700 ease-out 
                group-hover:[transform:rotateX(12deg)_rotateY(-10deg)_translateY(-15px)]
                group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)]
                group-hover:border-blue-100 h-full flex flex-col">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-500/30 group-hover:scale-110 group-hover:rotate-[10deg] transition-all duration-500">
                  <service.icon size={32} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">{service.name}</h3>
                <p className="text-gray-500 font-medium leading-relaxed mb-8 flex-grow">{service.desc}</p>
                <div className="flex flex-col gap-4 mt-auto">
                  <div className="flex items-center justify-between border-t border-gray-50 pt-6">
                    <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">{service.tag}</span>
                    <p className="text-slate-900 font-black">Starts: <span className="text-xl text-blue-600">${service.price}</span></p>
                  </div>
                  <button className="w-full bg-slate-900 group-hover:bg-blue-600 text-white py-4 rounded-2xl font-bold transition-all duration-300 shadow-lg group-hover:shadow-blue-500/40 flex items-center justify-center gap-2">
                    Find Workers <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}