import { HiOutlineMail } from "react-icons/hi";
import { TiArrowRight } from "react-icons/ti";
import { SlPaperPlane } from "react-icons/sl";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      registeredEmail: "",
    },
    onSubmit: () => {
      navigate("/verify-otp");
    },
  });
  return (
    <>
      <div>
        <div className="flex flex-col items-start rounded-lg pt-[77.6px]">
          <div className="flex flex-col items-center text-center">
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
              <label className="text-[#314158] text-card dark:text-[#CAD5E2]">
                REGISTERED EMAIL
              </label>
              <HiOutlineMail className="text-[#90A1B9] dark:text-[#90A1B9] absolute top-9.5 left-3" />
              <input
                className="bg-primary border text-[14px] text-[#90A1B9] dark:text-text border-border dark:bg-[#1D293DCC] dark:border-[#1D293D] ps-8.75 rounded-xl mt-1.5 w-[382.39px] h-[42.2px]"
                type="email"
                placeholder="you@domain.com"
                {...formik.getFieldProps("registeredEmail")}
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
            <small className="flex items-center gap-1.5 ps-[140.6px] mt-8 dark:text-[#90A1B9]">
              <FaArrowLeftLong />
              Back to Sign In
            </small>
          </form>
        </div>
      </div>
    </>
  );
}
