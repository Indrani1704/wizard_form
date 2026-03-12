import { createContext, useReducer } from "react"
import { wizardReducer, initialState } from "../reducer/wizardReducer"
import { loadWizard } from "../utils/storage"
import useAutosave from "../hooks/useAutosave"

export const WizardContext = createContext<any>(null)

export function WizardProvider({ children }:any) {

  const persisted = loadWizard()

const [state, dispatch] = useReducer(
  wizardReducer,
  persisted && persisted.step !== 4 ? persisted : initialState
)

  useAutosave(state)

  return (
    <WizardContext.Provider value={{state,dispatch}}>
      {children}
    </WizardContext.Provider>
  )
}