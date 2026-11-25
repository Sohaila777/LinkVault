import { CiSearch } from "react-icons/ci";
import { RiArrowUpDownLine } from "react-icons/ri";
import { AiOutlineBars } from "react-icons/ai";
import { LuMoon } from "react-icons/lu";
import { FiSun } from "react-icons/fi";
import { FiPlus } from "react-icons/fi";
import { FiGrid } from "react-icons/fi";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);
  return (
    <div className={`${isDark ? "dark" : ""} dark:bg-[#020618]`}>
      <nav className="flex items-center gap-2.25 w-full py-3 ps-6 relative border-b-[0.75px] border-[#E2E8F0] dark:border-[#1D293D]">
        <CiSearch className="text-[#90A1B9] absolute left-9 w-4 h-4" />
        <input
          type="search"
          placeholder="Search titles, URLs, notes..."
          className="text-[#90A1B9] bg-[#F8FAFCB2] dark:bg-[#0F172B] border border-[#E2E8F0] dark:border-[#1D293D] rounded-lg ps-[35.75px] pe-[31.75px] pt-[7.75px] pb-[8.9px] w-md"
        />
        <div className="flex items-center gap-[12.53px] border rounded-lg border-[#E2E8F0] dark:border-[#1D293D] py-2.75 ps-2.5 pe-[45.07px] w-39.5 ms-[242.5px]">
          <RiArrowUpDownLine className="text-[#90A1B9]" />
          <p className="text-[#314158] dark:text-[#E2E8F0] text-[12px] font-semibold leading-[12.82px]">
            Newest First
          </p>
        </div>
        <div className="flex items-center gap-1.5 bg-[#F8FAFC] border border-[#E2E8F0] dark:bg-[#0F172B] dark:border-[#1D293D] rounded-lg p-[1.75px] w-15.25 h-8.25">
          <FiGrid className="rounded-md p-1.5 w-7 h-7 text-[#0F172B] bg-white dark:text-[#F1F5F9] dark:bg-[#1D293D]" />
          <AiOutlineBars className="text-[#62748E] dark:text-[#90A1B9] w-4 h-4" />
        </div>
        <div className="flex items-center gap-2">
          <button
            className="border border-[#E2E8F0] dark:border-[#1D293D] rounded-lg p-[7.75px]"
            onClick={() => {
              setIsDark(!isDark);
            }}
          >
            {isDark ? (
              <LuMoon className="text-[#45556C]" />
            ) : (
              <FiSun className="text-[#FFB900]" />
            )}
          </button>
          <button className="bg-[#0F172B] text-white flex items-center gap-[5.98px] text-[12px] px-3.5 h-8 w-24.5 rounded-lg">
            <span>
              <FiPlus />
            </span>
            Add Link
          </button>
        </div>
      </nav>
    </div>
  );
}
