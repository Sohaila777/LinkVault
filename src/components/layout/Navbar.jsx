import { CiSearch } from "react-icons/ci";
import { RiArrowUpDownLine } from "react-icons/ri";
import { HiBars3 } from "react-icons/hi2";
import { AiOutlineBars } from "react-icons/ai";
import { LuMoon } from "react-icons/lu";
import { FiSun } from "react-icons/fi";
import { FiPlus } from "react-icons/fi";
import { FiGrid } from "react-icons/fi";
import { useThemeStore } from "../../store/themeStore";

export default function Navbar({ toggleSidebar, openModal }) {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  console.log(theme);
  return (
    <div className="dark:bg-[#020618]">
      <nav className="flex flex-col xl:flex-row items-center xl:items-start gap-2.25 w-full py-3 px-4 lg:px-6 border-b-[0.75px] border-border dark:border-[#1D293D]">
        <div className="flex items-center w-full xl:flex-1 min-w-0 gap-[9.99px]">
          <button
            className="border border-border dark:border-[#1D293D] block md:hidden rounded-lg p-[7.75px]"
            onClick={toggleSidebar}
          >
            <HiBars3 className="dark:text-[#CAD5E2]" />
          </button>
          <div className="relative flex-1 min-w-0">
            <CiSearch className="text-[#90A1B9] absolute top-[10.74px] left-3 w-4 h-4" />
            <input
              type="search"
              placeholder="Search titles, URLs, notes..."
              className="text-[#90A1B9] bg-primary dark:bg-[#0F172B] border border-border dark:border-[#1D293D] rounded-lg ps-[35.75px] pe-[31.75px] text-[14px] pt-[7.75px] pb-[8.9px] w-[314.71px] xl:w-md"
            />
          </div>
        </div>
        <div className="flex items-center flex-wrap gap-2 w-full xl:w-auto xl:shrink-0">
          <div className="flex items-center gap-[12.53px] border rounded-lg border-border dark:border-[#1D293D] py-2.75 px-3 whitespace-nowrap shrink-0">
            <RiArrowUpDownLine className="text-[#90A1B9]" />
            <p className="text-[#314158] dark:text-[#E2E8F0] text-card font-semibold leading-[12.82px]">
              Newest First
            </p>
          </div>
          <div className="flex items-center shrink-0 gap-1.5 bg-sidebar border border-border dark:bg-[#0F172B] dark:border-[#1D293D] rounded-lg p-[1.75px] w-[61.51px] h-8.25">
            <FiGrid className="rounded-md p-1.5 w-7 h-7 text-[#0F172B] bg-white dark:text-[#F1F5F9] dark:bg-[#1D293D]" />
            <AiOutlineBars className="text-text dark:text-[#90A1B9] w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <button
              className="border border-border w-[33.51px] shrink-0 dark:border-[#1D293D] rounded-lg p-[7.75px]"
              onClick={toggleTheme}
            >
              {theme === "dark" ? (
                <FiSun className="text-[#FFB900]" />
              ) : (
                <LuMoon className="text-[#45556C]" />
              )}
            </button>
          </div>
        </div>
        <button
          onClick={openModal}
          className="bg-[#0F172B] dark:bg-[#F1F5F9] text-white dark:text-[#0F172B] self-start xl:self-center shrink-0 whitespace-nowrap flex items-center gap-[5.98px] font-semibold text-card px-3.5 h-8 w-24.5 rounded-lg"
        >
          <span>
            <FiPlus />
          </span>
          Add Link
        </button>
      </nav>
    </div>
  );
}
