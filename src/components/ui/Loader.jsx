import { motion } from 'framer-motion'

export default function Loader({ fullScreen = false }) {
  const content = (
    <div className="flex flex-col items-center gap-4">
      <motion.div
        className="w-12 h-12 border-2 border-[#e10600] border-t-transparent rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
      />
      <p className="text-white/50 text-sm uppercase tracking-widest">Loading</p>
    </div>
  )

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]">
        {content}
      </div>
    )
  }

  return <div className="flex items-center justify-center py-20">{content}</div>
}
