import { motion } from 'framer-motion'

export default function Loader({ fullScreen = false }) {
  const el = (
    <div className="flex flex-col items-center gap-4">
      <motion.div className="w-12 h-12 border-2 border-[#C9A84C] border-t-transparent rounded-[2px]" animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} />
      <p className="font-body text-[#888888] text-sm uppercase tracking-widest">Loading</p>
    </div>
  )
  return fullScreen ? <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]">{el}</div> : <div className="flex justify-center py-20">{el}</div>
}
