import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { formatCurrency } from '../lib/utils';

export function CartDrawer({ isOpen, onClose, onNavigate }: { isOpen: boolean, onClose: () => void, onNavigate: (p: string) => void }) {
  const { items, removeItem, updateQuantity, total } = useCartStore();

  const handleCheckout = () => {
    onNavigate('/checkout');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-[70] flex flex-col"
          >
            <div className="p-6 flex items-center justify-between border-b border-black/5">
              <h2 className="text-xl font-black uppercase tracking-tighter">Tu Carrito</h2>
              <button onClick={onClose} className="p-2 hover:bg-black/5 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <p className="text-black/40 uppercase tracking-widest text-xs font-bold mb-4">El carrito está vacío</p>
                  <button onClick={() => { onNavigate('/shop'); onClose(); }} className="text-sm font-bold uppercase border-b-2 border-black pb-1 hover:opacity-50 transition-opacity">Explorar Tienda</button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={`${item.id}-${item.variant.color}-${item.variant.size}`} className="flex gap-4">
                    <img src={item.image} alt={item.name} className="w-24 h-24 object-cover bg-gray-100" />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-bold uppercase text-sm">{item.name}</h3>
                          <button onClick={() => removeItem(item.id, item.variant)} className="text-black/40 hover:text-black transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="text-[10px] text-black/40 uppercase font-bold tracking-widest mt-1">
                          {item.variant.color} / {item.variant.size}
                        </p>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3 bg-black/5 rounded-full px-3 py-1">
                          <button onClick={() => updateQuantity(item.id, item.variant, item.quantity - 1)} className="hover:opacity-50"><Minus size={14} /></button>
                          <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.variant, item.quantity + 1)} className="hover:opacity-50"><Plus size={14} /></button>
                        </div>
                        <p className="font-bold text-sm">{formatCurrency(item.price * item.quantity)}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-black/5 space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-xs font-bold uppercase text-black/40 tracking-widest">Total Estimado</span>
                  <span className="text-2xl font-black tracking-tighter">{formatCurrency(total())}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-black text-white py-4 font-bold uppercase tracking-widest hover:bg-black/90 transition-colors flex items-center justify-center gap-2"
                >
                  Finalizar Compra <ArrowRight size={18} />
                </button>
                <p className="text-[10px] text-center text-black/40 uppercase font-bold tracking-widest">Precios incluyen IVA (19%)</p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
