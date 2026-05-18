import { useState } from 'react'
import { Mail, MapPin, Phone, Clock } from 'lucide-react'
import SEO from '../components/ui/SEO'
import Breadcrumb from '../components/ui/Breadcrumb'
import Button from '../components/ui/Button'
import { useToast } from '../context/ToastContext'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const { addToast } = useToast()

  const handleSubmit = (e) => {
    e.preventDefault()
    addToast('Message sent! We will get back to you soon.', 'success')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SEO title="Contact Us" description="Get in touch with ASAD SPORTSWEAR. We're here to help." />
      <Breadcrumb items={[{ label: 'Contact' }]} />

      <div className="grid lg:grid-cols-2 gap-12 mt-8">
        <div>
          <h1 className="section-title mb-4">Get In Touch</h1>
          <p className="text-white/50 mb-10">Have a question about products, orders, or partnerships? We&apos;d love to hear from you.</p>

          <div className="space-y-6">
            {[
              { icon: MapPin, text: 'Saith House 33-H, Valencia Town, Lahore ' },
              { icon: Phone, text: '+92 3056623594' },
              { icon: Mail, text: 'asadsportswear.gmail.com' },
              { icon: Clock, text: 'Mon - Sat: 10:00 AM - 8:00 PM' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-start gap-4">
                <Icon className="w-5 h-5 text-[#e10600] shrink-0 mt-0.5" />
                <p className="text-white/70">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="glass p-8 space-y-5">
          <input
            type="text"
            placeholder="Your Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="input-field"
          />
          <input
            type="email"
            placeholder="Email Address"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="input-field"
          />
          <input
            type="text"
            placeholder="Subject"
            required
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="input-field"
          />
          <textarea
            placeholder="Your Message"
            required
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="input-field resize-none"
          />
          <Button type="submit" className="w-full">Send Message</Button>
        </form>
      </div>
    </div>
  )
}
