export interface PersonalInfo {
  firstName: string
  lastName: string
  email: string
  phone: string
}

export interface Address {
  city: string
  state: string
  zip: string
  country: string
}

export interface WizardData {
  personal: PersonalInfo
  address: Address
}

export interface WizardState {
  step: number
  data: WizardData
  saving: boolean
}

export type WizardAction =
  | { type: "NEXT" }
  | { type: "BACK" }
  | { type: "UPDATE_PERSONAL"; payload: Partial<PersonalInfo> }
  | { type: "UPDATE_ADDRESS"; payload: Partial<Address> }
  | { type: "SET_SAVING"; payload: boolean }
  | { type: "RESET" }