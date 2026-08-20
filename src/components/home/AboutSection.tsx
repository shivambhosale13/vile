'use client';

import React from 'react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-[#0D2114] border-y border-[#1A4526]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Text Content */}
          <div className="space-y-6">
            <div className="inline-block text-xs uppercase tracking-widest text-emerald-400 font-bold">
              ESTATE & RESORT STORY
            </div>

            <h2 className="font-serif-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              About Green Valley Villa
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Nestled in the lap of nature, Green Valley Villa offers the perfect blend of luxury, comfort and tranquility. Our villas are designed to give you a peaceful escape from your busy life.
            </p>

            <p className="text-sm text-slate-400 leading-relaxed hidden sm:block">
              Whether you are planning a romantic couple getaway, a memorable family vacation, or a serene weekend retreat, our estate provides private lawns, scenic mountain valley views, and personalized hospitality.
            </p>

            <div className="pt-2">
              <a href="#villas" className="btn-[#1E5631] text-xs font-bold py-3 px-7 rounded-xl inline-block text-decoration-none">
                Read More
              </a>
            </div>
          </div>

          {/* Right Column: Large Scenic Villa Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-[#1C4628] h-80 sm:h-96">
              <img
                src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85"
                alt="Green Valley Villa Estate Lawn"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
