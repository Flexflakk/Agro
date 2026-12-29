import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { 
  CreditCard, Truck, ShieldCheck, MapPin, 
  ChevronRight, Trash2, Plus, Minus, CheckCircle2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';

export function Checkout() {
  const { cart, total, updateQuantity, removeFromCart, clearCart } = useCart();
  const { user, profile, signIn } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [finished, setFinished] = useState(false);
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    if (!user) return;
    setLoading(true);
    try {
      await addDoc(collection(db, "orders"), {
        userId: user.uid,
        items: cart,
        total: total,
        status: 'pending',
        createdAt: serverTimestamp(),
        address: 'Sector San Gerardo, Riobamba' // Mock address from profile later
      });
      clearCart();
      setFinished(true);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (finished) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-[#fcfcfa] px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white p-12 rounded-[40px] shadow-2xl border border-green-50 text-center"
        >
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-black text-green-900 mb-4">¡Pedido Realizado!</h2>
          <p className="text-gray-500 mb-10 leading-relaxed">
            Hemos recibido tu pedido. Pronto nos pondremos en contacto para coordinar la entrega en tu finca.
          </p>
          <div className="space-y-3">
             <button onClick={() => navigate('/dashboard')} className="w-full bg-green-600 text-white font-black py-4 rounded-2xl hover:bg-green-700 transition-all">Seguir mi Pedido</button>
             <button onClick={() => navigate('/shop')} className="w-full text-green-700 font-bold py-4">Volver a la Tienda</button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#fcfcfa] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-2 text-sm font-bold text-gray-400 mb-12">
          <Link to="/shop" className="hover:text-green-600">Tienda</Link>
          <ChevronRight size={14} />
          <span className={step >= 1 ? 'text-green-600' : ''}>Carrito</span>
          <ChevronRight size={14} />
          <span className={step >= 2 ? 'text-green-600' : ''}>Pago</span>
          <ChevronRight size={14} />
          <span>Confirmación</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-8">
            {step === 1 && (
              <div className="bg-white rounded-[40px] shadow-sm border border-green-50 overflow-hidden">
                <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                  <h2 className="text-2xl font-black text-green-900">Tu Carrito</h2>
                  <span className="text-sm font-bold text-green-600 uppercase tracking-widest">{cart.length} Productos</span>
                </div>
                
                {cart.length === 0 ? (
                  <div className="p-20 text-center">
                    <p className="text-gray-400 mb-8 font-medium">El carrito está vacío</p>
                    <Link to="/shop" className="bg-green-600 text-white px-8 py-4 rounded-xl font-bold uppercase text-xs tracking-widest shadow-xl shadow-green-200">Empezar a comprar</Link>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-50">
                    {cart.map((item) => (
                      <div key={item.id} className="p-8 flex items-center space-x-6">
                        <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 border border-gray-100">
                          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-grow">
                          <h3 className="text-lg font-bold text-green-900">{item.name}</h3>
                          <p className="text-2xl font-black text-green-700 mt-1">${item.price.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center space-x-4 bg-gray-50 px-4 py-2 rounded-xl">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-gray-400 hover:text-green-600 transition-colors"><Minus size={16} /></button>
                          <span className="font-black text-green-900 w-6 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-gray-400 hover:text-green-600 transition-colors"><Plus size={16} /></button>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 p-2"><Trash2 size={20} /></button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {step === 2 && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
              >
                {/* Delivery */}
                <div className="bg-white p-8 rounded-[40px] shadow-sm border border-green-50">
                  <h3 className="text-xl font-black text-green-900 mb-6 flex items-center space-x-3">
                    <Truck size={24} className="text-green-600" />
                    <span>Opciones de Entrega</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <DeliveryOption active title="Entrega en Finca" description="Válido para Riobamba y alrededores" price="Gratis" icon={<MapPin />} />
                    <DeliveryOption title="Retiro en Oficina" description="Sector San Gerardo" price="-$2.00" icon={<PackageIcon />} />
                  </div>
                </div>

                {/* Payment */}
                <div className="bg-white p-8 rounded-[40px] shadow-sm border border-green-50">
                  <h3 className="text-xl font-black text-green-900 mb-6 flex items-center space-x-3">
                    <CreditCard size={24} className="text-green-600" />
                    <span>Método de Pago</span>
                  </h3>
                  <div className="space-y-4">
                    <div className="p-6 border-2 border-green-500 bg-green-50/20 rounded-2xl flex items-center space-x-4">
                       <input type="radio" checked readOnly className="w-5 h-5 accent-green-600" />
                       <div className="flex-grow">
                         <p className="font-bold text-green-900">Pago contra entrega / Transferencia</p>
                         <p className="text-xs text-gray-500">Paga al recibir tus suministros en efectivo o vía transferencia bancaria.</p>
                       </div>
                    </div>
                    {/* Add Credit Card Mock if needed */}
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar - Order Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
            <div className="bg-white p-8 rounded-[40px] shadow-2xl shadow-green-900/10 border border-green-50">
              <h3 className="text-xl font-black text-green-900 mb-8">Resumen de Compra</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-400 font-bold text-xs uppercase tracking-widest">
                  <span>Subtotal</span>
                  <span className="text-gray-900">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400 font-bold text-xs uppercase tracking-widest">
                  <span>Envío</span>
                  <span className="text-green-600">Gratis</span>
                </div>
                <div className="flex justify-between border-t border-gray-100 pt-4">
                  <span className="text-lg font-bold text-green-900">Total</span>
                  <span className="text-3xl font-black text-green-900">${total.toFixed(2)}</span>
                </div>
              </div>

              {!user ? (
                <button 
                  onClick={signIn}
                  className="w-full bg-[#1A1A1A] text-white font-black py-4 rounded-2xl uppercase text-xs tracking-[0.2em] hover:bg-black transition-all mb-4"
                >
                  Iniciar Sesión para Pagar
                </button>
              ) : (
                <>
                  {step === 1 ? (
                    <button 
                      onClick={() => setStep(2)}
                      disabled={cart.length === 0}
                      className="w-full bg-green-600 text-white font-black py-4 rounded-2xl uppercase text-xs tracking-[0.2em] shadow-xl shadow-green-200 hover:bg-green-700 transition-all disabled:opacity-50"
                    >
                      Continuar al Pago
                    </button>
                  ) : (
                    <button 
                      onClick={handlePlaceOrder}
                      disabled={loading}
                      className="w-full bg-green-900 text-white font-black py-4 rounded-2xl uppercase text-xs tracking-[0.2em] hover:bg-black transition-all flex items-center justify-center space-x-3"
                    >
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Realizar Pedido</span>
                          <ShieldCheck size={18} />
                        </>
                      )}
                    </button>
                  )}
                  {step === 2 && (
                    <button onClick={() => setStep(1)} className="w-full mt-4 text-xs font-black uppercase text-gray-400 tracking-widest hover:text-green-600">Volver al Carrito</button>
                  )}
                </>
              )}

              <div className="mt-8 flex items-center justify-center space-x-3 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                 <ShieldCheck size={14} className="text-green-600" />
                 <span>Transacción 100% segura</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DeliveryOption({ title, description, price, icon, active = false }: { title: string; description: string; price: string; icon: React.ReactNode; active?: boolean }) {
  return (
    <div className={`p-6 border-2 rounded-2xl transition-all cursor-pointer ${active ? 'border-green-600 bg-green-50/20' : 'border-gray-50 hover:border-green-200'}`}>
      <div className="text-green-600 mb-4">{icon}</div>
      <h4 className="font-bold text-green-900 text-sm mb-1">{title}</h4>
      <p className="text-[10px] text-gray-500 mb-4">{description}</p>
      <div className="text-sm font-black text-green-900">{price}</div>
    </div>
  );
}

function PackageIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </svg>
  );
}
