import { Link } from 'react-router-dom'
import { Plus, Minus, Trash2, ShoppingBag } from 'lucide-react'
import SEO from '../components/ui/SEO'
import Breadcrumb from '../components/ui/Breadcrumb'
import Button from '../components/ui/Button'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'

export default function Cart() {
  const { items, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart()
  const shipping = cartTotal > 5000 ? 0 : 299
  const total = cartTotal + shipping

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SEO title="Shopping Cart" />
      <Breadcrumb items={[{ label: 'Cart' }]} />
      <h1 className="section-title mb-10">Your Cart</h1>

      {items.length === 0 ? (
        <div className="text-center py-20 glass">
          <ShoppingBag className="w-20 h-20 text-white/20 mx-auto mb-6" />
          <p className="text-white/50 text-lg mb-6">Your cart is empty</p>
          <Link to="/shop"><Button>Start Shopping</Button></Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.cartId} className="glass p-4 flex gap-4">
                <img src={item.image} alt={item.title} className="w-24 h-28 object-cover bg-[#141414]" />
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${item.id}`} className="font-medium hover:text-[#C9A84C] transition-colors">
                    {item.title}
                  </Link>
                  <p className="text-white/40 text-sm mt-1">{item.size} / {item.color}</p>
                  <p className="text-[#C9A84C] font-semibold mt-2">{formatPrice(item.price)}</p>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-3">
                      <button onClick={() => updateQuantity(item.cartId, item.quantity - 1)} className="w-8 h-8 border border-white/20 flex items-center justify-center hover:border-[#C9A84C]">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.cartId, item.quantity + 1)} className="w-8 h-8 border border-white/20 flex items-center justify-center hover:border-[#C9A84C]">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button onClick={() => removeFromCart(item.cartId)} className="text-white/40 hover:text-[#C9A84C]">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <p className="font-semibold hidden sm:block">{formatPrice(item.price * item.quantity)}</p>
              </div>
            ))}
            <button onClick={clearCart} className="text-white/40 text-sm hover:text-[#C9A84C]">Clear Cart</button>
          </div>

          <div className="glass p-6 h-fit sticky top-28 space-y-4">
            <h2 className="font-display text-2xl uppercase">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-white/60">
                <span>Subtotal</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
              </div>
              {cartTotal < 5000 && (
                <p className="text-[#C9A84C] text-xs">Add {formatPrice(5000 - cartTotal)} more for free shipping</p>
              )}
            </div>
            <div className="border-t border-white/10 pt-4 flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <Link to="/checkout"><Button className="w-full">Proceed to Checkout</Button></Link>
            <Link to="/shop" className="block text-center text-white/50 text-sm hover:text-[#C9A84C]">Continue Shopping</Link>
          </div>
        </div>
      )}
    </div>
  )
}
