import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, User } from 'lucide-react';
import { useAdminStore } from '../store/useAdminStore';
import toast from 'react-hot-toast';

export function AuthModal({ isOpen, onClose, onNavigate }: { isOpen: boolean, onClose: () => void, onNavigate: (p: string) => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const login = useAdminStore((state) => state.login);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(username, password)) {
      toast.success('ACCESO CONCEDIDO');
      onNavigate('/admin');
      onClose();
    } else {
      toast.error('CREDENCIALES INCORRECTAS');
    }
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
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[80]"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white p-12 z-[90] rounded-3xl"
          >
            <div className="flex justify-between items-start mb-12">
              <div>
                <h2 className="text-4xl font-black uppercase tracking-tighter">Acceso Admin</h2>
                <p className="text-[10px] font-black uppercase tracking-widest text-black/40 mt-2">Solo personal autorizado</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-black/5 rounded-full"><X size={24} /></button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-black/40 flex items-center gap-2 italic">
                  <User size={12} /> Usuario
                </label>
                <input 
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toUpperCase())}
                  className="w-full bg-black/5 border-b-2 border-black/10 px-0 py-4 outline-none focus:border-black transition-colors font-bold uppercase tracking-widest"
                  placeholder="NOMBRE"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-black/40 flex items-center gap-2 italic">
                  <Lock size={12} /> Contraseña
                </label>
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black/5 border-b-2 border-black/10 px-0 py-4 outline-none focus:border-black transition-colors font-bold uppercase tracking-widest"
                  placeholder="********"
                  required
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-black text-white py-5 font-black uppercase tracking-widest hover:opacity-80 transition-all flex items-center justify-center gap-4"
              >
                ENTRAR <Lock size={18} />
              </button>
            </form>

            <p className="mt-12 text-[8px] uppercase tracking-[0.3em] font-black text-black/20 text-center">
              System Secure · Elite Streetwear ERP v1.0
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
