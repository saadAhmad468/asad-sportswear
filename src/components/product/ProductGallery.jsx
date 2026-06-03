import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ProductImage from '../ui/ProductImage'

export default function ProductGallery({ images, title, category }) {
  const [active, setActive] = useState(0)
  const list = images?.length ? images : []

  if (!list.length) return <ProductImage src={null} alt={title} category={category} aspectClass="aspect-square" />

  return (
    <div className="space-y-4">
      <div className="relative aspect-square card-premium overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
            <ProductImage src={list[active]} alt={title} category={category} aspectClass="aspect-square h-full" className="h-full" />
          </motion.div>
        </AnimatePresence>
      </div>
      {list.length > 1 && (
        <div className="flex gap-3">
          {list.map((img, i) => (
            <button key={i} onClick={() => setActive(i)} className={`w-20 h-20 overflow-hidden rounded-[2px] border-2 ${active === i ? 'border-[#C9A84C]' : 'border-transparent opacity-60'}`}>
              <img src={img} alt="" className="w-full h-full object-cover bg-[#1a1a1a]" loading="lazy" onError={(e) => { e.target.style.display = 'none' }} />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
