import React from 'react';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/brand';

export const InstagramFeed: React.FC = () => {
  const instaImages = [
    {
      src: '/src/assets/images/dest_dal_lake_1792947072214.jpg',
      label: 'Dal Lake Shikara Morning'
    },
    {
      src: '/src/assets/images/dest_gulmarg_snow_1792947072557.jpg',
      label: 'Apharwat Peak Snow Trails'
    },
    {
      src: '/src/assets/images/dest_pahalgam_valley_1792947073074.jpg',
      label: 'Lidder River Pine Valley'
    },
    {
      src: '/src/assets/images/dest_gurez_valley_1792947130369.jpg',
      label: 'Gurez Valley & Kishanganga'
    }
  ];

  return (
    <section className="py-16 bg-white border-t border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10 text-center md:text-left">
          <div>
            <span className="text-xs font-bold text-[#A85A2A] tracking-[0.2em] uppercase mb-1.5 block">
              SOCIAL SNAPSHOTS
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#17212B] tracking-tight">
              Follow Our Kashmir Journey
            </h2>
            <p className="text-sm text-[#6B7280] mt-1">
              Explore the beauty of Kashmir through our latest travel moments.
            </p>
          </div>

          <a
            href={BRAND.contacts.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-600 via-rose-600 to-purple-600 hover:opacity-95 text-white font-semibold text-xs sm:text-sm shadow-md transition-all shrink-0"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow {BRAND.contacts.instagram.handle}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 4 Image Stream */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {instaImages.map((item, idx) => (
            <a
              key={idx}
              href={BRAND.contacts.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden bg-gray-100 shadow-sm"
            >
              <img
                src={item.src}
                alt={item.label}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center p-3 text-white text-center">
                <Instagram className="w-6 h-6 mb-1.5" />
                <span className="text-xs font-semibold">{item.label}</span>
                <span className="text-[10px] text-gray-300 mt-1">View on Instagram</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
