import { TiArrowRight } from "react-icons/ti";
import { SlPaperPlane } from "react-icons/sl";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { forgetPasswordSchema } from "../schemas/forgetPasswordSchema";
import EmailInput from "../components/EmailInput";
import { IoKeyOutline } from "react-icons/io5";

export default function ForgetPassword() {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: forgetPasswordSchema,
    onSubmit: (values) => {
      navigate("/auth/verify-otp", { state: { email: values.email } });
    },
  });
  return (
    <>
      <div>
        <div className="flex flex-col items-start rounded-lg pt-[77.6px]">
          <div className="flex flex-col items-center text-center">
            <button className="text-[#8EC5FF] text-card leading-4 font-semibold flex items-center gap-1.5 border border-[#1C398E80] py-[3.8px] px-[11.8px] rounded-[27px] mb-3">
              <IoKeyOutline /> Password Recovery
            </button>
            <h1 className="text-[30px] text-[#0F172B] dark:text-[#F1F5F9] font-extrabold">
              Reset your password
            </h1>
            <p className="text-[#90A1B9] text-[14px]">
              Forgot your password? Enter your email address and we will send
              you a 6-digit verification code to reset it.
            </p>
          </div>
          <form
            onSubmit={formik.handleSubmit}
            noValidate
            className="mt-6 rounded-2xl p-[31.8px] bg-sidebar border border-border dark:border-[#1D293D]"
          >
            <div className="flex flex-col items-start mt-4 relative">
              <EmailInput
                label="REGISTERED EMAIL"
                {...formik.getFieldProps("email")}
                error={formik.touched.email && formik.errors.email}
              />
            </div>
            <div className="mt-4">
              <button
                className="flex items-center justify-center gap-2 text-[14px] w-[382.39px] h-11 text-white dark:text-[#0F172B] rounded-xl bg-[#0F172B] dark:bg-[#F1F5F9]"
                type="submit"
              >
                <SlPaperPlane /> Send Verification Code <TiArrowRight />
              </button>
            </div>
            <Link
              to="/auth/login"
              className="flex items-center text-card gap-1.5 ps-[140.6px] mt-8 dark:text-[#90A1B9]"
            >
              <FaArrowLeftLong />
              Back to Sign In
            </Link>
          </form>
        </div>
      </div>
    </>
  );
}
