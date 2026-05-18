import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import SEO from '../components/ui/SEO'
import Breadcrumb from '../components/ui/Breadcrumb'

const faqs = [
  { q: 'What is your shipping policy?', a: 'We offer free shipping on orders over PKR 5,000. Standard delivery takes 3-5 business days across Pakistan.' },
  { q: 'How can I return or exchange items?', a: 'You can return unworn items within 30 days of delivery. Contact our support team to initiate a return.' },
  { q: 'Do you offer team / bulk orders?', a: 'Yes! We offer custom team kits for football and cricket clubs. Contact us for bulk pricing and customization.' },
  { q: 'What payment methods do you accept?', a: 'We accept Cash on Delivery, bank transfer, and card payments (demo mode on this frontend).' },
  { q: 'How do I track my order?', a: 'Once your order ships, you will receive a tracking number via email and SMS.' },
  { q: 'Are your products authentic?', a: 'All ASAD SPORTSWEAR products are 100% authentic with quality guarantees on every purchase.' },
]

function FAQItem({ item, isOpen, onToggle }) {
  return (
    <div className="border-b border-white/10">
      <button onClick={onToggle} className="w-full flex items-center justify-between py-5 text-left hover:text-[#e10600] transition-colors">
        <span className="font-medium pr-4">{item.q}</span>
        <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-[#e10600]' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-white/60 text-sm leading-relaxed">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
      <SEO title="FAQ" description="Frequently asked questions about ASAD SPORTSWEAR orders, shipping, and returns." />
      <Breadcrumb items={[{ label: 'FAQ' }]} />
      <h1 className="section-title mb-4">FAQ</h1>
      <p className="text-white/50 mb-10">Find answers to common questions about shopping with ASAD SPORTSWEAR.</p>
      <div className="glass px-6">
        {faqs.map((item, i) => (
          <FAQItem key={i} item={item} isOpen={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? -1 : i)} />
        ))}
      </div>
    </div>
  )
}
