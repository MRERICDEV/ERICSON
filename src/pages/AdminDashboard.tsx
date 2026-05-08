import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Package, ShoppingCart, BarChart3, Newspaper, 
  Plus, Edit, Trash2, Check, X,
  Download, Eye, Image as ImageIcon
} from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, query, onSnapshot } from 'firebase/firestore';
import { formatCurrency, cn } from '../lib/utils';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('inventory');
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [news, setNews] = useState<any[]>([]);

  useEffect(() => {
    const qP = query(collection(db, 'products'));
    const unsubP = onSnapshot(qP, (s) => setProducts(s.docs.map(d => ({ id: d.id, ...d.data() }))));
    
    const qO = query(collection(db, 'orders'));
    const unsubO = onSnapshot(qO, (s) => setOrders(s.docs.map(d => ({ id: d.id, ...d.data() }))));

    const qN = query(collection(db, 'news'));
    const unsubN = onSnapshot(qN, (s) => setNews(s.docs.map(d => ({ id: d.id, ...d.data() }))));

    return () => { unsubP(); unsubO(); unsubN(); };
  }, []);

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(orders.map(o => ({
      ID: o.id,
      Cliente: o.customer.fullName,
      Total: o.total,
      Estado: o.status,
      Fecha: o.createdAt?.toDate().toLocaleString()
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Pedidos");
    XLSX.writeFile(wb, "Reporte_Contabilidad.xlsx");
  };

  const generateInvoice = (order: any) => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text('RUIDO CLAN DE CALLE', 20, 20);
    doc.setFontSize(10);
    doc.text(`Pedido: #${order.id}`, 20, 30);
    doc.text(`Cliente: ${order.customer.fullName}`, 20, 35);
    doc.text(`Fecha: ${order.createdAt?.toDate().toLocaleString()}`, 20, 40);
    
    let y = 60;
    doc.text('Producto', 20, y);
    doc.text('Cantidad', 100, y);
    doc.text('Precio', 140, y);
    doc.line(20, y+2, 190, y+2);

    order.items.forEach((item: any) => {
      y += 10;
      doc.text(`${item.name} (${item.variant.size})`, 20, y);
      doc.text(`${item.quantity}`, 100, y);
      doc.text(`${formatCurrency(item.price)}`, 140, y);
    });

    y += 20;
    doc.setFontSize(16);
    doc.text(`TOTAL: ${formatCurrency(order.total)}`, 140, y);
    
    doc.save(`Factura_Ruido_${order.id.slice(0, 8)}.pdf`);
  };

  return (
    <div className="pt-20 min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-black text-white p-8 flex flex-col gap-12 fixed left-0 top-20 bottom-0">
        <div>
          <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-8">Administración</h2>
          <nav className="flex flex-col gap-4">
            <SidebarItem active={activeTab === 'dashboard'} icon={<BarChart3 size={18} />} label="Finanzas" onClick={() => setActiveTab('dashboard')} />
            <SidebarItem active={activeTab === 'inventory'} icon={<Package size={18} />} label="Inventario" onClick={() => setActiveTab('inventory')} />
            <SidebarItem active={activeTab === 'orders'} icon={<ShoppingCart size={18} />} label="Pedidos" onClick={() => setActiveTab('orders')} />
            <SidebarItem active={activeTab === 'news'} icon={<Newspaper size={18} />} label="Noticias" onClick={() => setActiveTab('news')} />
          </nav>
        </div>
        <div className="mt-auto pt-8 border-t border-white/10">
          <p className="text-[10px] uppercase font-bold tracking-widest text-white/40">Sesión: ERIC</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 p-12">
        <header className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-xs font-black uppercase tracking-[0.4em] text-black/40 mb-2">Panel RUIDO</h1>
            <h2 className="text-5xl font-black uppercase tracking-tighter">{activeTab}</h2>
          </div>
          <div className="flex gap-4">
            {activeTab === 'orders' && (
              <button 
                onClick={exportToExcel}
                className="flex items-center gap-2 bg-black text-white px-6 py-3 text-xs font-black uppercase tracking-widest hover:bg-black/80 transition-colors"
              >
                <Download size={16} /> Exportar Excel
              </button>
            )}
            <button className="flex items-center gap-2 bg-white text-black border border-black px-6 py-3 text-xs font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all">
              <Plus size={16} /> Nuevo Item
            </button>
          </div>
        </header>

        {activeTab === 'inventory' && <InventoryView products={products} />}
        {activeTab === 'orders' && <OrdersView orders={orders} onGenerateInvoice={generateInvoice} />}
        {activeTab === 'dashboard' && <DashboardView orders={orders} />}
        {activeTab === 'news' && <NewsView news={news} />}
      </main>
    </div>
  );
}

function SidebarItem({ active, icon, label, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-4 py-3 px-4 rounded-xl transition-all font-bold text-sm",
        active ? "bg-white text-black" : "text-white/40 hover:text-white hover:bg-white/5"
      )}
    >
      {icon} {label}
    </button>
  );
}

