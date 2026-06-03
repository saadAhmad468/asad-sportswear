import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import SEO from '../components/ui/SEO'
import Breadcrumb from '../components/ui/Breadcrumb'
import Button from '../components/ui/Button'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'

export default function Checkout() {
  const { items, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()
  const shipping = cartTotal > 5000 ? 0 : 299
  const total = cartTotal + shipping

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: '',
    payment: 'cod',
  })

  if (items.length === 0) {
    return (
      <div className="pt-32 text-center py-20">
        <p className="text-white/50 mb-6">Your cart is empty</p>
        <Link to="/shop" className="btn-primary inline-flex">Shop Now</Link>
      </div>
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const orderId = `AUREX-${Date.now()}`
    sessionStorage.setItem('aurex_last_order', orderId)
    clearCart()
    navigate(`/order-success?order=${orderId}`)
  }

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SEO title="Checkout" />
      <Breadcrumb items={[{ label: 'Cart', href: '/cart' }, { label: 'Checkout' }]} />
      <h1 className="section-title mb-10">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="glass p-6 space-y-4">
            <h2 className="font-display text-xl uppercase">Shipping Details</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <input required placeholder="First Name" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className="input-field" />
              <input required placeholder="Last Name" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className="input-field" />
            </div>
            <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" />
            <input required placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" />
            <input required placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="input-field" />
            <div className="grid sm:grid-cols-2 gap-4">
              <input required placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="input-field" />
              <input required placeholder="ZIP Code" value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} className="input-field" />
            </div>
          </div>

          <div className="glass p-6 space-y-4">
            <h2 className="font-display text-xl uppercase">Payment Method</h2>
            {[
              { id: 'cod', label: 'Cash on Delivery' },
              { id: 'card', label: 'Credit / Debit Card (Demo)' },
              { id: 'bank', label: 'Bank Transfer' },
            ].map((method) => (
              <label key={method.id} className={`flex items-center gap-3 p-4 border cursor-pointer transition-colors ${form.payment === method.id ? 'border-[#C9A84C] bg-[#C9A84C]/5' : 'border-white/10 hover:border-white/30'}`}>
                <input type="radio" name="payment" value={method.id} checked={form.payment === method.id} onChange={(e) => setForm({ ...form, payment: e.target.value })} className="accent-[#C9A84C]" />
                {method.label}
              </label>
            ))}
          </div>
        </div>

        <div className="glass p-6 h-fit sticky top-28 space-y-4">
          <h2 className="font-display text-xl uppercase">Order Summary</h2>
          {items.map((item) => (
            <div key={item.cartId} className="flex gap-3 text-sm">
              <img src={item.image} alt="" className="w-12 h-14 object-cover" />
              <div className="flex-1 min-w-0">
                <p className="truncate">{item.title}</p>
                <p className="text-white/40">Qty: {item.quantity}</p>
              </div>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="border-t border-white/10 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-white/60"><span>Subtotal</span><span>{formatPrice(cartTotal)}</span></div>
            <div className="flex justify-between text-white/60"><span>Shipping</span><span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span></div>
            <div className="flex justify-between font-bold text-lg pt-2"><span>Total</span><span>{formatPrice(total)}</span></div>
          </div>
          <Button type="submit" className="w-full">Place Order</Button>
        </div>
      </form>
    </div>
  )
}
