import * as yup from "yup"

export const personalSchema = yup.object({

  firstName: yup
    .string()
    .required("First name is required")
    .min(2, "Minimum 2 characters"),

  lastName: yup
    .string()
    .required("Last name is required"),

  email: yup
    .string()
    .email("Invalid email")
    .required("Email is required"),

  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
    .required("Phone number required")

})