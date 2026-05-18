import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle, Package } from 'lucide-react'
import SEO from '../components/ui/SEO'
import Button from '../components/ui/Button'

export default function OrderSuccess() {
  const [params] = useSearchParams()
  const orderId = params.get('order') || sessionStorage.getItem('asad_last_order') || 'ASAD-2025-XXX'

  return (
    <div className="min-h-screen pt-28 pb-20 flex items-center justify-center px-4">
      <SEO title="Order Confirmed" />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-lg"
      >
        <CheckCircle className="w-20 h-20 text-[#e10600] mx-auto mb-6" />
        <h1 className="font-display text-5xl uppercase mb-4">Order Confirmed!</h1>
        <p className="text-white/60 mb-2">Thank you for shopping with ASAD SPORTSWEAR.</p>
        <p className="text-white/40 text-sm mb-8">
          Order ID: <span className="text-white font-mono">{orderId}</span>
        </p>
        <div className="glass p-6 mb-8 text-left space-y-3 text-sm text-white/60">
          <p className="flex items-center gap-2"><Package className="w-4 h-4 text-[#e10600]" /> Estimated delivery: 3-5 business days</p>
          <p>A confirmation email has been sent to your inbox.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/shop"><Button>Continue Shopping</Button></Link>
          <Link to="/profile" className="btn-outline inline-flex justify-center">View Orders</Link>
        </div>
      </motion.div>
    </div>
  )
}
