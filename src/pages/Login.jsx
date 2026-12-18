import { login } from "../services/authServices";
import { FcGoogle } from "react-icons/fc";
import { FiLogIn } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import { TiArrowRight } from "react-icons/ti";
import { useFormik } from "formik";
import EmailInput from "../components/EmailInput";
import Password from "../components/layout/Password";
import { loginSchema } from "../schemas/loginSchema";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { MdOutlineVerifiedUser } from "react-icons/md";
export default function Login() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState("");
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      setApiError("");
      try {
        const response = await login({
          email: values.email,
          password: values.password,
        });
        const accessToken = response.data.accessToken;
        localStorage.setItem("accessToken", accessToken);
        navigate("/home");
      } catch (error) {
        const message = error.response?.data?.message;
        setApiError(
          Array.isArray(message)
            ? message.join(",")
            : message || "Login failed. Please try again",
        );
      }
    },
  });
  return (
    <>
      <div>
        <div className="flex flex-col items-start rounded-lg pt-[77.6px]">
          <div className="flex flex-col items-center text-center">
            <button className="text-[#8EC5FF] text-card leading-4 font-semibold flex items-center gap-1.5 border border-[#1C398E80] py-[3.8px] px-[11.8px] rounded-[27px] mb-3"> <MdOutlineVerifiedUser />Secure Sign In</button>
            <h1 className="text-[30px] text-[#0F172B] dark:text-[#F1F5F9] font-extrabold">
              Welcome back
            </h1>
            <p className="text-[#90A1B9] text-[14px]">
              Sign in to your LinkVault account to access your saved links and
              collections.
            </p>
          </div>
          <form
            onSubmit={formik.handleSubmit}
            noValidate
            className="mt-6 rounded-2xl p-[31.8px] bg-sidebar border border-border dark:border-[#1D293D]"
          >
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
            <div className="mt-4 flex items-center w-full">
              <input
                type="checkbox"
                className="w-4 h-4.5 me-2.5"
                {...formik.getFieldProps({
                  name: "rememberMe",
                  type: "checkbox",
                })}
              />
              <small className="text-text dark:text-[#90A1B9] text-card">
                Remember me on this device
              </small>
              <Link
                to="/auth/forget-password"
                className="text-text dark:text-[#90A1B9] text-card ms-22"
              >
                Forget Password?
              </Link>
            </div>
            <div className="mt-4">
              {apiError && (
                <p className="text-red-500 text-card">{apiError}</p>
              )}
              <button
                className="flex items-center justify-center gap-2 text-[14px] w-[382.39px] h-11 text-white dark:text-[#0F172B] rounded-xl bg-[#0F172B] dark:bg-[#F1F5F9]"
                type="submit"
              >
                <FiLogIn /> Sign In
              </button>
            </div>
            <div className="flex items-center mt-6 gap-3">
              <div className="flex-1 h-px bg-border dark:bg-[#1D293D]"></div>
              <p className="text-[#90A1B9] dark:text-[#62748E] text-card leading-4 font-normal">
                OR CONTINUE WITH
              </p>
              <div className="flex-1 h-px bg-border dark:bg-[#1D293D]"></div>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <button className="flex items-center justify-center text-card leading-4 font-semibold rounded-xl border border-border dark:border-[#1D293D] gap-2 w-[185.19px] h-[37.6px] text-[#314158] bg-border dark:bg-[#1D293DCC] dark:text-[#CAD5E2]">
                <FcGoogle />
                Google
              </button>
              <button className="flex items-center justify-center text-card leading-4 font-semibold rounded-xl border border-border dark:border-[#1D293D] gap-2 w-[185.19px] h-[37.6px] text-[#314158] bg-border dark:bg-[#1D293DCC] dark:text-[#CAD5E2]">
                <SiGithub />
                GitHub
              </button>
            </div>
            <small className="flex items-center justify-center mt-8 dark:text-[#90A1B9]">
              Don't have an account?
              <Link
                to="/auth/register"
                className="flex items-center ml-1 dark:text-[#F1F5F9]"
              >
                Create one now <TiArrowRight />
              </Link>
            </small>
          </form>
        </div>
      </div>
    </>
  );
}
