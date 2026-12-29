import { motion } from 'motion/react';
import { Calendar, User, Search, ChevronRight, Share2, Tag, BookOpen } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Link } from 'react-router-dom';

export function Blog() {
  return (
    <div className="bg-[#fcfcfa] min-h-screen">
      {/* Blog Hero */}
      <section className="bg-[#1A2E1A] text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <span className="text-xs font-black uppercase tracking-[0.2em] text-green-400 mb-6 block">Consejos & Noticias</span>
            <h1 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Sabiduría Agrícola de <br /><span className="text-green-500">Los Andes</span></h1>
            <div className="max-w-xl mx-auto relative group">
              <input 
                type="text" 
                placeholder="Buscar artículos técnicos..." 
                className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all text-white placeholder:text-gray-500"
              />
              <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-500 transition-colors" />
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-16">
            {MOCK_POSTS.map((post, idx) => (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <Link to="#">
                  <div className="relative aspect-[16/9] rounded-[32px] overflow-hidden mb-8 shadow-2xl shadow-green-900/10">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                    <div className="absolute bottom-6 left-6 flex space-x-2">
                       {post.tags.map(tag => (
                         <span key={tag} className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-green-900">{tag}</span>
                       ))}
                    </div>
                  </div>
                </Link>
                
                <div className="flex items-center space-x-4 text-xs font-bold uppercase tracking-widest text-green-600 mb-4">
                  <span className="flex items-center space-x-1"><Calendar size={12} /> <span>{post.date}</span></span>
                  <span className="flex items-center space-x-1"><User size={12} /> <span>{post.author}</span></span>
                </div>

                <h2 className="text-3xl font-black text-green-900 mb-6 group-hover:text-green-600 transition-colors leading-tight">
                  <Link to="#">{post.title}</Link>
                </h2>
                <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between border-t border-gray-100 pt-8">
                  <Link to="#" className="flex items-center space-x-2 font-black text-green-700 group-hover:translate-x-2 transition-transform">
                    <span>Continuar leyendo</span>
                    <ChevronRight size={18} />
                  </Link>
                  <button className="text-gray-400 hover:text-green-600 transition-colors"><Share2 size={20} /></button>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-12">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-black text-green-900 mb-6 flex items-center space-x-3">
                <Tag size={20} className="text-green-600" />
                <span>Categorías Populares</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Papa", "Quinoa", "Suelo", "Fertilización", "Plagas", "Clima", "Maquinaria"].map(cat => (
                  <button key={cat} className="bg-gray-50 border border-gray-100 px-4 py-2 rounded-xl text-xs font-bold text-gray-600 hover:border-green-500 hover:text-green-600 transition-all">
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-green-600 text-white p-8 rounded-[40px] shadow-2xl shadow-green-900/20 relative overflow-hidden group">
              <div className="relative z-10">
                <BookOpen size={48} className="mb-6 opacity-40" />
                <h3 className="text-2xl font-black mb-4">Manual de Cultivo 2024</h3>
                <p className="text-green-100 text-sm mb-8 leading-relaxed">Descarga nuestra guía gratuita optimizada para el suelo de Riobamba y sus alrededores.</p>
                <button className="w-full bg-white text-green-900 py-4 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-green-50 transition-colors">
                  Descargar PDF
                </button>
              </div>
              <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-green-500 rounded-full blur-3xl opacity-50 group-hover:scale-150 transition-transform duration-700" />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

const MOCK_POSTS = [
  {
    id: '1',
    title: 'Cómo preparar el suelo para la siembra de Papa Superchola',
    excerpt: 'El éxito de la cosecha depende en un 70% de la preparación inicial. Analizamos los niveles de PH ideales para el suelo de Guano y Riobamba...',
    author: 'Ing. Agr. Marco Yaulema',
    date: '15 de Mayo, 2024',
    tags: ['Técnico', 'Papa'],
    image: 'https://images.unsplash.com/photo-1599385623696-6e82c5897f26?q=80&w=800&h=450&fit=crop'
  },
  {
    id: '2',
    title: 'Calendario de Lluvias 2024: ¿Qué esperar en los Andes Centrales?',
    excerpt: 'Basados en modelos meteorológicos recientes, el fenómeno de El Niño podría afectar las siembras de Julio. Aquí nuestras recomendaciones...',
    author: 'Dra. Sofía Chimbo',
    date: '10 de Mayo, 2024',
    tags: ['Noticias', 'Clima'],
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=800&h=450&fit=crop'
  },
  {
    id: '3',
    title: 'Innovación en Riego: Ahorra hasta el 40% de agua este Verano',
    excerpt: 'Presentamos los nuevos sistemas de micro-goteo que están revolucionando los pequeños cultivos en la zona de Colta y Guamote...',
    author: 'Equipo AgroRiobamba',
    date: '02 de Mayo, 2024',
    tags: ['Innovación', 'Riego'],
    image: 'https://images.unsplash.com/photo-1596538460677-2e864835661d?q=80&w=800&h=450&fit=crop'
  }
];
