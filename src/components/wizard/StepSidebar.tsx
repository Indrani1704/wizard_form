import { Check } from "lucide-react"
import { useWizard } from "../../hooks/useWizard"

const steps = ["Personal Info", "Address", "Review"]

export default function StepSidebar() {

  const { state } = useWizard()

  return (

    <div className="w-64">

      <h2 className="text-lg font-semibold mb-8">
        Setup
      </h2>

      <div className="relative">

        {steps.map((step, index) => {

          const stepNumber = index + 1

          const completed = state.step > stepNumber
          const active = state.step === stepNumber

          return (

            <div
              key={step}
              className="flex items-start gap-4 pb-10 relative"
            >

              {/* Vertical Line */}

              {index !== steps.length - 1 && (

                <div
                  className={`
                  absolute left-4 top-8 w-[2px] h-full
                  ${completed ? "bg-green-500" : "bg-gray-300"}
                  `}
                />

              )}

              {/* Step Circle */}

              <div
                className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm z-10
                ${completed ? "bg-green-500 text-white" : ""}
                ${active ? "bg-blue-600 text-white" : ""}
                ${!active && !completed ? "border border-gray-300 text-gray-500 bg-white" : ""}
                `}
              >

                {completed ? <Check size={16}/> : stepNumber}

              </div>

              {/* Step Text */}

              <div>

                <p
                  className={`
                  text-sm
                  ${active ? "font-semibold text-gray-900" : "text-gray-500"}
                  `}
                >
                  {step}
                </p>

              </div>

            </div>

          )

        })}

      </div>

    </div>

  )

}