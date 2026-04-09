import React from 'react';

export default function Features({ features }) {
  return (
    <section className="py-20 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 [perspective:1000px]">
          {features.map((item, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 transition-all duration-500 group-hover:bg-blue-600 group-hover:[transform:rotateX(10deg)_translateY(-10px)] flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white/20 group-hover:text-white transition-all">
                  <item.icon size={36} />
                </div>
                <h3 className="text-xl font-black mb-3 group-hover:text-white">{item.title}</h3>
                <p className="text-gray-500 group-hover:text-blue-50">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}