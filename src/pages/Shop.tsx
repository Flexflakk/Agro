import { useState, useEffect } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { ShoppingBag, Search, Filter, SlidersHorizontal, ArrowUpDown, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

const CATEGORIES = ["Todos", "Semillas", "Fertilizantes", "Herramientas", "Riego", "Pesticidas"];

export function Shop() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const q = category === "Todos" 
          ? collection(db, "products")
          : query(collection(db, "products"), where("category", "==", category));
        
        const querySnapshot = await getDocs(q);
        const fetched = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        
        if (fetched.length === 0) {
          // Fallback static products for demo
          setProducts(MOCK_PRODUCTS);
        } else {
          setProducts(fetched);
        }
      } catch (error) {
        // Only handle real firestore errors, ignore if it's just empty/setup
        if (error instanceof Error && error.message.includes('permission')) {
           handleFirestoreError(error, OperationType.LIST, 'products');
        } else {
          setProducts(MOCK_PRODUCTS);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-[#fcfcfa] min-h-screen pb-20">
      {/* Header */}
      <div className="bg-green-600 text-white pt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-2 text-green-200 text-sm mb-4">
            <Link to="/" className="hover:text-white">Inicio</Link>
            <ChevronRight size={14} />
            <span className="text-white">Tienda de Suministros</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-white">Catálogo Agrícola</h1>
          <p className="text-green-100 max-w-xl">Entregamos en Riobamba, Guano, Chambo y toda la provincia de Chimborazo.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        {/* Controls */}
        <div className="bg-white rounded-2xl shadow-xl shadow-green-900/5 p-6 border border-green-50 mb-12">
          <div className="flex flex-col lg:flex-row gap-6 justify-between items-center">
            {/* Search */}
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Buscar semillas, abonos, herramientas..." 
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Categories */}
            <div className="flex overflow-x-auto space-x-2 w-full lg:w-auto no-scrollbar pb-1 lg:pb-0">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                    category === cat 
                    ? "bg-green-600 text-white shadow-lg shadow-green-200" 
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse bg-gray-100 aspect-[4/5] rounded-3xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            <AnimatePresence>
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white rounded-3xl overflow-hidden border border-green-50/50 hover:shadow-2xl hover:shadow-green-900/10 transition-all group"
                >
                  <div className="relative aspect-square overflow-hidden bg-gray-50">
                    <img 
                      src={product.imageUrl} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-green-800">
                      Stock: {product.stock}
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-[10px] font-bold text-green-600 uppercase tracking-widest mb-1">{product.category}</p>
                    <h3 className="text-lg font-bold text-green-900 mb-2 truncate">{product.name}</h3>
                    <div className="flex items-center justify-between mt-6">
                      <div className="text-2xl font-black text-green-900">${product.price.toFixed(2)}</div>
                      <button 
                        onClick={() => addToCart(product)}
                        className="bg-green-100 text-green-700 p-3 rounded-2xl hover:bg-green-600 hover:text-white transition-all shadow-sm"
                      >
                        <ShoppingBag size={20} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}

const MOCK_PRODUCTS = [
  { id: '1', name: 'Fosfato Diamónico DAP', price: 54.50, category: 'Fertilizantes', stock: 120, imageUrl: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?q=80&w=400&h=400&fit=crop' },
  { id: '2', name: 'Papa Superchola Certificada', price: 18.00, category: 'Semillas', stock: 50, imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=400&h=400&fit=crop' },
  { id: '3', name: 'Mochila de Rociado 20L', price: 85.00, category: 'Herramientas', stock: 15, imageUrl: 'https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?q=80&w=400&h=400&fit=crop' },
  { id: '4', name: 'Bio-estimulante Foliar', price: 32.00, category: 'Fertilizantes', stock: 45, imageUrl: 'https://images.unsplash.com/photo-1585314295847-19e917d66f64?q=80&w=400&h=400&fit=crop' },
  { id: '5', name: 'Sistema de Goteo Andean', price: 450.00, category: 'Riego', stock: 5, imageUrl: 'https://images.unsplash.com/photo-1599385623696-6e82c5897f26?q=80&w=400&h=400&fit=crop' },
  { id: '6', name: 'Semilla de Quinoa Real', price: 15.00, category: 'Semillas', stock: 200, imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=400&h=400&fit=crop' },
  { id: '7', name: 'Motoguadaña Husky 545', price: 680.00, category: 'Herramientas', stock: 8, imageUrl: 'https://images.unsplash.com/photo-1621905252507-b354bcadcabc?q=80&w=400&h=400&fit=crop' },
  { id: '8', name: 'Cal Agrícola (Saco 50kg)', price: 8.50, category: 'Fertilizantes', stock: 300, imageUrl: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=400&h=400&fit=crop' },
];
