import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useCart } from '../context/CartContext';
import { ShoppingBag, ChevronLeft, Star, ShieldCheck, Truck, RotateCcw, Share2, Heart, Plus, Minus } from 'lucide-react';
import { motion } from 'motion/react';

export function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() });
        } else {
          // Fallback to mock product
          const mock = MOCK_PRODUCTS.find(p => p.id === id);
          setProduct(mock);
        }
      } catch (e) {
        setProduct(MOCK_PRODUCTS.find(p => p.id === id));
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="h-screen flex items-center justify-center"><div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin" /></div>;
  if (!product) return <div className="h-screen flex items-center justify-center">Producto no encontrado</div>;

  return (
    <div className="bg-[#fcfcfa] min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <Link to="/shop" className="inline-flex items-center space-x-2 text-sm font-bold text-gray-500 hover:text-green-600 transition-colors mb-12">
          <ChevronLeft size={16} />
          <span>Volver al Catálogo</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Images */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-square bg-white rounded-[48px] overflow-hidden border border-green-50 shadow-2xl shadow-green-900/5"
            >
              <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
               {[...Array(4)].map((_, i) => (
                 <div key={i} className="aspect-square bg-white rounded-2xl border border-gray-100 overflow-hidden cursor-pointer hover:border-green-600 transition-all opacity-60 hover:opacity-100">
                    <img src={product.imageUrl} className="w-full h-full object-cover" />
                 </div>
               ))}
            </div>
          </div>

          {/* Details */}
          <div className="space-y-10">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                 <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">{product.category}</span>
                 <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill={i < 4 ? "currentColor" : "none"} />)}
                 </div>
                 <span className="text-gray-400 text-xs font-medium">(24 reseñas)</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-green-900 tracking-tight leading-tight mb-2">{product.name}</h1>
              <div className="text-4xl font-black text-green-600 mt-6">${product.price.toFixed(2)}</div>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed">
              {product.description || "Insumo agrícola de alta calidad, diseñado específicamente para mejorar el rendimiento de los cultivos en la sierra central ecuatoriana. Producto certificado y garantizado por AgroRiobamba."}
            </p>

            <div className="flex items-center space-x-6">
               <div className="flex items-center space-x-4 bg-white border border-gray-100 px-6 py-3 rounded-full shadow-sm">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-gray-400 hover:text-green-600"><Minus size={20} /></button>
                  <span className="text-xl font-black text-green-900 w-8 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="text-gray-400 hover:text-green-600"><Plus size={20} /></button>
               </div>
               <button 
                  onClick={() => addToCart({ ...product, quantity })}
                  className="flex-grow bg-green-600 text-white font-black py-5 rounded-3xl uppercase text-xs tracking-[0.2em] shadow-2xl shadow-green-200 hover:bg-green-700 transition-all flex items-center justify-center space-x-4"
               >
                  <ShoppingBag size={20} />
                  <span>Añadir al Carrito</span>
               </button>
               <button className="p-5 bg-white border border-gray-100 text-gray-400 rounded-3xl hover:text-red-500 transition-all shadow-sm">
                  <Heart size={24} />
               </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 pt-8">
               <Feature icon={<Truck size={18} />} title="Entrega Rápida" detail="Riobamba & Cantones" />
               <Feature icon={<ShieldCheck size={18} />} title="Garantía Agro" detail="Producto Certificado" />
               <Feature icon={<RotateCcw size={18} />} title="Devolución Facil" detail="Hasta 15 días" />
               <Feature icon={<Share2 size={18} />} title="Compartir" detail="Con otros productores" />
            </div>
          </div>
        </div>

        {/* Technical Specs */}
        <div className="mt-24 bg-white rounded-[40px] p-12 border border-green-50 shadow-sm">
           <h2 className="text-2xl font-black text-green-900 mb-8 pb-4 border-b border-gray-50">Especificaciones Técnicas</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              <Spec label="Origen" value="Quito, Ecuador" />
              <Spec label="Concentración" value="18-46-0 (Nitrógeno-Fósforo)" />
              <Spec label="Grado" value="Uso Agrícola Profesional" />
              <Spec label="Presentación" value="Saco de 50 Kg / Granulado" />
              <Spec label="Certificación" value="AGROCALIDAD v2.4" />
              <Spec label="Almacenaje" value="Lugar seco y fresco" />
           </div>
        </div>
      </div>
    </div>
  );
}

function Feature({ icon, title, detail }: { icon: React.ReactNode; title: string; detail: string }) {
  return (
    <div className="flex items-center space-x-3 p-4 bg-white border border-gray-50 rounded-2xl shadow-sm">
       <div className="text-green-600">{icon}</div>
       <div>
         <p className="text-xs font-black text-green-900 uppercase tracking-widest">{title}</p>
         <p className="text-[10px] text-gray-400 font-bold">{detail}</p>
       </div>
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">{label}</p>
      <p className="font-bold text-green-900">{value}</p>
    </div>
  );
}

const MOCK_PRODUCTS = [
  { id: '1', name: 'Fosfato Diamónico DAP', price: 54.50, category: 'Fertilizantes', stock: 120, imageUrl: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?q=80&w=800&fit=crop' },
  { id: '2', name: 'Papa Superchola Certificada', price: 18.00, category: 'Semillas', stock: 50, imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=800&fit=crop' },
];
