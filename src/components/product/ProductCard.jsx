import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react'
import { formatPrice, calcDiscount } from '../../utils/format'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useToast } from '../../context/ToastContext'
import QuickViewModal from './QuickViewModal'

export default function ProductCard({ product, index = 0 }) {
  const [quickView, setQuickView] = useState(false)
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const { addToast } = useToast()
  const discount = calcDiscount(product.price, product.oldPrice)
  const wished = isInWishlist(product.id)

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product, {
      size: product.sizes[0],
      color: product.colors[0],
      quantity: 1,
    })
    addToast(`${product.title} added to cart`)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    toggleWishlist(product)
    addToast(wished ? 'Removed from wishlist' : 'Added to wishlist')
  }

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.05, duration: 0.5 }}
        className="group relative"
      >
        <Link to={`/product/${product.id}`} className="block">
          <div className="relative aspect-[3/4] overflow-hidden bg-[#141414] mb-4">
            <img
              src={product.images[0]}
              alt={product.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {discount > 0 && (
              <span className="absolute top-3 left-3 bg-[#e10600] text-white text-xs font-bold px-2 py-1 uppercase">
                -{discount}%
              </span>
            )}
            {product.tags.includes('new') && (
              <span className="absolute top-3 right-3 bg-white text-black text-xs font-bold px-2 py-1 uppercase">
                New
              </span>
            )}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
              <button
                onClick={handleAddToCart}
                className="w-11 h-11 bg-white text-black flex items-center justify-center hover:bg-[#e10600] hover:text-white transition-colors"
                aria-label="Add to cart"
              >
                <ShoppingBag className="w-5 h-5" />
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault()
                  setQuickView(true)
                }}
                className="w-11 h-11 bg-white/10 backdrop-blur text-white flex items-center justify-center hover:bg-[#e10600] transition-colors border border-white/20"
                aria-label="Quick view"
              >
                <Eye className="w-5 h-5" />
              </button>
              <button
                onClick={handleWishlist}
                className={`w-11 h-11 flex items-center justify-center transition-colors border ${
                  wished
                    ? 'bg-[#e10600] text-white border-[#e10600]'
                    : 'bg-white/10 backdrop-blur text-white border-white/20 hover:bg-[#e10600] hover:border-[#e10600]'
                }`}
                aria-label="Add to wishlist"
              >
                <Heart className={`w-5 h-5 ${wished ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-white/40 text-xs uppercase tracking-widest">{product.brand}</p>
            <h3 className="text-white font-medium group-hover:text-[#e10600] transition-colors line-clamp-1">
              {product.title}
            </h3>
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-[#e10600] text-[#e10600]" />
              <span className="text-white/60 text-sm">{product.rating}</span>
              <span className="text-white/30 text-sm">({product.reviews})</span>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <span className="text-white font-semibold">{formatPrice(product.price)}</span>
              {product.oldPrice && (
                <span className="text-white/40 text-sm line-through">{formatPrice(product.oldPrice)}</span>
              )}
            </div>
          </div>
        </Link>
      </motion.article>

      <QuickViewModal product={product} isOpen={quickView} onClose={() => setQuickView(false)} />
    </>
  )
}
