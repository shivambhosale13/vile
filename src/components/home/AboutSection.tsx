'use client';

import React from 'react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-white border-y border-[#E2E8E4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Text Content */}
          <div className="space-y-6">
            <div className="inline-block text-xs uppercase tracking-widest text-[#1E5631] font-extrabold">
              ESTATE & RESORT STORY
            </div>

            <h2 className="font-serif-heading text-3xl sm:text-4xl font-extrabold text-[#1C2E24] tracking-tight">
              About Le Villa
            </h2>

            <p className="text-sm sm:text-base text-[#5A6E62] leading-relaxed">
              Nestled in the lap of nature, Le Villa offers the perfect blend of luxury, comfort and tranquility. Our villas are designed to give you a peaceful escape from your busy life.
            </p>

            <p className="text-sm text-[#5A6E62] leading-relaxed hidden sm:block">
              Whether you are planning a romantic couple getaway, a memorable family vacation, or a serene weekend retreat, our estate provides private lawns, scenic mountain valley views, and personalized hospitality.
            </p>

            <div className="pt-2">
              <a href="#villas" className="btn-green text-xs font-bold py-3 px-7 rounded-xl inline-block text-decoration-none">
                Read More
              </a>
            </div>
          </div>

          {/* Right Column: Large Scenic Villa Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-[#E2E8E4] h-80 sm:h-96">
              <img
                src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85"
                alt="Le Villa Estate Lawn & Sun Deck"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