function InventoryView({ products }: any) {
  return (
    <div className="bg-white border border-black/5 overflow-hidden">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-black/5 bg-gray-50/50">
            <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-black/40">Producto</th>
            <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-black/40">Categoría</th>
            <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-black/40">Precio</th>
            <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-black/40">Stock Total</th>
            <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-black/40 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-black/5">
          {products.map((p: any) => (
            <tr key={p.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden">
                  <img src={p.images?.[0]} className="w-full h-full object-cover" />
                </div>
                <span className="font-bold uppercase text-sm tracking-tight">{p.name}</span>
              </td>
              <td className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-black/60">{p.category}</td>
              <td className="px-6 py-4 font-black">{formatCurrency(p.price)}</td>
              <td className="px-6 py-4 font-black text-sm">24 UNID</td>
              <td className="px-6 py-4 text-right space-x-2">
                <button className="p-2 hover:bg-black hover:text-white rounded transition-all"><Edit size={16} /></button>
                <button className="p-2 hover:bg-red-500 hover:text-white rounded transition-all"><Trash2 size={16} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function OrdersView({ orders, onGenerateInvoice }: any) {
  return (
    <div className="grid grid-cols-1 gap-6">
      {orders.map((o: any) => (
        <div key={o.id} className="bg-white border border-black/5 p-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-4">
              <span className={cn(
                "px-4 py-1 text-[10px] font-black uppercase tracking-widest rounded-full",
                o.status === 'Entregado' ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
              )}>
                {o.status}
              </span>
              <span className="text-xs font-black uppercase tracking-widest text-black/40">Pedido #{o.id.slice(0, 8)}</span>
            </div>
            <h3 className="text-xl font-black uppercase tracking-tighter mb-2">{o.customer.fullName}</h3>
            <p className="text-xs font-bold text-black/40 uppercase tracking-wider">{o.customer.city} · {o.items.length} Items · {formatCurrency(o.total)}</p>
          </div>
          <div className="flex gap-3">
             <button 
               onClick={() => onGenerateInvoice(o)}
               className="flex items-center gap-2 border border-black px-6 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all"
             >
               <Download size={16} /> Factura PDF
             </button>
             <button className="flex items-center gap-2 bg-black text-white px-6 py-3 text-[10px] font-black uppercase tracking-widest hover:opacity-80 transition-all">
               <Check size={16} /> Aprobar
             </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function DashboardView({ orders }: any) {
  const totalRev = orders.reduce((acc: any, o: any) => acc + o.total, 0);
  const iva = totalRev * 0.19;
  const operacional = totalRev * 0.15;
  const neta = totalRev - iva - operacional;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      <StatCard label="Ventas Totales" value={formatCurrency(totalRev)} trend="+12%" />
      <StatCard label=" Ganancia Neta (Est)" value={formatCurrency(neta)} trend="+8%" />
      <StatCard label="IVA (19%)" value={formatCurrency(iva)} />
      <StatCard label="Costo Op (15%)" value={formatCurrency(operacional)} />
    </div>
  );
}

function NewsView({ news }: any) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {news.map((n: any) => (
        <div key={n.id} className="bg-white border border-black/5 p-6 flex gap-6">
          <div className="w-32 h-32 bg-gray-100 rounded overflow-hidden flex-shrink-0">
            <img src={n.image} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h3 className="font-bold uppercase text-lg leading-tight mb-2">{n.title}</h3>
              <p className="text-xs text-black/40 line-clamp-2">{n.content}</p>
            </div>
            <div className="flex gap-2">
              <button className="text-[10px] font-black uppercase tracking-widest text-black/40 hover:text-black transition-colors">Editar</button>
              <button className="text-[10px] font-black uppercase tracking-widest text-red-500/40 hover:text-red-500 transition-colors">Eliminar</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function StatCard({ label, value, trend }: any) {
  return (
    <div className="bg-white border border-black/5 p-8">
      <p className="text-[10px] font-black uppercase tracking-widest text-black/40 mb-4">{label}</p>
      <div className="flex items-end justify-between">
        <h4 className="text-2xl font-black tracking-tighter">{value}</h4>
        {trend && <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">{trend}</span>}
      </div>
    </div>
  );
}
