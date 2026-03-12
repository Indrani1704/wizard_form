import { Avatar } from "@mui/material"

export default function Navbar() {

  return (

    <div className="w-full h-16 bg-gray-600 text-white flex items-center justify-between px-10 shadow">

      {/* Logo / Title */}

      <h1 className="text-lg font-semibold tracking-wide">
        Candidature Details Form
      </h1>

      {/* Profile Section */}

      <div className="flex items-center gap-3">

        <Avatar
          src="public/img/indrani.jpg"
          alt="profile"
          sx={{ width: 36, height: 36 }}
        />

        <div className="leading-tight">

          <p className="text-sm font-medium">
            Indrani Mukherjee
          </p>

          <p className="text-xs text-blue-100">
            Candidate
          </p>

        </div>

      </div>

    </div>

  )

}