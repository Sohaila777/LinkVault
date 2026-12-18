import { useState } from "react";
import { FiLock } from "react-icons/fi";
import { LuEye, LuEyeOff } from "react-icons/lu";

export default function ConfirmPassword({
  label = "CONFIRM PASSWORD",
  placeholder = "Repeat your password",
  error,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div>
      <label className="text-[#314158] text-card dark:text-[#CAD5E2]">
        {label}
      </label>
      <FiLock className="text-[#90A1B9] dark:text-[#90A1B9] absolute top-11 left-3" />
      <input
        className="bg-primary border text-[14px] text-[#90A1B9] dark:text-text border-border dark:bg-[#1D293DCC] dark:border-[#1D293D] ps-8.75 rounded-xl mt-1.5 w-[382.39px] h-[42.2px]"
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        {...props}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      <button
        type="button"
        className="absolute text-[#90A1B9] dark:text-[#90A1B9] top-11 right-3 cursor-pointer"
        onClick={() => setShowPassword(!showPassword)}
        aria-label={showPassword ? "Hide Password" : "Show Password"}
      >
        {showPassword ? <LuEyeOff /> : <LuEye />}
      </button>
    </div>
  );
}
