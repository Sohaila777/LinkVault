import { CiSearch } from "react-icons/ci";
import { RiArrowUpDownLine } from "react-icons/ri";
import { HiBars3 } from "react-icons/hi2";
import { AiOutlineBars } from "react-icons/ai";
import { LuMoon } from "react-icons/lu";
import { FiSun } from "react-icons/fi";
import { FiPlus } from "react-icons/fi";
import { FiGrid } from "react-icons/fi";
import { useEffect, useState } from "react";

export default function Navbar({ onMenuClick }) {
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);
  return (
    <div className={`${isDark ? "dark" : ""} dark:bg-[#020618]`}>
      <nav className="flex flex-col lg:flex-row items-center gap-2.25 w-full py-3 pe-6 ps-6 relative border-b-[0.75px] border-border dark:border-[#1D293D]">
        <div className="flex items-center gap-[9.99px]">
          <button className="border border-border dark:border-[#1D293D] rounded-lg p-[7.75px]" onClick={onMenuClick}>
            <HiBars3 className="block dark:text-[#CAD5E2]" />
          </button>
          <CiSearch className="text-[#90A1B9] absolute top-6 left-19 w-4 h-4" />
          <input
            type="search"
            placeholder="Search titles, URLs, notes..."
            className="text-[#90A1B9] bg-primary dark:bg-[#0F172B] border border-border dark:border-[#1D293D] rounded-lg ps-[35.75px] pe-[31.75px] pt-[7.75px] pb-[8.9px] w-md"
          />
        </div>
        <div className="flex items-center gap-[12.53px] border rounded-lg border-border dark:border-[#1D293D] py-2.75 ps-2.5 pe-[45.07px] w-39.5 ms-auto">
          <RiArrowUpDownLine className="text-[#90A1B9]" />
          <p className="text-[#314158] dark:text-[#E2E8F0] text-card font-semibold leading-[12.82px]">
            Newest First
          </p>
        </div>
        <div className="flex items-center ms-2 me-2 gap-1.5 bg-sidebar border border-border dark:bg-[#0F172B] dark:border-[#1D293D] rounded-lg p-[1.75px] w-[61.51px] h-8.25">
          <FiGrid className="rounded-md p-1.5 w-7 h-7 text-[#0F172B] bg-white dark:text-[#F1F5F9] dark:bg-[#1D293D]" />
          <AiOutlineBars className="text-text dark:text-[#90A1B9] w-4 h-4" />
        </div>
        <div className="flex items-center gap-2">
          <button
            className="border border-border w-[33.51px] dark:border-[#1D293D] rounded-lg p-[7.75px]"
            onClick={() => {
              setIsDark(!isDark);
            }}
          >
            {isDark ? (
              <FiSun className="text-[#FFB900]" />
            ) : (
              <LuMoon className="text-[#45556C]" />
            )}
          </button>
          <button className="bg-[#0F172B] dark:bg-[#F1F5F9] text-white dark:text-[#0F172B] ms-2 flex items-center gap-[5.98px] font-semibold text-card px-3.5 h-8 w-24.5 rounded-lg">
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
