import { useState, useEffect } from 'react';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { 
  User, Package, MapPin, Phone, Mail, 
  ChevronRight, Calendar, CreditCard, ExternalLink, Settings, Bell
} from 'lucide-react';
import { motion } from 'motion/react';

export function UserDashboard() {
  const { user, profile, logOut } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      try {
        const q = query(
          collection(db, "orders"), 
          where("userId", "==", user.uid),
          orderBy("createdAt", "desc")
        );
        const querySnapshot = await getDocs(q);
        setOrders(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user]);

  if (!user) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 uppercase tracking-widest font-black text-gray-400">
      Cargando perfil...
    </div>
  );

  return (
    <div className="bg-[#fcfcfa] min-h-screen pb-24">
      {/* Profile Header */}
      <section className="bg-green-600 pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
              <div className="w-32 h-32 bg-white rounded-full p-1 shadow-2xl">
                 <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}&background=random`} className="w-full h-full rounded-full object-cover" />
              </div>
              <div className="text-center md:text-left text-white">
                <h1 className="text-3xl font-black tracking-tight">{user.displayName}</h1>
                <p className="text-green-100 font-medium">{user.email}</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
                   <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/20">
                     Socio Nv. {orders.length > 5 ? 'Oro' : 'Plata'}
                   </div>
                   <div className="bg-white/10 backdrop-blur px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/20">
                     AgroRiobamba ID: {user.uid.substring(0, 8)}
                   </div>
                </div>
              </div>
           </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Recent Orders */}
          <div className="lg:col-span-2 space-y-8">
             <div className="bg-white rounded-[40px] shadow-sm border border-green-50 overflow-hidden">
                <div className="p-8 border-b border-gray-50 flex justify-between items-center">
                   <h2 className="text-2xl font-black text-green-900">Historial de Pedidos</h2>
                   <Package className="text-green-600" />
                </div>
                
                {loading ? (
                   <div className="p-20 text-center animate-pulse text-gray-400 font-bold">Buscando tus pedidos...</div>
                ) : orders.length === 0 ? (
                   <div className="p-20 text-center text-gray-400">
                     <p className="mb-6 font-bold">Aún no has realizado pedidos.</p>
                     <p className="text-xs">Tus compras de semillas y abonos aparecerán aquí.</p>
                   </div>
                ) : (
                  <div className="divide-y divide-gray-50">
                    {orders.map(order => (
                      <div key={order.id} className="p-8 hover:bg-gray-50/50 transition-all cursor-pointer">
                        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-3">
                               <span className="text-sm font-black text-green-800">Orden #{order.id.substring(0, 8)}</span>
                               <span className={`text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-wider ${
                                 order.status === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-600'
                               }`}>
                                 {order.status}
                               </span>
                            </div>
                            <div className="flex items-center space-x-3 text-xs text-gray-400 font-medium">
                               <Calendar size={14} />
                               <span>{order.createdAt?.toDate().toLocaleDateString()}</span>
                               <span className="text-gray-200">|</span>
                               <span>{order.items.length} productos</span>
                            </div>
                          </div>
                          <div className="text-2xl font-black text-green-900 md:text-right">
                             ${order.total.toFixed(2)}
                             <p className="text-[10px] text-gray-400 uppercase tracking-widest font-black flex items-center md:justify-end mt-1">
                               Seguimiento <ExternalLink size={10} className="ml-1" />
                             </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
             </div>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[40px] shadow-sm border border-green-50">
               <h3 className="text-xl font-black text-green-900 mb-8 flex items-center justify-between">
                 Detalles del Perfil
                 <Settings size={18} className="text-gray-400 cursor-pointer" />
               </h3>
               <div className="space-y-6">
                  <ProfileInfo icon={<MapPin size={18} />} label="Dirección de Finca" value={profile?.address || "No especificada"} />
                  <ProfileInfo icon={<Phone size={18} />} label="Teléfono" value={profile?.phone || "No especificado"} />
                  <ProfileInfo icon={<Mail size={18} />} label="Email Principal" value={user.email || ""} />
                  <ProfileInfo icon={<CreditCard size={18} />} label="Método de Pago" value="Contra Entrega" />
               </div>
               <button 
                  onClick={logOut}
                  className="w-full mt-12 bg-red-50 text-red-500 font-black py-4 rounded-2xl uppercase text-[10px] tracking-[0.2em] hover:bg-red-100 transition-all"
               >
                 Cerrar Sesión
               </button>
            </div>

            <div className="bg-green-900 text-white p-8 rounded-[40px] overflow-hidden relative group">
               <div className="relative z-10">
                 <h3 className="text-xl font-black mb-4 flex items-center space-x-2">
                   <Bell size={20} className="text-green-400" />
                   <span>Notificaciones</span>
                 </h3>
                 <div className="space-y-4">
                   <p className="text-sm text-green-100/60 leading-relaxed italic">"Tu pedido de DAP está en camino a Riobamba Sur."</p>
                   <p className="text-xs text-green-400 font-bold uppercase tracking-widest">Hace 2 horas</p>
                 </div>
               </div>
               <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Package size={100} />
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileInfo({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start space-x-4">
       <div className="mt-1 text-green-600">{icon}</div>
       <div>
         <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">{label}</p>
         <p className="font-bold text-green-900 text-sm">{value}</p>
       </div>
    </div>
  );
}
