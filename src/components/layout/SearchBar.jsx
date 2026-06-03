import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function SearchBar({ isOpen, onClose }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/shop?search=${encodeURIComponent(query.trim())}`)
      setQuery('')
      onClose()
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="absolute top-full left-0 right-0 border-t border-[rgba(201,168,76,0.2)] p-4"
          style={{ background: 'rgba(10,10,10,0.98)', backdropFilter: 'blur(12px)' }}
        >
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#888888]" />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search kits, jerseys..." className="input-field pl-12 min-h-[44px]" autoFocus />
            </div>
            <button type="button" onClick={onClose} className="p-3 min-h-[44px] border border-[rgba(201,168,76,0.2)] hover:border-[#C9A84C] flex items-center justify-center">
              <X className="w-5 h-5" />
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
