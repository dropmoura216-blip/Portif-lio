import React, { useState } from 'react';
import { PORTFOLIO_ITEMS } from '../constants';
import { PortfolioItem } from '../types';
import ImageModal from './ImageModal';

const Gallery: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  return (
    <section className="py-12 md:py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="mb-16 text-center max-w-2xl mx-auto">
        <h3 className="text-xs font-bold tracking-[0.2em] text-lovable-mint uppercase mb-4 opacity-80">
          Galeria Selecionada
        </h3>
        <h2 className="text-3xl md:text-5xl font-serif text-white">
          Últimos Trabalhos
        </h2>
      </div>

      {/* Masonry Layout using CSS Columns */}
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {PORTFOLIO_ITEMS.map((item, index) => (
          <div 
            key={item.id}
            className="break-inside-avoid group cursor-zoom-in relative rounded-xl overflow-hidden bg-white/5 border border-white/5 transition-all duration-500 hover:border-lovable-mint/30 hover:shadow-[0_0_30px_-5px_rgba(180,245,209,0.1)]"
            onClick={() => setSelectedItem(item)}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <img 
              src={item.url} 
              alt={`Portfolio item ${index + 1}`}
              loading="lazy"
              className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
            />
            
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
               <span className="text-white text-sm font-medium tracking-wide bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                Expandir
              </span>
            </div>
          </div>
        ))}
      </div>

      <ImageModal 
        item={selectedItem} 
        onClose={() => setSelectedItem(null)} 
      />
    </section>
  );
};

export default Gallery;