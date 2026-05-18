import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/format'
import Button from '../ui/Button'

export default function CartDrawer({ isOpen, onClose }) {
  const { items, removeFromCart, updateQuantity, cartTotal } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-[80] backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0a0a0a] border-l border-white/10 z-[85] flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="font-display text-2xl uppercase tracking-wide flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#e10600]" />
                Cart ({items.length})
              </h2>
              <button onClick={onClose} className="p-2 hover:text-[#e10600] transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-16">
                  <ShoppingBag className="w-16 h-16 text-white/20 mx-auto mb-4" />
                  <p className="text-white/50">Your cart is empty</p>
                  <Link to="/shop" onClick={onClose} className="btn-primary mt-6 inline-flex">
                    Shop Now
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.cartId} className="flex gap-4 pb-4 border-b border-white/5">
                    <img src={item.image} alt={item.title} className="w-20 h-24 object-cover bg-[#141414]" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium truncate">{item.title}</h3>
                      <p className="text-white/40 text-xs mt-1">
                        {item.size} / {item.color}
                      </p>
                      <p className="text-[#e10600] font-semibold mt-1">{formatPrice(item.price)}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                          className="w-7 h-7 border border-white/20 flex items-center justify-center hover:border-[#e10600]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                          className="w-7 h-7 border border-white/20 flex items-center justify-center hover:border-[#e10600]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => removeFromCart(item.cartId)}
                          className="text-white/40 text-xs hover:text-[#e10600] ml-auto"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-white/10 space-y-4">
                <div className="flex justify-between text-lg">
                  <span className="text-white/60">Subtotal</span>
                  <span className="font-bold">{formatPrice(cartTotal)}</span>
                </div>
                <Link to="/cart" onClick={onClose} className="btn-outline w-full text-center block">
                  View Cart
                </Link>
                <Link to="/checkout" onClick={onClose}>
                  <Button className="w-full">Checkout</Button>
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
