import { FiUser } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";
import { FiLock } from "react-icons/fi";
import { LuEye } from "react-icons/lu";
import { FiUserPlus } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { SiGithub } from "react-icons/si";
import { TiArrowRight } from "react-icons/ti";
import { useFormik } from "formik";
import { Link } from "react-router-dom";

export default function Register() {
  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    onSubmit: (values) => {
      console.log(values);
    },
  });
  return (
    <>
      <div>
        <div className="flex flex-col items-start rounded-lg pt-[77.6px]">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-[30px] text-[#0F172B] dark:text-[#F1F5F9] font-extrabold">
              Create your account
            </h1>
            <p className="text-[#90A1B9] text-[14px]">
              Join LinkVault to store, tag, and organize all your essential
              bookmarks in one secure vault.
            </p>
          </div>
          <form onSubmit={formik.handleChange} noValidate className="mt-6 rounded-2xl p-[31.8px] bg-sidebar border border-border dark:border-[#1D293D]">
            <div className="flex relative flex-col items-start">
              <label className="text-[#314158] text-card dark:text-[#CAD5E2]">
                FULL NAME
              </label>
              <FiUser className="text-[#90A1B9] dark:text-[#90A1B9] absolute top-9 left-3" />
              <input
                className="bg-primary border text-[14px] text-[#90A1B9] dark:text-text border-border dark:bg-[#1D293DCC] dark:border-[#1D293D] ps-8.75 rounded-xl mt-1.5 w-[382.39px] h-[42.2px]"
                type="text"
                placeholder="Sohaila Gamal"
              />
            </div>
            <div className="flex flex-col items-start mt-4 relative">
              <label className="text-[#314158] text-card dark:text-[#CAD5E2]">
                EMAIL ADDRESS
              </label>
              <HiOutlineMail className="text-[#90A1B9] dark:text-[#90A1B9] absolute top-9.5 left-3" />
              <input
                className="bg-primary border text-[14px] text-[#90A1B9] dark:text-text border-border dark:bg-[#1D293DCC] dark:border-[#1D293D] ps-8.75 rounded-xl mt-1.5 w-[382.39px] h-[42.2px]"
                type="email"
                placeholder="you@domain.com"
              />
            </div>
            <div className="flex flex-col items-start mt-4 relative">
              <label className="text-[#314158] text-card dark:text-[#CAD5E2]">
                PASSWORD
              </label>
              <FiLock className="text-[#90A1B9] dark:text-[#90A1B9] absolute top-9 left-3" />
              <input
                className="bg-primary border text-[14px] text-[#90A1B9] dark:text-text border-border dark:bg-[#1D293DCC] dark:border-[#1D293D] ps-8.75 rounded-xl mt-1.5 w-[382.39px] h-[42.2px]"
                type="password"
                placeholder="At least 8 characters"
              />
              <LuEye className="text-[#90A1B9] dark:text-[#90A1B9] absolute top-9.5 right-3" />
            </div>
            <div className="flex flex-col items-start mt-4 relative">
              <label className="text-[#314158] text-card dark:text-[#CAD5E2]">
                CONFIRM PASSWORD
              </label>
              <FiLock className="text-[#90A1B9] dark:text-[#90A1B9] absolute top-9 left-3" />
              <input
                className="bg-primary border text-[14px] text-[#90A1B9] dark:text-text border-border dark:bg-[#1D293DCC] dark:border-[#1D293D] ps-8.75 rounded-xl mt-1.5 w-[382.39px] h-[42.2px]"
                type="password"
                placeholder="Repeat your password"
              />
              <LuEye className="text-[#90A1B9] dark:text-[#90A1B9] absolute top-9.5 right-3" />
            </div>
            <div className="mt-4 flex items-center">
              <input type="checkbox" className="w-4 h-4.5 me-2.5" />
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
              <button className="flex items-center justify-center gap-2 w-[382.39px] h-11 text-white dark:text-[#0F172B] rounded-xl bg-[#0F172B] dark:bg-[#F1F5F9]" type="submit">
                <FiUserPlus /> Create Account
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
              <Link to="/login">Already have an account?</Link>
              <span className="flex items-center ml-1 dark:text-[#F1F5F9]">
                Sign In <TiArrowRight />
              </span>
            </small>
          </form>
        </div>
      </div>
    </>
  );
}
