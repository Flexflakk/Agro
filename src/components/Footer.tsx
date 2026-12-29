import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Sprout } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1A2E1A] text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-white">
              <Sprout size={28} className="text-green-500" />
              <span className="text-2xl font-bold tracking-tight">AgroRiobamba</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Líderes en soluciones agrícolas para Riobamba y el centro del país. 
              Comprometidos con el desarrollo rural sostenible y el éxito de cada agricultor.
            </p>
            <div className="flex space-x-4">
              <SocialIcon icon={<Facebook size={20} />} />
              <SocialIcon icon={<Instagram size={20} />} />
              <SocialIcon icon={<Twitter size={20} />} />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-white font-semibold text-lg">Empresa</h3>
            <ul className="space-y-3 text-sm">
              <li><FooterLink to="/shop">Nuestros Productos</FooterLink></li>
              <li><FooterLink to="/blog">Blog & Consejos</FooterLink></li>
              <li><FooterLink to="/contact">Ubicación</FooterLink></li>
              <li><FooterLink to="/">Sobre Nosotros</FooterLink></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="text-white font-semibold text-lg">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm">
                <MapPin size={18} className="text-green-500 shrink-0" />
                <span>Sector San Gerardo, Panamericana Sur Km 5, Riobamba, Ecuador</span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Phone size={18} className="text-green-500" />
                <span>+593 3 2940-123</span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Mail size={18} className="text-green-500" />
                <span>hola@agroriobamba.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h3 className="text-white font-semibold text-lg">Boletín Agrícola</h3>
            <p className="text-xs text-gray-400">Recibe consejos técnicos y ofertas especiales directamente en tu correo.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Tu email" 
                className="bg-white/10 border-white/20 border-r-0 rounded-l-lg px-4 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-green-500"
              />
              <button className="bg-green-600 text-white px-4 py-2 rounded-r-lg font-semibold hover:bg-green-700 transition-colors">
                Unirse
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© 2024 AgroRiobamba Cía. Ltda. Todos los derechos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="#" className="hover:text-white">Política de Privacidad</Link>
            <Link to="#" className="hover:text-white">Términos de Servicio</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-green-600 hover:text-white transition-all">
      {icon}
    </a>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className="hover:text-green-500 transition-colors">
      {children}
    </Link>
  );
}
