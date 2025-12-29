import React, { useEffect } from 'react';
import { X, ArrowLeft } from 'lucide-react';
import { PortfolioItem } from '../types';

interface ImageModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (item) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      {/* Fundo Sólido (100% opaco) para esconder totalmente o site atrás */}
      <div className="absolute inset-0 bg-[#050505] animate-fade-in" />

      {/* Botão VOLTAR (Destaque no topo esquerdo) */}
      <button 
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        className="absolute top-6 left-6 md:top-8 md:left-8 z-20 group flex items-center gap-3 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/10 backdrop-blur-md shadow-2xl hover:scale-105"
      >
        <ArrowLeft className="w-5 h-5 text-white/90 group-hover:text-white transition-colors" />
        <span className="text-sm font-medium text-white/90 group-hover:text-white transition-colors">Voltar</span>
      </button>

      {/* Botão Fechar (Topo direito - secundário) */}
      <button 
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        className="absolute top-6 right-6 md:top-8 md:right-8 z-20 group p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/5"
        aria-label="Close"
      >
        <X className="w-6 h-6 text-white/50 group-hover:text-white transition-colors" />
      </button>

      {/* Container da Imagem */}
      <div 
        className="relative max-w-7xl max-h-full w-full h-full flex flex-col items-center justify-center outline-none animate-zoom-in pointer-events-none"
      >
        <div 
            className="relative rounded-lg overflow-hidden shadow-2xl shadow-black/50 ring-1 ring-white/10 bg-[#121212] pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
        >
           <img 
            src={item.url} 
            alt="Portfolio Detail" 
            className="max-h-[80vh] md:max-h-[85vh] w-auto object-contain"
          />
        </div>
        
        {/* Legenda Estilizada */}
        <div className="mt-8 flex justify-center opacity-0 animate-[fadeIn_0.5s_ease-out_0.3s_forwards]">
            <span className="text-xs text-lovable-mint/80 uppercase tracking-[0.3em] font-medium">
                Otávio Web • Visualização
            </span>
        </div>
      </div>
    </div>
  );
};

export default ImageModal;