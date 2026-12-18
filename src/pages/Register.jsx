import { signup } from "../services/authServices";
import { FiUserPlus } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { SiGithub } from "react-icons/si";
import { TiArrowRight } from "react-icons/ti";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import EmailInput from "../components/EmailInput";
import FullNameInput from "../components/FullNameInput";
import Password from "../components/layout/Password";
import { registerSchema } from "../schemas/registerSchema";
import ConfirmPassword from "../components/layout/ConfirmPassword";
import { useState } from "react";
import { LuSparkles } from "react-icons/lu";

export default function Register() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState("");
  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
    validationSchema: registerSchema,
    onSubmit: async (values) => {
      setApiError("");
      try {
        await signup({
          name: values.fullName,
          email: values.email,
          password: values.password,
          confirmPassword: values.confirmPassword,
        });
        navigate("/auth/verify-otp", { state: { email: values.email } });
      } catch (error) {
        const message = error.response?.data?.message;
        setApiError(
          Array.isArray(message)
            ? message.join(",")
            : message || "Something went wrong",
        );
      }
    },
  });
  return (
    <>
      <div>
        <div className="flex flex-col items-start rounded-lg pt-[77.6px]">
          <div className="flex flex-col items-center text-center">
            <button className="text-[#8EC5FF] text-card leading-4 font-semibold flex items-center gap-1.5 border border-[#1C398E80] py-[3.8px] px-[11.8px] rounded-[27px] mb-3"><LuSparkles /> Free Vault Account</button>
            <h1 className="text-[30px] text-[#0F172B] dark:text-[#F1F5F9] font-extrabold">
              Create your account
            </h1>
            <p className="text-[#90A1B9] text-[14px]">
              Join LinkVault to store, tag, and organize all your essential
              bookmarks in one secure vault.
            </p>
          </div>
          <form
            onSubmit={formik.handleSubmit}
            noValidate
            className="mt-6 rounded-2xl p-[31.8px] bg-sidebar border border-border dark:border-[#1D293D]"
          >
            <div className="flex relative flex-col items-start">
              <FullNameInput
                {...formik.getFieldProps("fullName")}
                error={formik.touched.fullName && formik.errors.fullName}
              />
            </div>
            <div className="flex flex-col items-start mt-4 relative">
              <EmailInput
                {...formik.getFieldProps("email")}
                error={formik.touched.email && formik.errors.email}
              />
            </div>
            <div className="flex flex-col items-start mt-4 relative">
              <Password
                {...formik.getFieldProps("password")}
                error={formik.touched.password && formik.errors.password}
              />
            </div>
            <div className="flex flex-col items-start mt-4 relative">
              <ConfirmPassword
                {...formik.getFieldProps("confirmPassword")}
                error={
                  formik.touched.confirmPassword &&
                  formik.errors.confirmPassword
                }
              />
            </div>
            <div className="mt-4 flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4.5 me-2.5"
                {...formik.getFieldProps({
                  name: "acceptTerms",
                  type: "checkbox",
                })}
              />
              {formik.touched.acceptTerms && formik.errors.acceptTerms && (
                <p className="text-red-500 text-xs mt-1">
                  {formik.errors.acceptTerms}
                </p>
              )}
              <small className="text-text dark:text-[#90A1B9] text-card">
                I agree to LinkVault's
                <span className="text-[#0F172B] dark:text-[#E2E8F0] underline ml-1">
                  Terms of Service
                </span>
                and
                <span className="dark:text-[#E2E8F0] text-[#0F172B] underline ml-1">
                  Privacy Policy
                </span>
                .
              </small>
            </div>
            <div className="mt-4">
              {apiError && <p className="text-red-500 text-card">{apiError}</p>}
              <button
                disabled={formik.isSubmitting}
                className="flex items-center justify-center gap-2 w-[382.39px] h-11 text-white dark:text-[#0F172B] rounded-xl bg-[#0F172B] dark:bg-[#F1F5F9]"
                type="submit"
              >
                <FiUserPlus />{" "}
                {formik.isSubmitting ? "Creating account..." : "Create Account"}
              </button>
            </div>
            <div className="flex items-center mt-6 gap-3">
              <div className="flex-1 h-px bg-border dark:bg-[#1D293D]"></div>
              <p className="text-[#90A1B9] dark:text-[#62748E] text-card leading-4 font-normal">
                OR SIGN UP WITH
              </p>
              <div className="flex-1 h-px bg-border dark:bg-[#1D293D]"></div>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <button className="flex items-center text-card justify-center rounded-xl border border-border dark:border-[#1D293D] gap-2 w-[185.19px] h-[37.6px] text-[#314158] bg-border dark:bg-[#1D293DCC] dark:text-[#CAD5E2]">
                <FcGoogle />
                Google
              </button>
              <button className="flex items-center text-card justify-center rounded-xl border border-border dark:border-[#1D293D] gap-2 w-[185.19px] h-[37.6px] text-[#314158] bg-border dark:bg-[#1D293DCC] dark:text-[#CAD5E2]">
                <SiGithub />
                GitHub
              </button>
            </div>
            <small className="flex items-center ps-[95.21px] mt-8 dark:text-[#90A1B9]">
              <Link to="/auth/login">Already have an account?</Link>
              <span className="flex items-center ml-1 dark:text-[#F1F5F9]">
                Sign In <TiArrowRight />
              </span>
            </small>
          </form>
          {/* <pre>{JSON.stringify(formik.values, null, 2)}</pre> */}
        </div>
      </div>
    </>
  );
}
