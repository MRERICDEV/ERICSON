import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, Phone, Upload, CreditCard } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { formatCurrency } from '../lib/utils';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import toast from 'react-hot-toast';

export function Checkout() {
  const { items, total, clearCart } = useCartStore();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    department: '',
    city: '',
    neighborhood: '',
    address: '',
    reference: ''
  });

  const [paymentProof, setPaymentProof] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      return;
    }

    setLoading(true);
    try {
      // In a real app, upload image to Storage first
      const orderData = {
        customer: formData,
        items: items.map(i => ({
          productId: i.id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          variant: i.variant
        })),
        total: total(),
        status: 'Pendiente verificación',
        createdAt: serverTimestamp(),
      };

      const docRef = await addDoc(collection(db, 'orders'), orderData);
      
      // WhatsApp Integration
      const message = `Hola Elite Streetwear! 👋%0A%0AHe realizado un nuevo pedido:%0AID: ${docRef.id}%0ACliente: ${formData.fullName}%0ADirección: ${formData.address}, ${formData.city}%0A%0AItems:%0A${items.map(i => `- ${i.name} (${i.variant.color}/${i.variant.size}) x${i.quantity}`).join('%0A')}%0A%0ATotal: ${formatCurrency(total())}%0A%0AAdjunto el comprobante de Nequi.`;
      
      window.open(`https://wa.me/573053092433?text=${message}`, '_blank');
      
      toast.success('PEDIDO REALIZADO CON ÉXITO');
      clearCart();
      setStep(3);
    } catch (error) {
      toast.error('Error al procesar el pedido');
    } finally {
      setLoading(false);
    }
  };

  if (step === 3) {
    return (
      <div className="pt-40 pb-24 max-w-xl mx-auto px-4 text-center">
        <div className="mb-8 flex justify-center">
          <CheckCircle2 size={80} className="text-green-500" />
        </div>
        <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">¡Pedido Recibido!</h1>
        <p className="text-black/60 mb-12">Estamos verificando tu pago. Te contactaremos pronto vía WhatsApp o email.</p>
        <a href="/shop" className="inline-block bg-black text-white px-12 py-5 font-black uppercase tracking-widest hover:opacity-80 transition-all">Seguir Comprando</a>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16">
      <div className="order-2 lg:order-1">
        <div className="flex items-center gap-4 mb-12">
          {[1, 2].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border-2",
                step >= s ? "bg-black border-black text-white" : "border-black/5 text-black/20"
              )}>{s}</div>
              <span className={cn(
                "text-[10px] font-black uppercase tracking-[0.2em]",
                step >= s ? "text-black" : "text-black/20"
              )}>{s === 1 ? 'Envío' : 'Pago'}</span>
              {s === 1 && <div className="w-12 h-[2px] bg-black/5" />}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-500">
              <h2 className="text-2xl font-black uppercase tracking-tighter mb-8">Datos de Entrega</h2>
              <Input label="Nombre Completo" value={formData.fullName} onChange={(v) => setFormData({...formData, fullName: v})} required />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Teléfono" value={formData.phone} onChange={(v) => setFormData({...formData, phone: v})} required />
                <Input label="Email" type="email" value={formData.email} onChange={(v) => setFormData({...formData, email: v})} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input label="Departamento" value={formData.department} onChange={(v) => setFormData({...formData, department: v})} required />
                <Input label="Ciudad" value={formData.city} onChange={(v) => setFormData({...formData, city: v})} required />
              </div>
              <Input label="Barrio" value={formData.neighborhood} onChange={(v) => setFormData({...formData, neighborhood: v})} required />
              <Input label="Dirección" value={formData.address} onChange={(v) => setFormData({...formData, address: v})} required />
              <Input label="Referencia (Ej: Casa blanca reja negra)" value={formData.reference} onChange={(v) => setFormData({...formData, reference: v})} />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in duration-500">
               <div className="bg-black/5 p-8 rounded-2xl flex items-start gap-6 border-2 border-dashed border-black/10">
                 <div className="bg-white p-4 rounded-xl shadow-sm">
                   <CreditCard size={32} />
                 </div>
                 <div>
                   <h3 className="font-black uppercase tracking-tight text-lg mb-1">Pago por Nequi</h3>
                   <p className="text-sm text-black/60 mb-4">Realiza la transferencia al siguiente número:</p>
                   <div className="bg-black text-white px-6 py-3 rounded-lg font-black text-2xl tracking-tighter">
                     305 309 2433
                   </div>
                 </div>
               </div>

               <div className="space-y-4">
                 <h4 className="text-xs font-black uppercase tracking-widest text-black/40">Subir Comprobante</h4>
                 <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-black/10 rounded-2xl cursor-pointer hover:bg-black/5 transition-all group">
                   <div className="flex flex-col items-center justify-center pt-5 pb-6">
                     <Upload className="w-8 h-8 mb-4 text-black/40 group-hover:text-black transition-colors" />
                     <p className="mb-2 text-xs font-black uppercase tracking-widest text-black/40 group-hover:text-black">
                       {paymentProof ? paymentProof.name : 'Haz clic para subir captura'}
                     </p>
                   </div>
                   <input type="file" className="hidden" onChange={(e) => setPaymentProof(e.target.files?.[0] || null)} required />
                 </label>
               </div>
            </div>
          )}

          <div className="pt-8 flex gap-4">
            {step === 2 && (
              <button 
                type="button" 
                onClick={() => setStep(1)}
                className="flex-1 border-2 border-black py-5 font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all flex items-center justify-center gap-2"
              >
                <ArrowLeft size={20} /> Atrás
              </button>
            )}
            <button 
              type="submit" 
              disabled={loading}
              className="flex-[2] bg-black text-white py-5 font-black uppercase tracking-widest hover:opacity-80 transition-all disabled:opacity-50"
            >
              {loading ? 'Procesando...' : step === 1 ? 'Continuar al Pago' : 'Confirmar Pedido'}
            </button>
          </div>
        </form>
      </div>

      {/* Summary */}
      <div className="order-1 lg:order-2">
        <div className="bg-white border-2 border-black p-10 space-y-8 sticky top-32">
          <h2 className="text-3xl font-black uppercase tracking-tighter">Resumen</h2>
          <div className="space-y-4">
            {items.map((item) => (
              <div key={`${item.id}-${item.variant.size}`} className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 flex items-center justify-center font-bold text-[10px]">x{item.quantity}</div>
                  <div>
                    <p className="text-xs font-bold uppercase">{item.name}</p>
                    <p className="text-[10px] uppercase font-bold text-black/40">{item.variant.color} / {item.variant.size}</p>
                  </div>
                </div>
                <span className="font-bold text-sm">{formatCurrency(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          
          <div className="pt-8 border-t-2 border-black border-dashed space-y-3">
            <div className="flex justify-between text-xs font-bold uppercase text-black/40">
              <span>Subtotal</span>
              <span>{formatCurrency(total())}</span>
            </div>
            <div className="flex justify-between text-xs font-bold uppercase text-black/40">
              <span>IVA (19%)</span>
              <span>Incluido</span>
            </div>
            <div className="flex justify-between text-xs font-bold uppercase text-black/40">
              <span>Envío</span>
              <span className="text-black font-black">Gratis</span>
            </div>
          </div>

          <div className="pt-6 flex justify-between items-end">
            <span className="text-xs font-black uppercase tracking-widest mb-1">Total a Pagar</span>
            <span className="text-4xl font-black tracking-tighter leading-none">{formatCurrency(total())}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input({ label, ...props }: any) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black uppercase tracking-widest text-black/40 ml-1">{label}</label>
      <input 
        className="w-full bg-white border-2 border-black/5 px-6 py-4 outline-none focus:border-black transition-colors font-bold text-sm"
        onChange={(e) => props.onChange?.(e.target.value)}
        {...props} 
      />
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
