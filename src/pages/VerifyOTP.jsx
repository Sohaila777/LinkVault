import { HiOutlineMail } from "react-icons/hi";
import { TiArrowRight } from "react-icons/ti";
import { FaRegCheckCircle } from "react-icons/fa";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { useLocation } from "react-router-dom";
import { otpSchema } from "../schemas/otpSchema";
import { verifyOTP, resendOTP } from "../services/authServices";
import { useEffect, useRef, useState } from "react";
import { MdOutlineVerifiedUser } from "react-icons/md";
export default function VerifyOTP() {
  const location = useLocation();
  const email = location.state?.email;
  const navigate = useNavigate();
  const [apiError, setApiError] = useState("");
  const [isResending, setIsResending] = useState(false);
  const formik = useFormik({
    initialValues: {
      otp: ["", "", "", ""],
    },
    validationSchema: otpSchema,

    onSubmit: async (values) => {
      setApiError("");
      try {
        await verifyOTP({
          email,
          otp: values.otp.join(""),
        });
        navigate("/auth/login", { replace: true, state: { email } });
      } catch (error) {
        setApiError(
          error.response?.data?.message ||
            "Invalid or expired verification code.",
        );
      }
    },
  });
  const inputRefs = useRef([]);
  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (!/^[0-9]?$/.test(value)) return;
    formik.setFieldValue(`otp[${index}]`, value);
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };
  const [otpTimer, setOtpTimer] = useState(60 * 10);
  const [blockTimer, setBlockTimer] = useState(0);
  const [remainingAttempts, setRemainingAttempts] = useState(5);
  useEffect(() => {
    if (otpTimer === 0) return;
    const countDown = setTimeout(() => {
      setOtpTimer((prev) => prev - 1);
    }, 1000);
    return () => clearTimeout(countDown);
  }, [otpTimer]);
  useEffect(() => {
    if (blockTimer === 0) return;
    const countDown = setTimeout(() => {
      setBlockTimer((prev) => prev - 1);
    }, 1000);
    return () => clearTimeout(countDown);
  }, [blockTimer]);
  const formatTime = (value) => {
    const minutes = String(Math.floor(value / 60)).padStart(2, "0");
    const seconds = String(value % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  };
  const handlePaste = (e) => {
    e.preventDefault();
    const code = e.clipboardData.getData("text").trim();
    if (!/^[0-9]{4}$/.test(code)) return;
    formik.setFieldValue("otp", code.split(""));
    inputRefs.current[3]?.focus();
  };
  const handleResendOTP = async () => {
    setApiError("");
    if (!email) {
      setApiError("Email is missing. Please try again.");
      return;
    }
    setIsResending(true);
    try {
      await resendOTP({ email });
      setOtpTimer(60 * 10);
      setRemainingAttempts((prev) => Math.max(prev - 1, 0));
    } catch (error) {
      setApiError(
        error.response?.data?.message || "Failed to resend verification code.",
      );
    } finally {
      setIsResending(false);
    }
  };
  return (
    <>
      <div>
        <div className="flex flex-col items-start rounded-lg pt-[77.6px]">
          <div className="flex flex-col items-center text-center">
            <button className="text-[#8EC5FF] text-card leading-4 font-semibold flex items-center gap-1.5 border border-[#1C398E80] py-[3.8px] px-[11.8px] rounded-[27px] mb-3">
              <MdOutlineVerifiedUser /> Identity Verification
            </button>
            <h1 className="text-[30px] text-[#0F172B] dark:text-[#F1F5F9] font-extrabold">
              Enter verification code
            </h1>
            <p className="text-[#90A1B9] text-[14px]">
              We sent a 4-digit confirmation code to your email. Enter it below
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
                value={email || ""}
                readOnly
              />
              <button
                type="button"
                onClick={() => navigate("/auth/forget-password")}
                className="text-[#51A2FF] flex items-center text-[11px] gap-1 cursor-pointer absolute top-5 right-[9.8px]"
              >
                Change
              </button>
            </div>
            <div className="mt-6">
              <p className="dark:text-[#CAD5E2] text-[#0F172B] text-card font-semibold leading-4 ps-[118.27px] mb-3">
                4-DIGIT SECURITY CODE
              </p>
              <div className="flex items-center gap-5 ps-16">
                {formik.values.otp.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    onPaste={handlePaste}
                    inputMode="numeric"
                    maxLength={1}
                    aria-label={`OTP digit ${index + 1}`}
                    autoComplete="one-time-code"
                    {...formik.getFieldProps(`otp[${index}]`)}
                    className="dark:bg-[#1D293DE5] rounded-xl w-12 h-14 border text-center border-border dark:border-[#314158]"
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    onChange={(el) => handleOtpChange(el, index)}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace" && !digit && index > 0) {
                        inputRefs.current[index - 1]?.focus();
                      }
                    }}
                  />
                ))}
              </div>
              {apiError && <p className="text-red-500 text-card">{apiError}</p>}
              <button
                type="button"
                disabled={
                  blockTimer > 0 || isResending || remainingAttempts === 0
                }
                onClick={handleResendOTP}
                className="dark:bg-[#1D293D4D] dark:text-[#90A1B9] text-card font-normal leading-4 text-[#0F172B] bg-primary rounded-xl w-[382.39px] h-[43.19px] mt-6 border border-border dark:border-[#1D293D99]"
              >
                {isResending
                  ? "Sending..."
                  : blockTimer > 0
                    ? `Try again in ${formatTime(blockTimer)}`
                    : remainingAttempts === 0
                      ? "No attempts remaining"
                      : "Resend Code"}
              </button>
            </div>
            <div className="mt-4">
              <button
                className="flex items-center justify-center gap-2 text-[14px] w-[382.39px] h-11 text-white dark:text-[#0F172B] rounded-xl bg-[#0F172B] dark:bg-[#F1F5F9]"
                type="submit"
              >
                <FaRegCheckCircle /> Verify & Continue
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
