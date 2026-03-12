import { Button, Divider } from "@mui/material"
import { useWizard } from "../../hooks/useWizard"
import { clearWizard } from "../../utils/storage"

export default function ReviewForm() {

  const { state, dispatch } = useWizard()

  const { personal, address } = state.data

  const handleSubmit = () => {

    console.log("Submitted Data:", state.data)

    clearWizard()

    dispatch({ type: "NEXT" })

  }

  return (

    <div className="max-w-3xl">

      <div className="mb-10">

        <h1 className="text-2xl font-semibold text-gray-900">
          Review Information
        </h1>

        <p className="text-gray-500 text-sm mt-1">
          Please confirm your details before submitting.
        </p>

      </div>

      <Divider className="mb-10" />

      {/* Personal Section */}

      <div className="mb-8">

        <h3 className="font-semibold text-gray-800 mb-4">
          Personal Information
        </h3>

        <div className="bg-gray-50 border rounded-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <p className="text-sm text-gray-500">First Name</p>
            <p className="font-medium">{personal.firstName}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Last Name</p>
            <p className="font-medium">{personal.lastName}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="font-medium">{personal.email}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Phone</p>
            <p className="font-medium">{personal.phone}</p>
          </div>

        </div>

      </div>

      {/* Address Section */}

      <div className="mb-8">

        <h3 className="font-semibold text-gray-800 mb-4">
          Address Information
        </h3>

        <div className="bg-gray-50 border rounded-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <p className="text-sm text-gray-500">City</p>
            <p className="font-medium">{address.city}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">State</p>
            <p className="font-medium">{address.state}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Zip Code</p>
            <p className="font-medium">{address.zip}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Country</p>
            <p className="font-medium">{address.country}</p>
          </div>

        </div>

      </div>

      <div className="mt-12 flex items-center justify-between">

        <p className="text-xs text-gray-400">
          Step 3 of 3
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
            onClick={handleSubmit}
          >
            Submit
          </Button>

        </div>

      </div>

    </div>

  )

}