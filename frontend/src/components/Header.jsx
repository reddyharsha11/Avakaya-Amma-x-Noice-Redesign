import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[var(--color-primary)] text-white text-center py-2 font-heading font-bold text-sm tracking-widest uppercase relative z-50">
        ⚡ NEW BATCH OF GONGURA CHICKEN JUST DROPPED ⚡
      </div>

      <header 
        className={`sticky top-0 left-0 right-0 z-40 transition-all duration-300 border-b-4 border-black ${
          isScrolled ? 'bg-[var(--color-bg-warm)] shadow-lg py-3' : 'bg-[var(--color-bg-warm)] py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-8">
          {/* Desktop Layout */}
          <div className="hidden md:grid grid-cols-3 items-center">
            
            {/* Left Nav */}
            <nav className="flex gap-8 justify-start">
              <a href="#pickles" className="font-heading font-bold text-xl uppercase hover:text-[var(--color-primary)] transition-colors">Shop</a>
              <a href="#story" className="font-heading font-bold text-xl uppercase hover:text-[var(--color-primary)] transition-colors">Story</a>
            </nav>

            {/* Center Logo */}
            <div className="flex justify-center items-center cursor-pointer">
              <div className="flex flex-col items-center">
                <h1 className="font-heading text-4xl font-black text-black tracking-tighter uppercase leading-none">
                  Avakaya<span className="text-[var(--color-primary)]">Amma</span>
                </h1>
                <span className="font-heading font-bold text-[10px] uppercase tracking-[0.3em] text-[var(--color-secondary)] mt-1">
                  Est. 2010
                </span>
              </div>
            </div>

            {/* Right Nav */}
            <nav className="flex gap-8 justify-end items-center">
              <a href="#contact" className="font-heading font-bold text-xl uppercase hover:text-[var(--color-primary)] transition-colors">Contact</a>
              <a href="#order" className="bg-[var(--color-accent)] text-black border-2 border-black px-6 py-2 rounded-full font-heading font-bold uppercase hover:-translate-y-1 hover:shadow-brutal transition-all flex items-center gap-2">
                <ShoppingBag size={20} strokeWidth={2.5} />
                Cart
              </a>
            </nav>

          </div>

          {/* Mobile Layout */}
          <div className="flex justify-between items-center md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={32} strokeWidth={2.5} /> : <Menu size={32} strokeWidth={2.5} />}
            </button>
            
            <h1 className="font-heading text-3xl font-black text-black tracking-tighter uppercase">
              Avakaya<span className="text-[var(--color-primary)]">Amma</span>
            </h1>

            <a href="#order" className="bg-[var(--color-accent)] text-black border-2 border-black p-2 rounded-full shadow-brutal">
              <ShoppingBag size={20} strokeWidth={2.5} />
            </a>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="absolute top-full left-0 right-0 bg-[var(--color-bg-warm)] border-b-4 border-black overflow-hidden flex flex-col md:hidden"
            >
              <a href="#pickles" onClick={() => setIsMobileMenuOpen(false)} className="font-heading font-black text-4xl uppercase p-6 border-b-2 border-black/10 hover:bg-[var(--color-primary)] hover:text-white transition-colors">Shop</a>
              <a href="#story" onClick={() => setIsMobileMenuOpen(false)} className="font-heading font-black text-4xl uppercase p-6 border-b-2 border-black/10 hover:bg-[var(--color-primary)] hover:text-white transition-colors">Story</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="font-heading font-black text-4xl uppercase p-6 border-b-2 border-black/10 hover:bg-[var(--color-primary)] hover:text-white transition-colors">Contact</a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
