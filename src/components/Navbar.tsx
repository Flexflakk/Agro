import { Link } from 'react-router-dom';
import { ShoppingCart, User, Sprout, Menu, X, LogOut, Bell } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { user, profile, signIn, loginWithCredentials, logOut } = useAuth();
  const { cart } = useCart();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleManualLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await loginWithCredentials(username, password);
    if (success) {
      setShowLoginModal(false);
      setUsername('');
      setPassword('');
    } else {
      setError('Credenciales incorrectas');
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-green-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ... (existing h-20 items-center block) */}
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center text-white">
              <Sprout size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-green-900">AgroRiobamba</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink to="/">Inicio</NavLink>
            <NavLink to="/shop">Tienda</NavLink>
            <NavLink to="/blog">Blog</NavLink>
            <NavLink to="/contact">Contacto</NavLink>
            {profile?.role === 'admin' && (
              <NavLink to="/inventory" className="text-green-600 font-semibold">Inventario</NavLink>
            )}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/checkout" className="relative p-2 text-gray-600 hover:text-green-600 transition-colors">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-green-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to="/dashboard" className="p-2 text-gray-600 hover:text-green-600 transition-colors">
                  <User size={22} />
                </Link>
                <button onClick={logOut} className="text-sm font-medium text-red-500 hover:text-red-600 flex items-center space-x-1">
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setShowLoginModal(true)}
                className="bg-green-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-green-700 transition-all shadow-lg shadow-green-200"
              >
                Iniciar Sesión
              </button>
            )}
          </div>
          {/* ... (mobile menu button same as before) */}
          <div className="md:hidden flex items-center space-x-4">
             <Link to="/checkout" className="relative p-2">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-green-600 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Login Modal */}
      <AnimatePresence>
        {showLoginModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setShowLoginModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-md rounded-[32px] p-10 shadow-2xl overflow-hidden"
            >
              <button onClick={() => setShowLoginModal(false)} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
              
              <h2 className="text-3xl font-black text-green-900 mb-2">Bienvenido</h2>
              <p className="text-gray-500 mb-8 font-medium">Elige tu forma de acceso a AgroRiobamba.</p>
              
              <button 
                onClick={() => { signIn(); setShowLoginModal(false); }}
                className="w-full flex items-center justify-center space-x-3 border-2 border-gray-100 py-4 rounded-2xl font-bold text-gray-700 hover:bg-gray-50 transition-all mb-8"
              >
                <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
                <span>Continuar con Google</span>
              </button>

              <div className="relative mb-8">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
                <div className="relative flex justify-center text-xs uppercase font-black tracking-widest text-gray-400 bg-white px-4">O acceso manual</div>
              </div>

              <form onSubmit={handleManualLogin} className="space-y-4">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 block">Usuario</label>
                  <input 
                    type="text" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none" 
                    placeholder="Ej: CC"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 block">Contraseña</label>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none" 
                    placeholder="••••••••"
                  />
                </div>
                {error && <p className="text-red-500 text-xs font-bold">{error}</p>}
                <button type="submit" className="w-full bg-green-600 text-white py-4 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-green-700 transition-all shadow-lg shadow-green-200">
                  Ingresar
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {/* Mobile Nav (existing) */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-green-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <MobileNavLink to="/" onClick={() => setIsOpen(false)}>Inicio</MobileNavLink>
              <MobileNavLink to="/shop" onClick={() => setIsOpen(false)}>Tienda</MobileNavLink>
              <MobileNavLink to="/blog" onClick={() => setIsOpen(false)}>Blog</MobileNavLink>
              <MobileNavLink to="/contact" onClick={() => setIsOpen(false)}>Contacto</MobileNavLink>
              {profile?.role === 'admin' && (
                <MobileNavLink to="/inventory" onClick={() => setIsOpen(false)}>Gestión de Inventario</MobileNavLink>
              )}
              {user ? (
                <>
                  <MobileNavLink to="/dashboard" onClick={() => setIsOpen(false)}>Mi Perfil</MobileNavLink>
                  <button onClick={() => { logOut(); setIsOpen(false); }} className="w-full text-left py-2 text-red-500 font-medium">Cerrar Sesión</button>
                </>
              ) : (
                <button onClick={() => { setShowLoginModal(true); setIsOpen(false); }} className="w-full bg-green-600 text-white py-3 rounded-lg font-bold">Iniciar Sesión</button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}


function NavLink({ to, children, className = '' }: { to: string; children: React.ReactNode; className?: string }) {
  return (
    <Link 
      to={to} 
      className={`text-sm font-medium text-gray-600 hover:text-green-600 transition-colors ${className}`}
    >
      {children}
    </Link>
  );
}

function MobileNavLink({ to, onClick, children }: { to: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <Link 
      to={to} 
      onClick={onClick}
      className="block py-2 text-lg font-medium text-gray-800 border-b border-gray-50"
    >
      {children}
    </Link>
  );
}
