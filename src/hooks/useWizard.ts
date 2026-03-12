import { useContext } from "react"
import { WizardContext } from "../context/WizardContext"

export const useWizard = () => {

  const ctx = useContext(WizardContext)

  if(!ctx) {
    throw new Error("useWizard must be inside provider")
  }

  return ctx
}