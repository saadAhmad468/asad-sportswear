import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export default function Modal({ isOpen, onClose, children, title, size = 'lg' }) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const sizes = { sm: 'max-w-md', md: 'max-w-lg', lg: 'max-w-4xl', xl: 'max-w-6xl' }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/85" onClick={onClose} />
          <motion.div initial={{ scale: 0.95, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 16 }} className={`relative w-full ${sizes[size]} card-premium max-h-[90vh] overflow-y-auto`}>
            <div className="flex justify-between p-4 border-b border-[rgba(201,168,76,0.15)] sticky top-0 bg-[#141414] z-10">
              {title && <h2 className="font-display text-2xl font-bold uppercase">{title}</h2>}
              <button onClick={onClose} className="ml-auto p-2 hover:text-[#C9A84C] min-h-[44px]"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
