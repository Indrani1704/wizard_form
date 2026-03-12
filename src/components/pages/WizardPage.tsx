import { useWizard } from "../../hooks/useWizard"

import PersonalForm from "../forms/PersonalForm"
import AddressForm from "../forms/AddressForm"
import ReviewForm from "../forms/ReviewForm"
import SuccessScreen from "../forms/SuccessSetup"

import StepSidebar from "../wizard/StepSidebar"
import Navbar from ".././layout/Navbar"
import FormCard from "../ui/FormCard"

export default function WizardPage() {

  const { state } = useWizard()

  return (

    <div className="min-h-screen bg-gray-50">

      <Navbar />

      <div className="flex justify-center mt-12">

        <div className="flex gap-16 max-w-6xl w-full px-6">

          <StepSidebar />

          <div className="flex-1">

            <FormCard>

              {state.step === 1 && <PersonalForm />}
              {state.step === 2 && <AddressForm />}
              {state.step === 3 && <ReviewForm />}
              {state.step === 4 && <SuccessScreen />}

            </FormCard>

          </div>

        </div>

      </div>

    </div>

  )

}