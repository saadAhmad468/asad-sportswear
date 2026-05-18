import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send } from 'lucide-react'
import { useToast } from '../../context/ToastContext'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const { addToast } = useToast()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email.trim()) {
      addToast('Thanks for subscribing!', 'success')
      setEmail('')
    }
  }

  return (
    <section className="py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto glass p-10 md:p-16 text-center relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#e10600]/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <h2 className="section-title mb-4 relative">Stay In The Game</h2>
        <p className="text-white/50 mb-8 max-w-md mx-auto relative">
          Subscribe for exclusive drops, athlete stories, and 15% off your first order.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto relative">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="input-field flex-1"
          />
          <button type="submit" className="btn-primary whitespace-nowrap">
            Subscribe <Send className="w-4 h-4" />
          </button>
        </form>
      </motion.div>
    </section>
  )
}
