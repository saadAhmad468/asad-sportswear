import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { User, Package, MapPin, LogOut, Edit2 } from 'lucide-react'
import SEO from '../components/ui/SEO'
import Breadcrumb from '../components/ui/Breadcrumb'
import Button from '../components/ui/Button'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const mockOrders = [
  { id: 'AUREX-2025-001', date: '2025-05-10', total: 12499, status: 'Delivered', items: 2 },
  { id: 'AUREX-2025-002', date: '2025-04-22', total: 5499, status: 'Shipped', items: 1 },
]

export default function Profile() {
  const { user, isAuthenticated, logout, updateProfile } = useAuth()
  const { addToast } = useToast()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', address: user?.address || '' })

  if (!isAuthenticated) return <Navigate to="/login" replace />

  const handleSave = () => {
    updateProfile(form)
    setEditing(false)
    addToast('Profile updated')
  }

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SEO title="My Profile" />
      <Breadcrumb items={[{ label: 'Profile' }]} />

      <div className="grid lg:grid-cols-4 gap-8 mt-8">
        <aside className="glass p-6 h-fit">
          <div className="text-center mb-6">
            <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-2 border-[#C9A84C]" />
            <h2 className="font-semibold text-lg">{user.name}</h2>
            <p className="text-white/40 text-sm">{user.email}</p>
            <p className="text-white/30 text-xs mt-1">Member since {user.memberSince}</p>
          </div>
          <nav className="space-y-2">
            {[
              { icon: User, label: 'Account Details', active: true },
              { icon: Package, label: 'Orders', active: false },
              { icon: MapPin, label: 'Addresses', active: false },
            ].map(({ icon: Icon, label }) => (
              <button key={label} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors">
                <Icon className="w-4 h-4" /> {label}
              </button>
            ))}
            <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-colors mt-4">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </nav>
        </aside>

        <div className="lg:col-span-3 space-y-8">
          <div className="glass p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-2xl uppercase">Account Details</h3>
              <button onClick={() => (editing ? handleSave() : setEditing(true))} className="flex items-center gap-2 text-sm text-[#C9A84C]">
                <Edit2 className="w-4 h-4" /> {editing ? 'Save' : 'Edit'}
              </button>
            </div>
            {editing ? (
              <div className="space-y-4 max-w-md">
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" placeholder="Phone" />
                <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="input-field" placeholder="Address" />
              </div>
            ) : (
              <dl className="space-y-3 text-sm">
                <div><dt className="text-white/40">Name</dt><dd>{user.name}</dd></div>
                <div><dt className="text-white/40">Email</dt><dd>{user.email}</dd></div>
                <div><dt className="text-white/40">Phone</dt><dd>{user.phone || '—'}</dd></div>
                <div><dt className="text-white/40">Address</dt><dd>{user.address || '—'}</dd></div>
              </dl>
            )}
          </div>

          <div className="glass p-6">
            <h3 className="font-display text-2xl uppercase mb-6">Recent Orders</h3>
            <div className="space-y-4">
              {mockOrders.map((order) => (
                <div key={order.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-white/10">
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-white/40 text-sm">{order.date} · {order.items} items</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-xs uppercase tracking-wider px-3 py-1 ${order.status === 'Delivered' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                      {order.status}
                    </span>
                    <span className="font-semibold">PKR {order.total.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link to="/shop"><Button>Continue Shopping</Button></Link>
        </div>
      </div>
    </div>
  )
}
