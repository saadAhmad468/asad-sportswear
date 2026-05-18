import { createContext, useContext, useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle, XCircle, Info, X } from 'lucide-react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3500)
  }, [])

  const removeToast = (id) => setToasts((prev) => prev.filter((t) => t.id !== id))

  const icons = {
    success: CheckCircle,
    error: XCircle,
    info: Info,
  }

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <motion.div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 max-w-sm">
        <AnimatePresence>
          {toasts.map((toast) => {
            const Icon = icons[toast.type] || Info
            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, x: 80, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 80, scale: 0.9 }}
                className="glass flex items-center gap-3 px-4 py-3 shadow-2xl"
              >
                <Icon
                  className={`w-5 h-5 shrink-0 ${
                    toast.type === 'success'
                      ? 'text-green-400'
                      : toast.type === 'error'
                        ? 'text-red-400'
                        : 'text-blue-400'
                  }`}
                />
                <p className="text-sm text-white/90 flex-1">{toast.message}</p>
                <button onClick={() => removeToast(toast.id)} className="text-white/40 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>
    </ToastContext.Provider>
  )
}

export const useToast = () => {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
