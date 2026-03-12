import { motion } from "framer-motion"

export default function GlassCard({ children }: any) {

  return (

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="
      backdrop-blur-xl
      bg-white/60
      border border-white/30
      shadow-xl
      rounded-2xl
      p-8
      "
    >

      {children}

    </motion.div>

  )
}