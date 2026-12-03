import { HiOutlineMail } from "react-icons/hi";
import { TiArrowRight } from "react-icons/ti";
import { FaRegCheckCircle } from "react-icons/fa";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";

export default function VerifyOTP() {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      otp: ["", "", "", "", "", ""],
    },
    onSubmit: () => {
      navigate("/reset-password");
    },
  });
  return (
    <>
      <div>
        <div className="flex flex-col items-start rounded-lg pt-[77.6px]">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-[30px] text-[#0F172B] dark:text-[#F1F5F9] font-extrabold">
              Enter verification code
            </h1>
            <p className="text-[#90A1B9] text-[14px]">
              We sent a 6-digit confirmation code to your email. Enter it below
              to verify your identity.
            </p>
          </div>
          <form
            onSubmit={formik.handleSubmit}
            noValidate
            className="mt-6 rounded-2xl p-[31.8px] bg-sidebar border border-border dark:border-[#1D293D]"
          >
            <div className="flex flex-col items-start mt-4 relative">
              <HiOutlineMail className="text-[#90A1B9] dark:text-[#51A2FF] absolute top-5 left-3" />
              <input
                className="bg-primary border text-[14px] text-[#90A1B9] dark:text-text border-border dark:bg-[#1D293DCC] dark:border-[#1D293D] ps-8.75 rounded-xl mt-1.5 w-[382.39px] h-[42.2px]"
                type="email"
                placeholder="soha@example.com"
              />
              <small className="text-[#51A2FF] flex items-center text-[11px] gap-1 absolute top-5 right-[9.8px]">
                Change
              </small>
            </div>
            <div className="mt-6">
              <p className="dark:text-[#CAD5E2] text-[#0F172B] text-card font-semibold leading-4 ps-[118.27px] mb-3">
                6-DIGIT SECURITY CODE
              </p>
              <div className="flex items-center gap-3 ps-[17.2px]">
                {formik.values.otp.map((digit, index) => (
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    aria-label={`OTP digit ${index + 1}`}
                    autoComplete="one-time-code"
                    {...formik.getFieldProps(`otp[${index}]`)}
                    className="dark:bg-[#1D293DE5] rounded-xl w-12 h-14 border border-border dark:border-[#314158]"
                  />
                ))}
                {/* <button className="dark:bg-[#1D293DE5] rounded-xl w-12 h-14 border border-border dark:border-[#314158]"></button>
                <button className="dark:bg-[#1D293DE5] rounded-xl w-12 h-14 border border-border dark:border-[#314158]"></button>
                <button className="dark:bg-[#1D293DE5] rounded-xl w-12 h-14 border border-border dark:border-[#314158]"></button>
                <button className="dark:bg-[#1D293DE5] rounded-xl w-12 h-14 border border-border dark:border-[#314158]"></button>
                <button className="dark:bg-[#1D293DE5] rounded-xl w-12 h-14 border border-border dark:border-[#314158]"></button>
                <button className="dark:bg-[#1D293DE5] rounded-xl w-12 h-14 border border-border dark:border-[#314158]"></button> */}
              </div>
              <button className="dark:bg-[#1D293D4D] text-[#0F172B] bg-primary rounded-xl w-[382.39px] h-[43.19px] mt-6 border border-border dark:border-[#1D293D99]">
                <small className="dark:text-[#90A1B9] text-[#0F172B] text-card font-normal leading-4">
                  Didn't get a code? Resend in{" "}
                  <span className="dark:text-[#E2E8F0] font-bold">00:36</span>
                </small>
              </button>
            </div>
            <div className="mt-4">
              <button
                className="flex items-center justify-center gap-2 text-[14px] w-[382.39px] h-11 text-white dark:text-[#0F172B] rounded-xl bg-[#0F172B] dark:bg-[#F1F5F9]"
                type="submit"
              >
                <FaRegCheckCircle /> Verify & Continue{" "}
                <TiArrowRight className="w-4 h-4" />
              </button>
            </div>
            <small className="flex items-center ps-[121.87px] gap-1.5 mt-8 dark:text-[#90A1B9]">
              <FaArrowLeftLong /> Back to Request Code
            </small>
          </form>
        </div>
      </div>
    </>
  );
}
