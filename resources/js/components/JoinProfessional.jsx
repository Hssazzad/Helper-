import React from 'react';
import { Shield, ShieldCheck } from 'lucide-react';

export default function JoinProfessional() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="relative bg-blue-600 rounded-[3rem] p-10 md:p-20 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl shadow-blue-500/30">
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none">
            <Shield size={400} strokeWidth={1} className="text-white translate-x-20" />
          </div>
          <div className="relative z-10 max-w-2xl text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">Are you a professional?</h2>
            <p className="text-blue-50 text-xl font-medium mb-10 leading-relaxed">Join our network of expert service providers. Grow your business, find new customers, and manage your schedule easily.</p>
            <button className="bg-white text-blue-600 hover:bg-blue-50 px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-xl active:scale-95">Join as a Professional</button>
          </div>
          <div className="hidden lg:block relative z-10">
            <div className="w-64 h-64 border-4 border-white/20 rounded-full flex items-center justify-center">
               <ShieldCheck size={120} className="text-white/40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}