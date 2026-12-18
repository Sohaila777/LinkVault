import { HiOutlineMail } from "react-icons/hi";
import { IoKeyOutline } from "react-icons/io5";
import { MdOutlineVerifiedUser } from "react-icons/md";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { resetPasswordSchema } from "../schemas/resetPasswordSchema";
import Password from "../components/layout/Password";

export default function ResetPassword() {
  const location = useLocation();
  const email = location.state?.email;
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    validationSchema: resetPasswordSchema,
    onSubmit: () => {
      navigate("/auth/login", { state: { email } });
    },
  });
  return (
    <>
      <div>
        <div className="flex flex-col items-start rounded-lg pt-[77.6px]">
          <div className="flex flex-col items-center text-center">
            <button className="text-[#8EC5FF] text-card leading-4 font-semibold flex items-center gap-1.5 border border-[#1C398E80] py-[3.8px] px-[11.8px] rounded-[27px] mb-3">
              <IoKeyOutline /> Security Verification
            </button>
            <h1 className="text-[30px] text-[#0F172B] dark:text-[#F1F5F9] font-extrabold">
              Reset your password
            </h1>
            <p className="text-[#90A1B9] text-[14px]">
              Enter your 4-digit OTP code and choose a new secure password for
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
                value={email || ""}
                readOnly
              />
              <small className="text-[#00D492] flex items-center text-[11px] gap-1 absolute top-5 right-[9.8px]">
                <MdOutlineVerifiedUser /> Verified Email
              </small>
            </div>
            <div className="flex flex-col items-start mt-4 relative">
              <Password
                label={"NEW PASSWORD"}
                {...formik.getFieldProps("password")}
                error={formik.touched.password && formik.errors.password}
              />
            </div>
            <div className="flex flex-col items-start mt-4 relative">
              <Password
                label={"CONFIRM NEW PASSWORD"}
                {...formik.getFieldProps("confirmPassword")}
                error={
                  formik.touched.confirmPassword &&
                  formik.errors.confirmPassword
                }
              />
            </div>
            <div className="mt-4">
              <button
                className="flex items-center justify-center gap-2 text-[14px] w-[382.39px] h-11 text-white dark:text-[#0F172B] rounded-xl bg-[#0F172B] dark:bg-[#F1F5F9]"
                type="submit"
              >
                <IoKeyOutline /> Reset Password
              </button>
            </div>
            <small className="flex items-center ps-[95.21px] mt-8 dark:text-[#90A1B9]">
              Remember your credentials?
              <Link
                to="/auth/login"
                className="flex items-center ml-1 dark:text-[#F1F5F9]"
              >
                Sign In
              </Link>
            </small>
          </form>
        </div>
      </div>
    </>
  );
}
