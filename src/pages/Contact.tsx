import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from 'lucide-react';

export function Contact() {
  return (
    <div className="bg-[#fcfcfa] min-h-screen">
      {/* Contact Hero */}
      <section className="bg-green-600 text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-black mb-6">Estamos en el Corazón de Chimborazo</h1>
            <p className="text-green-100 text-lg md:text-xl">
              Visítanos en nuestra oficina principal en Riobamba o escríbenos directamente por WhatsApp.
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
           <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
              <path d="M50 0 L100 100 L0 100 Z" />
           </svg>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Cards */}
          <ContactCard 
            icon={<MapPin className="text-green-600" size={32} />}
            title="Nuestra Ubicación"
            detail="Sector San Gerardo, Panamericana Sur Km 1.5, Riobamba, Ecuador"
          />
          <ContactCard 
            icon={<Phone className="text-green-600" size={32} />}
            title="Llámanos"
            detail="+593 3 2940-123 / +593 9 8765-4321"
          />
          <ContactCard 
            icon={<Clock className="text-green-600" size={32} />}
            title="Horario de Atención"
            detail="Lun - Vie: 08:00 - 18:00 | Sáb: 08:00 - 13:00"
          />
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-5 gap-12 py-20">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white p-10 rounded-[40px] shadow-2xl shadow-green-900/5 border border-green-50">
              <h2 className="text-3xl font-black text-green-900 mb-8">Envíanos un Mensaje</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400">Nombre Completo</label>
                    <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-green-500 outline-none transition-all" placeholder="Juan Pérez" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-400">Correo Electrónico</label>
                    <input type="email" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-green-500 outline-none transition-all" placeholder="juan@ejemplo.com" />
                  </div>
                </div>
                <div className="space-y-2">
                   <label className="text-xs font-black uppercase tracking-widest text-gray-400">Asunto</label>
                   <select className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-green-500 outline-none transition-all appearance-none cursor-pointer">
                     <option>Consulta Técnica</option>
                     <option>Cotización de Productos</option>
                     <option>Soporte de Sistema de Inventario</option>
                     <option>Otro</option>
                   </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Mensaje</label>
                  <textarea rows={4} className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-green-500 outline-none transition-all resize-none" placeholder="¿Cómo podemos ayudarte?"></textarea>
                </div>
                <button className="w-full bg-green-600 text-white font-black py-4 rounded-2xl uppercase text-sm tracking-[0.2em] shadow-xl shadow-green-200 hover:bg-green-700 transition-all flex items-center justify-center space-x-3">
                  <span>Enviar Mensaje</span>
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>

          {/* Map & Social */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-[40px] overflow-hidden shadow-xl shadow-green-900/5 h-[400px] border border-green-50">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15951.35417436064!2d-78.654167!3d-1.670833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d3080ff4350171%3A0xc3f0b2f5d947f897!2sRiobamba%2C%20Ecuador!5e0!3m2!1ses-419!2sus!4v1714812345678!5m2!1ses-419!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            <div className="bg-green-50 p-8 rounded-[40px] border border-green-100">
               <h3 className="text-xl font-black text-green-900 mb-4 flex items-center space-x-2">
                 <MessageCircle size={24} className="text-green-600" />
                 <span>Canal Directo</span>
               </h3>
               <p className="text-sm text-gray-600 mb-6">¿Necesitas una respuesta inmediata? Escríbenos por WhatsApp para una asesoría personalizada.</p>
               <button className="w-full bg-[#25D366] text-white font-black py-4 rounded-2xl text-sm tracking-widest hover:brightness-105 transition-all shadow-lg shadow-green-200">
                 WHATSAPP EMPRESARIAL
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactCard({ icon, title, detail }: { icon: React.ReactNode; title: string, detail: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-8 rounded-[32px] shadow-sm border border-green-50 flex flex-col items-center text-center space-y-4"
    >
      <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center">
        {icon}
      </div>
      <h3 className="font-black text-green-900">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed px-4">{detail}</p>
    </motion.div>
  );
}
