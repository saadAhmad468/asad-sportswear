import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SEO from '../components/ui/SEO'
import Button from '../components/ui/Button'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const { signup } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) {
      addToast('Passwords do not match', 'error')
      return
    }
    signup(form)
    addToast('Account created successfully!')
    navigate('/profile')
  }

  return (
    <div className="min-h-screen pt-28 pb-20 flex items-center justify-center px-4">
      <SEO title="Sign Up" />
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="font-display text-5xl uppercase tracking-wide">Join Aurex</h1>
          <p className="text-white/50 mt-2">Create your athlete account</p>
        </div>
        <form onSubmit={handleSubmit} className="glass p-8 space-y-5">
          <input type="text" placeholder="Full Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
          <input type="email" placeholder="Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" />
          <input type="tel" placeholder="Phone (optional)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" />
          <input type="password" placeholder="Password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input-field" />
          <input type="password" placeholder="Confirm Password" required value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} className="input-field" />
          <Button type="submit" className="w-full">Create Account</Button>
          <p className="text-center text-white/50 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-[#C9A84C] hover:underline">Login</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
