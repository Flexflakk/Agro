import { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, updateDoc, doc, deleteDoc, query, orderBy } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie
} from 'recharts';
import { 
  Package, DollarSign, TrendingUp, AlertTriangle, Search, Plus, 
  Edit2, Trash2, CheckCircle, Clock, Calendar, Bell, SlidersHorizontal, ArrowUpDown, Truck
} from 'lucide-react';
import { motion } from 'motion/react';

export function InventorySystem() {
  const { profile } = useAuth();
  const [products, setProducts] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'inventory' | 'billing' | 'tasks'>('inventory');

  useEffect(() => {
    if (profile?.role !== 'admin') return;
    
    const fetchData = async () => {
      try {
        const prodSnap = await getDocs(collection(db, "products"));
        setProducts(prodSnap.docs.map(d => ({ id: d.id, ...d.data() })));
        
        const taskSnap = await getDocs(query(collection(db, "tasks"), orderBy("dueDate", "asc")));
        setTasks(taskSnap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch (error) {
        console.error(error);
        // Fallback or handle
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [profile]);

  if (profile?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="text-center bg-white p-12 rounded-3xl shadow-xl max-w-md border border-red-100">
          <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <LockIcon size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Acceso Denegado</h2>
          <p className="text-gray-600 mb-8">Esta sección es exclusiva para personal administrativo de AgroRiobamba.</p>
          <button className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold">Volver al Inicio</button>
        </div>
      </div>
    );
  }

  const chartData = products.map(p => ({ name: p.name.substring(0, 10), stock: p.stock }));
  const lowStock = products.filter(p => p.stock < 10);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar (Desktop) */}
      <aside className="w-64 bg-white border-r border-gray-100 hidden lg:flex flex-col h-screen fixed top-20">
        <div className="p-6 space-y-2 flex-grow">
          <SidebarBtn active={activeTab === 'inventory'} onClick={() => setActiveTab('inventory')} icon={<Package size={20} />} label="Inventario" />
          <SidebarBtn active={activeTab === 'billing'} onClick={() => setActiveTab('billing')} icon={<DollarSign size={20} />} label="Facturación" />
          <SidebarBtn active={activeTab === 'tasks'} onClick={() => setActiveTab('tasks')} icon={<Bell size={20} />} label="Tareas & Citas" />
        </div>
        <div className="p-6 border-t border-gray-50">
           <div className="bg-green-50 p-4 rounded-xl">
             <p className="text-xs font-bold text-green-800 mb-1 tracking-wider uppercase">Estado del Sistema</p>
             <div className="flex items-center space-x-2 text-[10px] text-green-700">
               <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
               <span>Sincronizado con Riobamba-Central</span>
             </div>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow lg:ml-64 p-8 pt-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 space-y-4 md:space-y-0">
            <div>
              <h1 className="text-3xl font-black text-gray-900 tracking-tight">Panel Administrativo</h1>
              <p className="text-gray-500 font-medium">Control centralizado de AgroRiobamba</p>
            </div>
            <div className="flex space-x-3">
               <button className="bg-white border border-gray-100 text-gray-700 px-4 py-2.5 rounded-xl font-bold text-sm shadow-sm flex items-center space-x-2 hover:bg-gray-50 transition-all">
                 <Search size={18} />
                 <span>Exportar Reporte</span>
               </button>
               <button className="bg-green-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-green-200 flex items-center space-x-2 hover:bg-green-700 transition-all">
                 <Plus size={18} />
                 <span>Nuevo Item</span>
               </button>
            </div>
          </div>

          {activeTab === 'inventory' && (
            <div className="space-y-8">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard icon={<Package className="text-blue-600" />} label="Total Productos" value={products.length.toString()} trend="+3 esta semana" color="blue" />
                <StatCard icon={<TrendingUp className="text-green-600" />} label="Valor Inventario" value={`$${products.reduce((acc, p) => acc + (p.price * p.stock), 0).toLocaleString()}`} trend="+12.4% vs mes anterior" color="green" />
                <StatCard icon={<AlertTriangle className="text-orange-600" />} label="Bajo Stock" value={lowStock.length.toString()} trend="Requiere atención inmediata" color="orange" secondary />
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-6">Niveles de Existencias</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                        <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} fontSize={10} />
                        <Tooltip 
                           contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                           cursor={{ fill: '#F3F4F6' }}
                        />
                        <Bar dataKey="stock" radius={[4, 4, 0, 0]}>
                           {chartData.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={entry.stock < 10 ? '#F97316' : '#10B981'} />
                           ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                  <h3 className="text-lg font-bold text-gray-900 mb-6 flex justify-between items-center">
                    Alertas de Stock
                    <span className="text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full">{lowStock.length} items</span>
                  </h3>
                  <div className="space-y-4 max-h-[250px] overflow-y-auto pr-2 no-scrollbar">
                    {lowStock.map(p => (
                      <div key={p.id} className="flex items-center justify-between p-3 bg-orange-50/50 rounded-xl border border-orange-100/50">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600">
                            <Package size={20} />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-gray-900">{p.name}</p>
                            <p className="text-[10px] text-orange-600 font-medium">{p.stock} unidades restantes</p>
                          </div>
                        </div>
                        <button className="text-green-600 hover:text-green-700 transition-colors">
                          <ArrowRightIcon size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Table */}
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                  <h3 className="font-bold text-gray-900">Listado Maestro de Productos</h3>
                  <div className="flex space-x-2">
                    <button className="p-2 text-gray-400 hover:text-gray-600"><SlidersHorizontal size={18} /></button>
                    <button className="p-2 text-gray-400 hover:text-gray-600"><ArrowUpDown size={18} /></button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-[10px] uppercase tracking-widest text-gray-400 font-black border-b border-gray-50">
                        <th className="px-6 py-4">Producto</th>
                        <th className="px-6 py-4">Categoría</th>
                        <th className="px-6 py-4">Precio</th>
                        <th className="px-6 py-4">Existencias</th>
                        <th className="px-6 py-4">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {products.map(p => (
                        <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-6 py-5">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                                <img src={p.imageUrl} alt="" className="w-full h-full object-cover" />
                              </div>
                              <span className="text-sm font-bold text-gray-900">{p.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full font-medium">{p.category}</span>
                          </td>
                          <td className="px-6 py-5 text-sm font-black text-gray-900">${p.price.toFixed(2)}</td>
                          <td className="px-6 py-5">
                            <div className="flex items-center space-x-2">
                              <span className={`text-sm font-black ${p.stock < 10 ? 'text-orange-600' : 'text-green-600'}`}>
                                {p.stock}
                              </span>
                              <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden hidden sm:block">
                                <div 
                                  className={`h-full rounded-full ${p.stock < 10 ? 'bg-orange-500' : 'bg-green-500'}`} 
                                  style={{ width: `${Math.min(100, (p.stock / 50) * 100)}%` }}
                                />
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <div className="flex space-x-2">
                              <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={16} /></button>
                              <button className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tasks' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-xl font-bold text-gray-900">Agenda de Citas & Tareas</h3>
                    <button className="bg-green-600/10 text-green-700 px-4 py-2 rounded-xl text-xs font-black flex items-center space-x-2">
                      <Calendar size={14} />
                      <span>Cambiar Vista</span>
                    </button>
                  </div>
                  <div className="space-y-4">
                    {tasks.map(t => (
                      <div key={t.id} className="flex items-start space-x-4 p-5 border border-gray-50 rounded-2xl hover:border-green-100 hover:bg-green-50/10 transition-all cursor-pointer">
                        <div className={`mt-1 h-5 w-5 rounded-full border-2 flex items-center justify-center ${t.status === 'completed' ? 'bg-green-500 border-green-500' : 'border-gray-200'}`}>
                          {t.status === 'completed' && <CheckCircle size={14} className="text-white" />}
                        </div>
                        <div className="flex-grow">
                          <h4 className={`font-bold ${t.status === 'completed' ? 'text-gray-400 line-through' : 'text-gray-900'}`}>{t.title}</h4>
                          <p className="text-xs text-gray-500 mt-1">{t.description}</p>
                          <div className="flex items-center space-x-4 mt-3">
                            <span className="flex items-center space-x-1 text-[10px] font-black uppercase text-orange-600">
                              <Clock size={12} />
                              <span>{new Date(t.dueDate).toLocaleDateString()}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                 <div className="bg-green-900 rounded-3xl p-8 text-white">
                   <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
                     <Bell size={18} className="text-green-400" />
                     <span>Notificaciones</span>
                   </h3>
                   <div className="space-y-6">
                     <NotificationItem icon={<Package className="text-orange-400" />} title="Reposición Urgente" detail="Sacos de DAP agotándose en bodega principal." />
                     <NotificationItem icon={<DollarSign className="text-blue-400" />} title="Nueva Factura" detail="Pago recibido de Cooperativa San Gerardo." />
                     <NotificationItem icon={<Truck className="text-purple-400" />} title="Ruta de Entrega" detail="Camión 1 saliendo hacia Chambo (09:00 AM)." />
                   </div>
                 </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function SidebarBtn({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${
        active 
        ? "bg-green-600 text-white shadow-lg shadow-green-200" 
        : "text-gray-500 hover:bg-gray-50 hover:text-green-600"
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function StatCard({ icon, label, value, trend, color, secondary }: { icon: React.ReactNode; label: string; value: string; trend: string; color: string; secondary?: boolean }) {
  return (
    <div className={`bg-white p-6 rounded-3xl border border-gray-100 shadow-sm ${secondary ? 'border-orange-100 bg-orange-50/10' : ''}`}>
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2.5 rounded-xl bg-${color}-50`}>
          {icon}
        </div>
        <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</div>
      </div>
      <div className="text-3xl font-black text-gray-900 mb-1">{value}</div>
      <div className={`text-[10px] font-bold ${secondary ? 'text-orange-600' : 'text-green-600'}`}>{trend}</div>
    </div>
  );
}

function NotificationItem({ icon, title, detail }: { icon: React.ReactNode; title: string; detail: string }) {
  return (
    <div className="flex space-x-3">
      <div className="mt-1">{icon}</div>
      <div>
        <p className="text-sm font-bold">{title}</p>
        <p className="text-[10px] text-green-300/70">{detail}</p>
      </div>
    </div>
  );
}

function LockIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function ArrowRightIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
