import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { db } from '../lib/firebase';
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore';

export function News() {
  const [articles, setArticles] = useState<any[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'news'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, (s) => setArticles(s.docs.map(d => ({ id: d.id, ...d.data() }))));
    return unsub;
  }, []);

  const mockArticles = [
    {
      id: '1',
      title: 'Drop 001: Elite Streets',
      content: 'Nuestra primera colección oficial ya está disponible. Inspirada en la arquitectura brutalista de Medellín.',
      image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=800&auto=format&fit=crop',
      date: '08 Mayo, 2026'
    },
    {
      id: '2',
      title: 'Skate Jam Bogota 2026',
      content: 'Estaremos patrocinando el evento más grande de la capital. Ven y conoce nuestro nuevo team.',
      image: 'https://images.unsplash.com/photo-1547447134-cd3f5c716030?q=80&w=800&auto=format&fit=crop',
      date: '05 Mayo, 2026'
    }
  ];

  const displayArticles = articles.length > 0 ? articles : mockArticles;

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4">
      <div className="mb-20 px-2">
        <h1 className="text-xs font-black uppercase tracking-[0.4em] text-black/40 mb-4">Magazine Underground</h1>
        <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">Noticias</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {displayArticles.map((article, i) => (
          <motion.article
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="aspect-video overflow-hidden bg-gray-100 mb-8">
              <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="px-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-black/40 mb-4 block italic">{article.date || 'Reciente'}</span>
              <h3 className="text-3xl font-black uppercase tracking-tighter mb-4 group-hover:italic transition-all">{article.title}</h3>
              <p className="text-black/60 leading-relaxed mb-6 line-clamp-3">{article.content}</p>
              <button className="text-xs font-black uppercase tracking-widest border-b-2 border-black pb-1 hover:opacity-50 transition-opacity">Leer Más</button>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
