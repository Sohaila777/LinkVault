import * as Yup from "yup";
export const otpSchema = Yup.object({
  otp: Yup.array()
    .of(
      Yup.string()
        .matches(/^[0-9]$/, "Only numbers are allowed")
        .required("Required"),
    )
    .length(4),
});
