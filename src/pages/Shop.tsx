import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, SlidersHorizontal, ShoppingCart } from 'lucide-react';
import { formatCurrency } from '../lib/utils';
import { useCartStore } from '../store/useCartStore';

const MOCK_PRODUCTS = [
  { id: '1', name: 'Elite Classic Tee', price: 120000, category: 'Camisetas', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop', variant: { color: 'Black', size: 'M' } },
  { id: '2', name: 'Streets Hoodie', price: 250000, category: 'Hoodies', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop', variant: { color: 'Grey', size: 'L' } },
  { id: '3', name: 'Urban Cargo Pants', price: 180000, category: 'Sudaderas', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=800&auto=format&fit=crop', variant: { color: 'Olive', size: 'M' } },
  { id: '4', name: 'Street Elite Cap', price: 85000, category: 'Gorras', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e1c7?q=80&w=800&auto=format&fit=crop', variant: { color: 'Black', size: 'One Size' } },
];

export function Shop() {
  const [filter, setFilter] = useState('TODOS');
  const addItem = useCartStore((state) => state.addItem);

  const categories = ['TODOS', 'ZAPATILLAS', 'CAMISETAS', 'GORRAS', 'HOODIES'];

  return (
    <div className="pt-40 pb-32 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-12 mb-20 px-2">
          <div className="max-w-xl">
            <span className="text-[#ef233c] text-[10px] font-black uppercase tracking-[0.4em] block mb-4">/ CATÁLOGO GENERAL</span>
            <h1 className="text-8xl font-display italic uppercase leading-[0.8] tracking-tighter text-white">TODOS LOS<br />ARTICULOS</h1>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] transition-all border-2",
                  filter === cat 
                    ? "bg-[#ef233c] border-[#ef233c] text-white" 
                    : "bg-transparent border-white/10 text-white/40 hover:border-white/40"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="border-2 border-dashed border-white/5 rounded-[40px] py-40 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center"
          >
            <p className="text-white/20 text-4xl font-display uppercase tracking-[0.2em] italic mb-8">SIN STOCK DISPONIBLE EN ESTA CATEGORÍA</p>
            <div className="w-24 h-1 bg-[#ef233c]/20" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
