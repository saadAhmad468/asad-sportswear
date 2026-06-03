import { useState } from 'react'
import { Send } from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { useScrollReveal } from '../../hooks/useScrollReveal'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const { addToast } = useToast()
  const ref = useScrollReveal()

  return (
    <section ref={ref} className="py-20 px-4">
      <div className="reveal max-w-4xl mx-auto card-premium p-10 md:p-16 text-center">
        <div className="gold-rule mx-auto mb-6" />
        <h2 className="font-display text-4xl md:text-5xl font-bold uppercase text-white">Join The Squad</h2>
        <p className="font-body text-[#888888] mt-4 mb-8">Early access to drops and team order discounts.</p>
        <form onSubmit={(e) => { e.preventDefault(); addToast('Subscribed!'); setEmail('') }} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" required className="input-field flex-1 min-h-[44px]" />
          <button type="submit" className="btn-primary min-h-[44px] whitespace-nowrap">Subscribe <Send className="w-4 h-4 inline ml-1" /></button>
        </form>
      </div>
    </section>
  )
}
