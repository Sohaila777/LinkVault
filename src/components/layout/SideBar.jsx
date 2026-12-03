import { LuBookmark } from "react-icons/lu";
import { FaRegStar } from "react-icons/fa";
import { FiPlus } from "react-icons/fi";
import { CiFolderOn } from "react-icons/ci";

export default function SideBar() {
  return (
    <div className={`border-e bg-sidebar border-border w-[255.24px] z-1000 md:z-0 ps-4 py-[11.62px] h-screen `}>
      <div className="flex items-center gap-[9.99px] pb-[12.38px] border-b border-border">
        <button className="text-white bg-button rounded-lg w-8 ps-[7.99px] h-8">
          <LuBookmark className="dark:text-[#0F172B]" />
        </button>
        <h3 className="text-[#0F172B] dark:text-[#F1F5F9] text-[16px] font-semibold">
          LinkVault
        </h3>
      </div>
      <div className="mt-4 pe-3">
        <h2 className="mb-2 text-[#90A1B9] dark:text-text text-card font-semibold">
          SMART VIEWS
        </h2>
        <div className="flex items-center bg-[#FFFFFF01] border border-border shadow-[0_1px_2px_0_rgba(0,0,0,0.05),0_0_0_1px_#E2E8F0] dark:shadow-[0_1px_2px_0_rgba(0,0,0,0.05),0_0_0_1px_#314158] rounded-lg w-[231.25px] h-[35.97px] py-2 ps-2.5">
          <LuBookmark className="text-text" />
          <p className="text-[14px] font-semibold text-[#0F172B] dark:text-[#F1F5F9] ms-[9.99px]">
            All Bookmarks
          </p>
          <p className="rounded-[25276400px] bg-[#E2E8F0B2] dark:bg-[#1D293D] w-[22.44px] ms-[71.47px] text-card font-semibold text-[#45556C] h-5 px-2 py-0.5">
            7
          </p>
        </div>
        <div className="ps-2.5 pb-2 mb-6 flex items-center mt-[13.99px]">
          <FaRegStar className="text-text" />
          <p className="text-[14px] font-semibold text-[#0F172B] dark:text-[#F1F5F9] ms-[9.99px]">
            Favorites
          </p>
          <p className="rounded-[25276400px] bg-[#E2E8F0B2] dark:bg-[#1D293D] w-[22.44px] ms-[106.1px] text-card font-semibold text-[#45556C] h-5 px-2 py-0.5">
            3
          </p>
        </div>
        <div className="ps-3">
          <div className="flex items-center">
            <h2 className="text-[#90A1B9] text-card font-semibold leading-4 tracking-[0.6px] me-[77.37px]">
              COLLECTIONS
            </h2>
            <FiPlus className="text-[#45556C] me-[3.99px]" />
            <p className="text-[#45556C] text-card font-semibold leading-4">
              New
            </p>
          </div>
          <div className="flex items-center justify-between mt-[15.99px]">
            <div className="flex items-center">
              <CiFolderOn className="me-[9.99px] dark:text-text" />
              <h2 className="text-[#45556C] text-[14px] leading-5">
                Frontend & React
              </h2>
            </div>
            <p className="rounded-[25276400px] bg-[#E2E8F0B2] dark:bg-[#1D293D] w-[22.44px] text-card font-semibold text-[#45556C] h-5 px-2 py-0.5">
              4
            </p>
          </div>
          <div className="flex items-center justify-between mt-[15.99px]">
            <div className="flex items-center">
              <CiFolderOn className="me-[9.99px] dark:text-text" />
              <h2 className="text-[#45556C] text-[14px] leading-5">
                AI & Tools
              </h2>
            </div>
            <p className="rounded-[25276400px] bg-[#E2E8F0B2] dark:bg-[#1D293D] w-[22.44px] text-card font-semibold text-[#45556C] h-5 px-2 py-0.5">
              2
            </p>
          </div>
          <div className="flex items-center justify-between mt-[15.99px]">
            <div className="flex items-center">
              <CiFolderOn className="me-[9.99px] dark:text-text" />
              <h2 className="text-[#45556C] text-[14px] leading-5">
                Reading List
              </h2>
            </div>
            <p className="rounded-[25276400px] bg-[#E2E8F0B2] dark:bg-[#1D293D] w-[22.44px] text-card font-semibold text-[#45556C] h-5 px-2 py-0.5">
              1
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
