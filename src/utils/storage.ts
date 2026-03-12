const KEY = "wizard-data"

export const saveWizard = (data:any) => {
  localStorage.setItem(KEY, JSON.stringify(data))
}

export const loadWizard = () => {
  const d = localStorage.getItem(KEY)
  return d ? JSON.parse(d) : null
}

export const clearWizard = () => {
  localStorage.removeItem(KEY)
}