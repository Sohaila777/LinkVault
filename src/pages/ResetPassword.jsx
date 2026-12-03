import { FiLock } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";
import { LuEye } from "react-icons/lu";
import { IoKeyOutline } from "react-icons/io5";
import { MdOutlineVerifiedUser } from "react-icons/md";
import Navbar from "../components/layout/Navbar";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";

export default function ResetPassword() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    onSubmit: () => {
      navigate("/login");
    },
  });
  return (
    <>
      <Navbar />
      <div>
        <div className="flex flex-col items-start rounded-lg pt-[77.6px]">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-[30px] text-[#0F172B] dark:text-[#F1F5F9] font-extrabold">
              Reset your password
            </h1>
            <p className="text-[#90A1B9] text-[14px]">
              Enter your 6-digit OTP code and choose a new secure password for
              your vault.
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
              <small className="text-[#00D492] flex items-center text-[11px] gap-1 absolute top-5 right-[9.8px]">
                <MdOutlineVerifiedUser /> Verified Email
              </small>
            </div>
            <div className="flex flex-col items-start mt-4 relative">
              <label className="text-[#314158] text-card dark:text-[#CAD5E2]">
                NEW PASSWORD
              </label>
              <FiLock className="text-[#90A1B9] dark:text-[#90A1B9] absolute top-9 left-3" />
              <input
                className="bg-primary border text-[14px] text-[#90A1B9] dark:text-text border-border dark:bg-[#1D293DCC] dark:border-[#1D293D] ps-8.75 rounded-xl mt-1.5 w-[382.39px] h-[42.2px]"
                type="password"
                placeholder="At least 8 characters"
                {...formik.getFieldProps("password")}
              />
              <LuEye className="text-[#90A1B9] dark:text-[#90A1B9] absolute top-9.5 right-3" />
            </div>
            <div className="flex flex-col items-start mt-4 relative">
              <label className="text-[#314158] text-card dark:text-[#CAD5E2]">
                CONFIRM NEW PASSWORD
              </label>
              <FiLock className="text-[#90A1B9] dark:text-[#90A1B9] absolute top-9 left-3" />
              <input
                className="bg-primary border text-[14px] text-[#90A1B9] dark:text-text border-border dark:bg-[#1D293DCC] dark:border-[#1D293D] ps-8.75 rounded-xl mt-1.5 w-[382.39px] h-[42.2px]"
                type="password"
                placeholder="Repeat your new password"
                {...formik.getFieldProps("confirmPassword")}
              />
              <LuEye className="text-[#90A1B9] dark:text-[#90A1B9] absolute top-9.5 right-3" />
            </div>
            <div className="mt-4">
              <button className="flex items-center justify-center gap-2 text-[14px] w-[382.39px] h-11 text-white dark:text-[#0F172B] rounded-xl bg-[#0F172B] dark:bg-[#F1F5F9]" type="submit">
                <IoKeyOutline /> Reset Password
              </button>
            </div>
            <small className="flex items-center ps-[95.21px] mt-8 dark:text-[#90A1B9]">
              Remember your credentials?
              <span className="flex items-center ml-1 dark:text-[#F1F5F9]">
                Sign In
              </span>
            </small>
          </form>
        </div>
      </div>
    </>
  );
}
