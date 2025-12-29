import React, { useEffect, useState } from 'react';
import Gallery from './components/Gallery';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { ArrowDown } from 'lucide-react';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-lovable-mint selection:text-black">
      
      {/* Dark Mode Glow Backgrounds */}
      <div className="fixed top-0 left-0 w-[600px] h-[600px] bg-purple-900/30 rounded-full blur-[128px] opacity-40 -translate-x-1/4 -translate-y-1/4 animate-float pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-emerald-900/20 rounded-full blur-[128px] opacity-30 translate-x-1/4 translate-y-1/4 animate-float pointer-events-none" style={{ animationDelay: '4s' }} />

      {/* Header */}
      <header className={`fixed top-0 w-full z-40 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <h1 className="text-2xl font-serif font-bold text-white tracking-tight">
            Otávio Web<span className="text-lovable-mint">.</span>
          </h1>
          <nav>
            <button 
              onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
              className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors rounded-full hover:bg-white/5"
            >
              Contato
            </button>
          </nav>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-[85vh] flex flex-col items-center justify-center text-center px-4 pt-20">
          <div className="space-y-8 max-w-4xl animate-fade-in">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-lovable-mint text-xs font-medium tracking-[0.2em] uppercase backdrop-blur-sm">
              Creative Portfolio
            </span>
            <h2 className="text-5xl md:text-8xl font-serif text-white leading-[1.1] font-medium">
              Design que <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-lovable-mint via-white to-lovable-mint bg-[length:200%_auto] animate-pulse">
                impressiona.
              </span>
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
              Uma curadoria exclusiva de design visual, artes criativas e projetos digitais de alto impacto.
            </p>
          </div>
          
          <div className="mt-20 animate-bounce text-gray-500 hover:text-white transition-colors cursor-pointer" onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth'})}>
            <ArrowDown size={32} strokeWidth={1} />
          </div>
        </section>

        {/* Gallery Section */}
        <Gallery />
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-black border-t border-white/5 py-16 mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-serif mb-6 text-white">Pronto para elevar seu projeto?</h2>
          <p className="text-gray-400 mb-10 max-w-md mx-auto">
            Transformo ideias complexas em experiências visuais memoráveis.
          </p>
          <div className="flex flex-col items-center gap-4">
             <div className="text-sm text-gray-600 font-medium">
              © {new Date().getFullYear()} Otávio Web. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <FloatingWhatsApp />
    </div>
  );
};

export default App;