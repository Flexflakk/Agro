import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, createContext, useContext } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error';
}

interface ToasterContextType {
  addToast: (message: string, type?: 'success' | 'error') => void;
}

const ToasterContext = createContext<ToasterContextType | undefined>(undefined);

export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (message: string, type: 'success' | 'error' = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  };

  return (
    <ToasterContext.Provider value={{ addToast }}>
      <div className="fixed bottom-8 right-8 z-[100] space-y-4 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={`
                pointer-events-auto p-4 rounded-2xl shadow-2xl border flex items-center space-x-4 min-w-[300px]
                ${toast.type === 'success' ? 'bg-white border-green-100 text-green-900' : 'bg-white border-red-100 text-red-900'}
              `}
            >
              <div className={toast.type === 'success' ? 'text-green-600' : 'text-red-600'}>
                {toast.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
              </div>
              <div className="flex-grow font-bold text-sm">{toast.message}</div>
              <button onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))} className="text-gray-400 hover:text-gray-600">
                <X size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToasterContext.Provider>
  );
}

export function useToaster() {
  const context = useContext(ToasterContext);
  if (context === undefined) {
    // Return a dummy to avoid crashes if used outside
    return { addToast: () => {} };
  }
  return context;
}
