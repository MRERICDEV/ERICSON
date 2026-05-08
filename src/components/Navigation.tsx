import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, User as UserIcon, Menu, X, Instagram, Facebook, Phone, Search } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';

export function Navbar({ onOpenCart, onOpenAuth, onNavigate }: { onOpenCart: () => void, onOpenAuth: () => void, onNavigate: (p: string) => void }) {
  const itemsCount = useCartStore((state) => state.items.reduce((acc, item) => acc + item.quantity, 0));
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleNav = (p: string) => {
    onNavigate(p);
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Promo Bar */}
      <div className="bg-[#ef233c] text-white text-[10px] font-black uppercase tracking-[0.2em] py-2 text-center">
        🛹 ENVÍOS GRATIS POR COMPRAS DESDE $500.000 COP
      </div>
      
      <nav className="bg-black/90 backdrop-blur-md border-b border-white/5 h-24">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-6 w-1/3">
            <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => handleNav('/shop')} className="text-[11px] font-black uppercase tracking-widest text-white/60 hover:text-white transition-colors">Tienda</button>
              <button onClick={() => handleNav('/news')} className="text-[11px] font-black uppercase tracking-widest text-white/60 hover:text-white transition-colors">Noticias</button>
            </div>
          </div>

          <div className="flex justify-center w-1/3">
            <button onClick={() => handleNav('/')} className="flex flex-col items-center">
              <span className="text-4xl font-display leading-none text-white tracking-tighter">RUIDO<span className="text-[#ef233c]">.</span></span>
              <span className="text-[8px] font-black uppercase tracking-[0.3em] text-white/40 mt-1">CLAN DE CALLE</span>
            </button>
          </div>

          <div className="flex items-center justify-end gap-6 w-1/3">
            <button className="hidden md:block p-2 text-white/60 hover:text-white transition-colors">
              <Search size={20} />
            </button>
            <button onClick={onOpenAuth} className="p-2 text-white/60 hover:text-white transition-colors relative">
               <UserIcon size={20} />
            </button>
            <button onClick={onOpenCart} className="p-2 text-white/60 hover:text-white transition-colors relative">
              <ShoppingBag size={20} />
              {itemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#ef233c] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                  {itemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-t border-white/5 overflow-hidden"
          >
            <div className="flex flex-col p-8 gap-6">
              <button onClick={() => handleNav('/shop')} className="text-2xl font-display uppercase text-left">Tienda</button>
              <button onClick={() => handleNav('/news')} className="text-2xl font-display uppercase text-left">Noticias</button>
              <button onClick={() => handleNav('/about')} className="text-2xl font-display uppercase text-left">Nosotros</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-black text-white py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-5xl font-display uppercase text-white mb-6">RUIDO<span className="text-[#ef233c]">.</span></h2>
          <p className="text-white/40 max-w-md leading-relaxed text-sm font-medium">
            Representando la calle desde las raíces. Calidad underground diseñada para los que no temen hacer ruido.
          </p>
        </div>
        <div>
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] mb-8 text-[#ef233c]">Enlaces</h3>
          <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
            <li><button className="hover:text-[#ef233c] transition-colors">Tienda</button></li>
            <li><button className="hover:text-[#ef233c] transition-colors">Noticias</button></li>
            <li><button className="hover:text-[#ef233c] transition-colors">Términos</button></li>
          </ul>
        </div>
        <div>
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] mb-8 text-[#ef233c]">Conectar</h3>
          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#ef233c] transition-colors"><Instagram size={20} /></a>
            <a href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#ef233c] transition-colors"><Phone size={20} /></a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-32 pt-8 border-t border-white/5 flex justify-between items-center text-[8px] font-black uppercase tracking-[0.4em] text-white/20">
        <p>© 2026 RUIDO CLAN DE CALLE.</p>
        <p>MADE IN THE STREETS</p>
      </div>
    </footer>
  );
}
