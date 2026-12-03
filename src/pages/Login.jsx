import { FcGoogle } from "react-icons/fc";
import { FiLock } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";
import { LuEye } from "react-icons/lu";
import { FiLogIn } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import { TiArrowRight } from "react-icons/ti";
import { useFormik } from "formik";

export default function Login() {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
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
              Welcome back
            </h1>
            <p className="text-[#90A1B9] text-[14px]">
              Sign in to your LinkVault account to access your saved links and
              collections.
            </p>
          </div>
          <form onSubmit={formik.handleChange} noValidate className="mt-6 rounded-2xl p-[31.8px] bg-sidebar border border-border dark:border-[#1D293D]">
            <div className="flex flex-col items-start mt-4 relative">
              <label className="text-[#314158] text-card dark:text-[#CAD5E2]">
                EMAIL ADDRESS
              </label>
              <HiOutlineMail className="text-[#90A1B9] dark:text-[#90A1B9] absolute top-9.5 left-3" />
              <input
                className="bg-primary border text-[14px] text-[#90A1B9] dark:text-text border-border dark:bg-[#1D293DCC] dark:border-[#1D293D] ps-8.75 rounded-xl mt-1.5 w-[382.39px] h-[42.2px]"
                type="email"
                placeholder="you@example.com"
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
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
                name="password"
                value={formik.values.password}
                onChange={formik.handleChange}
              />
              <LuEye className="text-[#90A1B9] dark:text-[#90A1B9] absolute top-9.5 right-3" />
            </div>
            <div className="mt-4 flex items-center">
              <input type="checkbox" className="w-4 h-4.5 me-2.5" />
              <small className="text-text dark:text-[#90A1B9] text-card">
                Remember me on this device
              </small>
            </div>
            <div className="mt-4">
              <button className="flex items-center justify-center gap-2 text-[14px] w-[382.39px] h-11 text-white dark:text-[#0F172B] rounded-xl bg-[#0F172B] dark:bg-[#F1F5F9]" type="submit">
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
            <small className="flex items-center ps-[95.21px] mt-8 dark:text-[#90A1B9]">
              Don't have an account?
              <span className="flex items-center ml-1 dark:text-[#F1F5F9]">
                Create one now <TiArrowRight />
              </span>
            </small>
          </form>
        </div>
      </div>
    </>
  );
}
