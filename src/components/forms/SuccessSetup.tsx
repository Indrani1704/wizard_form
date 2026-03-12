import { CheckCircle } from "lucide-react"

export default function SuccessScreen() {

  return (

    <div className="text-center py-16">

      <CheckCircle
        size={80}
        className="text-green-500 mx-auto"
      />

      <h2 className="text-2xl font-semibold mt-6">
        Setup Complete 
      </h2>

      <p className="text-gray-500 mt-2">
        Your information has been submitted successfully.
      </p>

    </div>

  )

}