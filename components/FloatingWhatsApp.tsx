import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const FloatingWhatsApp: React.FC = () => {
  const handleClick = () => {
    const url = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(CONTACT_INFO.message)}`;
    window.open(url, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 group flex items-center justify-center p-4 bg-lovable-mint rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
      aria-label="Contact via WhatsApp"
    >
      <div className="absolute inset-0 rounded-full bg-lovable-mint animate-ping opacity-20 duration-[2000ms]"></div>
      <MessageCircle className="w-8 h-8 text-emerald-900" strokeWidth={1.5} />
      <span className="absolute right-full mr-4 bg-white px-4 py-2 rounded-xl shadow-sm text-sm font-medium text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
        Fale comigo
      </span>
    </button>
  );
};

export default FloatingWhatsApp;