import StepSidebar from "./StepSidebar"

export default function WizardLayout({ children }: any) {

  return (

    <div className="min-h-screen bg-[#f8fafc] flex justify-center items-center">

      <div className="flex w-full max-w-5xl gap-16">

        <StepSidebar />

        <div className="flex-1">

          <div className="
          bg-white
          shadow-lg
          border
          border-gray-200
          rounded-xl
          p-10
          ">

            {children}

          </div>

        </div>

      </div>

    </div>

  )

}