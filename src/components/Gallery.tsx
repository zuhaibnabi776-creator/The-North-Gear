import React, { useState } from 'react';
import { Maximize2, MapPin } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { ImageLightbox } from './ImageLightbox';
import { handleImageError } from '../assets/images';

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Moments' },
    { id: 'valleys', label: 'Valleys & Meadows' },
    { id: 'alpine', label: 'Mountain Peaks' },
    { id: 'lakes', label: 'Lakes & Streams' },
    { id: 'heritage', label: 'Mughal Heritage' }
  ];

  const filteredItems =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#A85A2A] tracking-[0.2em] uppercase mb-2 block">
            VISUAL CHRONICLES
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17212B] tracking-tight mb-4 text-balance">
            Moments from Paradise
          </h2>
          <p className="text-base sm:text-lg text-[#6B7280] text-balance">
            Glance through the untouched serenity, snow-clad majesty, and timeless charm captured across the valley.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex items-center justify-center mb-12 overflow-x-auto pb-2">
          <div className="inline-flex items-center gap-1.5 p-1 bg-[#F8F6F2] rounded-xl border border-[#E5E7EB]">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
                  activeCategory === cat.id
                    ? 'bg-white text-[#17212B] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#17212B]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(index)}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-gray-100 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                loading="lazy"
                onError={(e) => handleImageError(e)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white" />

              <div className="absolute inset-0 p-5 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="self-end p-2 rounded-full bg-white/20 backdrop-blur-md text-white">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <div className="text-white">
                  <p className="text-sm font-bold leading-snug">{item.title}</p>
                  <p className="text-xs text-amber-200/90 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3" />
                    <span>{item.location}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <ImageLightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />
    </section>
  );
};
