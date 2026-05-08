import React, { useState } from 'react';
import { Navbar, Footer } from './components/Navigation';
import { CartDrawer } from './components/CartDrawer';
import { AuthModal } from './components/AuthModal';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { AdminDashboard } from './pages/AdminDashboard';
import { Checkout } from './pages/Checkout';
import { News } from './pages/News';
import { Toaster } from 'react-hot-toast';
import { useAdminStore } from './store/useAdminStore';

import { io } from 'socket.io-client';

const socket = io();

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const isAdmin = useAdminStore((state) => state.isAdmin);

  React.useEffect(() => {
    socket.on('notify_order_update', (data) => {
      toast.success(`NUEVO PEDIDO: ${data.customerName}`);
    });
    return () => { socket.off('notify_order_update'); };
  }, []);

  React.useEffect(() => {
    const handleLocationChange = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPath) {
      case '/': return <Home />;
      case '/shop': return <Shop />;
      case '/news': return <News />;
      case '/admin': return isAdmin ? <AdminDashboard /> : <div className="pt-40 text-center"><h1 className="text-4xl font-black uppercase tracking-tighter">Acceso Denegado</h1><button onClick={() => setIsAuthOpen(true)} className="mt-8 bg-black text-white px-8 py-3 uppercase font-black tracking-widest italic">Iniciar Sesión</button></div>;
      case '/checkout': return <Checkout />;
      default: return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#ef233c] selection:text-white font-sans antialiased">
      <Toaster position="bottom-right" toastOptions={{
        style: {
          borderRadius: '0px',
          background: '#000',
          color: '#fff',
          fontSize: '12px',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          border: '1px solid rgba(255,255,255,0.1)'
        }
      }} />
      
      <Navbar 
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenAuth={() => setIsAuthOpen(true)} 
        onNavigate={navigate} 
      />
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        onNavigate={navigate}
      />
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onNavigate={navigate}
      />
      
      <main>
        {renderPage()}
      </main>

      <Footer />
    </div>
  );
}

