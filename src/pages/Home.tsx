import { motion } from 'motion/react';
import { Wheat, Truck, BarChart3, ShieldCheck, ArrowRight, Star, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000" 
            alt="Andean Agriculture" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <div className="inline-flex items-center space-x-2 bg-green-600/30 backdrop-blur-md px-4 py-2 rounded-full border border-green-500/30 mb-6">
              <Leaf size={16} className="text-green-400" />
              <span className="text-xs font-bold uppercase tracking-widest">Desde el Corazón de Chimborazo</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
              Transformamos el agro de <span className="text-green-400">Riobamba</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed max-w-lg">
              Soluciones integrales de inventario, facturación y suministros agrícolas 
              diseñadas para el agricultor moderno ecuatoriano.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link 
                to="/shop" 
                className="bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-700 transition-all flex items-center justify-center space-x-2 group shadow-xl shadow-green-900/40"
              >
                <span>Explorar Tienda</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/contact" 
                className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all text-center"
              >
                Nuestros Servicios
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-[#F5F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 px-4">
            <h2 className="text-sm font-bold text-green-600 uppercase tracking-widest mb-3">Lo que ofrecemos</h2>
            <p className="text-4xl md:text-5xl font-bold text-green-900 leading-tight">Potenciando tu cosecha <br /> con tecnología</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ServiceCard 
              icon={<Wheat className="text-green-600" size={32} />}
              title="Suministros Premium"
              description="Semillas certificadas, fertilizantes bio-orgánicos y herramientas de alta gama."
            />
            <ServiceCard 
              icon={<BarChart3 className="text-green-600" size={32} />}
              title="Gestión Digital"
              description="Sistema de inventario y facturación simplificado para medianos productores."
            />
            <ServiceCard 
              icon={<Truck className="text-green-600" size={32} />}
              title="Logística Eficiente"
              description="Entregas directas en fincas de toda la provincia de Chimborazo."
            />
            <ServiceCard 
              icon={<ShieldCheck className="text-green-600" size={32} />}
              title="Calidad Garantizada"
              description="Asesoría técnica continua con expertos en el clima de la sierra central."
            />
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-green-900 text-white overflow-hidden relative">
         <div className="absolute top-0 right-0 p-20 opacity-10">
           <SproutIcon size={400} />
         </div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
             <StatItem value="1.2k+" label="Agricultores" />
             <StatItem value="500+" label="Productos" />
             <StatItem value="12" label="Cantones" />
             <StatItem value="25" label="Expertos" />
           </div>
         </div>
      </section>

      {/* Featured Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold text-green-900 mb-4 tracking-tight">Especialidades de Temporada</h2>
              <p className="text-gray-600">Recomendaciones basadas en el calendario agrícola de la Sierra Central para optimizar tu producción.</p>
            </div>
            <Link to="/shop" className="text-green-600 font-bold flex items-center space-x-2 hover:underline mt-6 md:mt-0">
              <span>Ver catálogo completo</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeaturedCard 
              image="https://images.unsplash.com/photo-1595855759920-801fc7c71286?auto=format&fit=crop&q=80&w=600"
              category="Fertilizantes"
              title="Potasio Orgánico V10"
              price="$45.00"
              rating={5}
            />
            <FeaturedCard 
              image="https://images.unsplash.com/photo-1596538460677-2e864835661d?auto=format&fit=crop&q=80&w=600"
              category="Semillas"
              title="Quinoa Real Certificada"
              price="$12.50"
              rating={4}
            />
            <FeaturedCard 
              image="https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=600"
              category="Herramientas"
              title="Kit de Riego Automatizado"
              price="$299.99"
              rating={5}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-8 rounded-3xl shadow-sm border border-green-50/50 hover:shadow-xl hover:shadow-green-900/5 transition-all"
    >
      <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-green-900 mb-3">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
}

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="space-y-1">
      <div className="text-4xl md:text-5xl font-black text-white">{value}</div>
      <div className="text-green-400 text-sm font-bold uppercase tracking-widest">{label}</div>
    </div>
  );
}

function FeaturedCard({ image, category, title, price, rating }: { image: string, category: string, title: string, price: string, rating: number }) {
  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-4">
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-green-800">
          {category}
        </div>
      </div>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-bold text-green-900 group-hover:text-green-600 transition-colors">{title}</h3>
          <div className="flex text-yellow-400 mt-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} fill={i < rating ? "currentColor" : "none"} />
            ))}
          </div>
        </div>
        <div className="text-xl font-black text-green-900">{price}</div>
      </div>
    </div>
  );
}

function SproutIcon({ size }: { size: number }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="1" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M7 20h10" />
      <path d="M10 20c5.5-2.5 8-6.4 8-10 0-4-3.3-3-8-3-4.7 0-8-1-8 3 0 3.6 2.5 7.5 8 10Z" />
      <path d="M12 20c0-6 3-10 3-15" />
      <path d="M12 20c1.5-3 1.5-5 0-8" />
    </svg>
  );
}
