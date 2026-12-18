import { HiOutlineMail } from "react-icons/hi";

export default function EmailInput({
  label = "EMAIL ADDRESS",
  error,
  ...props
}) {
  return (
    <div>
      <label className="text-[#314158] text-card dark:text-[#CAD5E2]">
        {label}
      </label>
      <HiOutlineMail className="text-[#90A1B9] dark:text-[#90A1B9] absolute top-11 left-3" />
      <input
        className="bg-primary border text-[14px] text-[#90A1B9] dark:text-text border-border dark:bg-[#1D293DCC] dark:border-[#1D293D] ps-8.75 rounded-xl mt-1.5 w-[382.4px] h-[42.2px]"
        type="email"
        placeholder="you@domain.com"
        {...props}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
