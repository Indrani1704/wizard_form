import type { WizardAction, WizardState } from "../types/wizard.types"

export const initialState: WizardState = {
  step: 1,
  saving: false,
  data: {
    personal: {
      firstName: "",
      lastName: "",
      email: "",
      phone: ""
    },
    address: {
      city: "",
      state: "",
      zip: "",
      country: ""
    }
  }
}

export function wizardReducer(
  state: WizardState,
  action: WizardAction
): WizardState {

  switch (action.type) {

    case "NEXT":
      return {
        ...state,
        step: state.step + 1
      }

    case "BACK":
      return {
        ...state,
        step: state.step - 1
      }

    case "UPDATE_PERSONAL":
      return {
        ...state,
        data: {
          ...state.data,
          personal: {
            ...state.data.personal,
            ...action.payload
          }
        }
      }

    case "UPDATE_ADDRESS":
      return {
        ...state,
        data: {
          ...state.data,
          address: {
            ...state.data.address,
            ...action.payload
          }
        }
      }

    case "SET_SAVING":
      return {
        ...state,
        saving: action.payload
      }

    case "RESET":
      return {
        ...initialState
      }

    default:
      return state
  }

}