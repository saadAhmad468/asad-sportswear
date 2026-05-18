import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SEO from '../components/ui/SEO'
import Button from '../components/ui/Button'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    login(email, password)
    addToast('Welcome back!')
    navigate('/profile')
  }

  return (
    <div className="min-h-screen pt-28 pb-20 flex items-center justify-center px-4">
      <SEO title="Login" />
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="font-display text-5xl uppercase tracking-wide">Login</h1>
          <p className="text-white/50 mt-2">Welcome back to ASAD SPORTSWEAR</p>
        </div>
        <form onSubmit={handleSubmit} className="glass p-8 space-y-5">
          <input type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" />
          <input type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} className="input-field" />
          <div className="flex justify-between text-sm">
            <label className="flex items-center gap-2 text-white/50">
              <input type="checkbox" className="accent-[#e10600]" /> Remember me
            </label>
            <a href="#" className="text-[#e10600] hover:underline">Forgot password?</a>
          </div>
          <Button type="submit" className="w-full">Sign In</Button>
          <p className="text-center text-white/50 text-sm">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="text-[#e10600] hover:underline">Sign up</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
