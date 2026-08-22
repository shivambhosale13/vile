import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'villas' | 'pools' | 'dining'>('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=85', category: 'villas', title: 'Valley View Villa Facade' },
    { url: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85', category: 'villas', title: 'Garden Villa Estate' },
    { url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=85', category: 'pools', title: 'Private Plunge Pool' },
    { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85', category: 'pools', title: 'Sunset Terrace' },
    { url: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=85', category: 'dining', title: 'Outdoor Dining' },
    { url: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=85', category: 'dining', title: 'Living Suite' },
  ];

  const filteredImages = activeTab === 'all' ? images : images.filter((img) => img.category === activeTab);

  return (
    <section id="gallery" className="py-20 bg-[#F8FAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10">
          <h2 className="font-serif-heading text-3xl sm:text-4xl font-extrabold text-[#1C2E24]">
            Gallery & Moments
          </h2>
          <p className="text-xs sm:text-sm text-[#5A6E62]">
            Explore the tranquil spaces and scenic mountain views at Green Valley Villa.
          </p>

          <div className="flex items-center justify-center gap-2 pt-4">
            {(['all', 'villas', 'pools', 'dining'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all ${
                  activeTab === tab ? 'bg-[#1E5631] text-white' : 'bg-white text-[#5A6E62] border border-[#E2E8E4]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((img, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedImage(img.url)}
              className="h-64 rounded-2xl overflow-hidden relative group cursor-pointer border border-[#E2E8E4] shadow-sm"
            >
              <img src={img.url} alt={img.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <ZoomIn className="w-8 h-8" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full max-h-[90vh]">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 p-2 text-white hover:text-emerald-400"
            >
              <X className="w-8 h-8" />
            </button>
            <img src={selectedImage} alt="Enlarged view" className="w-full h-auto max-h-[85vh] rounded-2xl object-contain mx-auto" />
          </div>
        </div>
      )}
    </section>
  );
};
