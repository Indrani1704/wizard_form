import * as yup from "yup"

export const addressSchema = yup.object({

  city: yup
    .string()
    .required("City is required"),

  state: yup
    .string()
    .required("State is required"),

  zip: yup
    .string()
    .required("Zip code required")
    .min(4),

  country: yup
    .string()
    .required("Country required")

})