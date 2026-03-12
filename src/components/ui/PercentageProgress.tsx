import { motion } from "framer-motion"
import { useWizard } from "../../hooks/useWizard"

const totalSteps = 3

export default function AnimatedProgress() {

  const { state } = useWizard()

  const progress = (state.step / totalSteps) * 100

  return (

    <div className="w-full h-2 bg-gray-200 rounded-full mb-8">

      <motion.div
        className="h-2 bg-blue-600 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.4 }}
      />

    </div>

  )

}