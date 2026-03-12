import { TextField } from "@mui/material"

export default function FloatingInput({
  label,
  value,
  onChange,
  error,
  helperText
}: any) {

  return (

    <TextField
      fullWidth
      variant="outlined"
      label={label}
      value={value}
      onChange={onChange}
      error={error}
      helperText={helperText}
      InputLabelProps={{
        shrink: true
      }}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "12px"
        }
      }}
    />

  )

}