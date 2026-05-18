import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SEO from '../components/ui/SEO'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20">
      <SEO title="Page Not Found" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <p className="font-display text-[12rem] leading-none text-[#e10600]/20">404</p>
        <h1 className="font-display text-4xl uppercase -mt-8 mb-4">Page Not Found</h1>
        <p className="text-white/50 mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link to="/"><Button>Back to Home</Button></Link>
      </motion.div>
    </div>
  )
}
