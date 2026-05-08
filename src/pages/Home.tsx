import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronRight } from 'lucide-react';

export function Home() {
  const categories = [
    { name: 'Zapatillas', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=800&auto=format&fit=crop' },
    { name: 'Camisetas', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop' },
    { name: 'Gorras', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e1c7?q=80&w=800&auto=format&fit=crop' },
    { name: 'Hoodies', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop' },
  ];

  return (
    <div className="pt-32">
      {/* Hero Section */}
      <section className="relative h-[85vh] bg-black text-white flex flex-col items-center justify-center overflow-hidden">
        <div className="relative z-10 text-center px-4">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#ef233c] text-[10px] font-black uppercase tracking-[0.5em] mb-8"
          >
            RUIDO CLAN // NEW DROP 2026
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', damping: 20 }}
            className="flex flex-col items-center"
          >
            <span className="text-[18vw] font-display uppercase leading-[0.7] tracking-tighter italic text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">UNDER</span>
            <span className="text-[18vw] font-display uppercase leading-[0.7] tracking-tighter italic text-[#ef233c] -mt-[4vw]">GROUND</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16"
          >
            <button onClick={() => window.location.href='/shop'} className="bg-white text-black px-16 py-5 text-[11px] font-black uppercase tracking-[0.3em] hover:bg-[#ef233c] hover:text-white transition-all duration-500">
              VOLVER AL INICIO
            </button>
          </motion.div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="bg-black py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-24 px-2">
            <span className="text-[#ef233c] text-[10px] font-black uppercase tracking-[0.4em] block mb-4">/ CATÁLOGO GENERAL</span>
            <h2 className="text-8xl font-display italic uppercase leading-[0.8] tracking-tighter text-white">TODOS LOS<br />ARTICULOS</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="col-span-full border-t border-white/5 pt-12 pb-24 text-center">
              <div className="border-2 border-dashed border-white/10 py-32 rounded-3xl">
                <p className="text-white/20 text-3xl font-display uppercase tracking-widest italic">SIN STOCK DISPONIBLE EN ESTA CATEGORÍA</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
