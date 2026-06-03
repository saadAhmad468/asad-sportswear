import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/format'
import Button from '../ui/Button'
import ProductImage from '../ui/ProductImage'

export default function CartDrawer({ isOpen, onClose }) {
  const { items, removeFromCart, updateQuantity, cartTotal } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/80 z-[80]" onClick={onClose} />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0A0A0A] border-l border-[rgba(201,168,76,0.2)] z-[85] flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-[rgba(201,168,76,0.15)]">
              <h2 className="font-display text-2xl font-bold uppercase flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#C9A84C]" /> Cart ({items.length})
              </h2>
              <button onClick={onClose} className="p-2 hover:text-[#C9A84C] min-h-[44px]"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-[#888888] font-body">Your cart is empty</p>
                  <Link to="/shop" onClick={onClose} className="btn-primary mt-6 inline-flex">Shop Now</Link>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.cartId} className="flex gap-4 pb-4 border-b border-[rgba(201,168,76,0.1)]">
                    <div className="w-20 shrink-0"><ProductImage src={item.image} alt={item.title} aspectClass="aspect-square" /></div>
                    <div className="flex-1 min-w-0">
                      <p className="font-body text-sm truncate">{item.title}</p>
                      <p className="text-[#C9A84C] font-medium mt-1">{formatPrice(item.price)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button onClick={() => updateQuantity(item.cartId, item.quantity - 1)} className="w-8 h-8 border border-[rgba(201,168,76,0.2)] flex items-center justify-center hover:border-[#C9A84C] rounded-[2px]"><Minus className="w-3 h-3" /></button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.cartId, item.quantity + 1)} className="w-8 h-8 border border-[rgba(201,168,76,0.2)] flex items-center justify-center hover:border-[#C9A84C] rounded-[2px]"><Plus className="w-3 h-3" /></button>
                        <button onClick={() => removeFromCart(item.cartId)} className="text-[#888888] text-xs ml-auto hover:text-[#C9A84C]">Remove</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {items.length > 0 && (
              <div className="p-6 border-t border-[rgba(201,168,76,0.15)] space-y-3">
                <div className="flex justify-between font-body"><span className="text-[#888888]">Subtotal</span><span className="font-medium">{formatPrice(cartTotal)}</span></div>
                <Link to="/cart" onClick={onClose} className="btn-secondary w-full text-center block">View Cart</Link>
                <Link to="/checkout" onClick={onClose}><Button className="w-full">Checkout</Button></Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
