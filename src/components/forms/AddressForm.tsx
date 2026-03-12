import { TextField, Button, Divider } from "@mui/material"
import { useWizard } from "../../hooks/useWizard"
import { addressSchema } from "../../validation/address.schema"
import { useState } from "react"

export default function AddressForm() {

  const { state, dispatch } = useWizard()
  const [errors, setErrors] = useState<any>({})

  const handleChange = (field: string, value: string) => {
    dispatch({
      type: "UPDATE_ADDRESS",
      payload: { [field]: value }
    })
  }

  const handleNext = async () => {

    try {

      await addressSchema.validate(
        state.data.address,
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
          Address Information
        </h1>

        <p className="text-gray-500 text-sm mt-1">
          Enter your location details.
        </p>

      </div>

      <Divider className="mb-10" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <TextField
          label="City"
          value={state.data.address.city}
          onChange={(e) => handleChange("city", e.target.value)}
          error={!!errors.city}
          helperText={errors.city}
        />

        <TextField
          label="State"
          value={state.data.address.state}
          onChange={(e) => handleChange("state", e.target.value)}
          error={!!errors.state}
          helperText={errors.state}
        />

        <TextField
          label="Zip Code"
          value={state.data.address.zip}
          onChange={(e) => handleChange("zip", e.target.value)}
          error={!!errors.zip}
          helperText={errors.zip}
        />

        <TextField
          label="Country"
          value={state.data.address.country}
          onChange={(e) => handleChange("country", e.target.value)}
          error={!!errors.country}
          helperText={errors.country}
        />

      </div>

      <div className="mt-12 flex items-center justify-between">

        <p className="text-xs text-gray-400">
          Step 2 of 3
        </p>

        <div className="flex gap-3">

          <Button
            variant="outlined"
            onClick={() => dispatch({ type: "BACK" })}
          >
            Back
          </Button>

          <Button
            variant="contained"
            onClick={handleNext}
          >
            Continue
          </Button>

        </div>

      </div>

    </div>

  )

}