import { TextField, Button, Divider } from "@mui/material"
import { useWizard } from "../../hooks/useWizard"
import { personalSchema } from "../../validation/personal.schema"
import { useState } from "react"

export default function PersonalForm() {

  const { state, dispatch } = useWizard()
  const [errors, setErrors] = useState<any>({})

  const handleChange = (field: string, value: string) => {
    dispatch({
      type: "UPDATE_PERSONAL",
      payload: { [field]: value }
    })
  }

  const handleNext = async () => {

    try {

      await personalSchema.validate(
        state.data.personal,
        { abortEarly: false }
      )

      setErrors({})
      dispatch({ type: "NEXT" })

    } catch (err: any) {

      const validationErrors: any = {}

      err.inner.forEach((e: any) => {
        validationErrors[e.path] = e.message
      })

      setErrors(validationErrors)

    }

  }

  return (

    <div className="max-w-3xl">

      <div className="mb-10">

        <h1 className="text-2xl font-semibold text-gray-900">
          Personal Information
        </h1>

        <p className="text-gray-500 text-sm mt-1">
          Enter your personal details to continue the setup process.
        </p>

      </div>

      <Divider className="mb-10" />

      <div className="space-y-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <TextField
            fullWidth
            label="First Name"
            value={state.data.personal.firstName}
            onChange={(e) => handleChange("firstName", e.target.value)}
            error={!!errors.firstName}
            helperText={errors.firstName}
          />

          <TextField
            fullWidth
            label="Last Name"
            value={state.data.personal.lastName}
            onChange={(e) => handleChange("lastName", e.target.value)}
            error={!!errors.lastName}
            helperText={errors.lastName}
          />

        </div>

        <TextField
          fullWidth
          label="Email Address"
          value={state.data.personal.email}
          onChange={(e) => handleChange("email", e.target.value)}
          error={!!errors.email}
          helperText={errors.email}
        />

        <TextField
          fullWidth
          label="Phone Number"
          value={state.data.personal.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          error={!!errors.phone}
          helperText={errors.phone}
        />

      </div>

      <div className="mt-12 flex items-center justify-between">

        <p className="text-xs text-gray-400">
          Step 1 of 3
        </p>

        <Button
          variant="contained"
          size="large"
          onClick={handleNext}
        >
          Continue
        </Button>

      </div>

    </div>

  )

}