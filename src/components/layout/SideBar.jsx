import { LuBookmark } from "react-icons/lu";
import { FaRegStar } from "react-icons/fa";
import { FiPlus } from "react-icons/fi";
import { CiFolderOn } from "react-icons/ci";
import SidebarLink from "./SidebarLink";

export default function SideBar({ isSidebarOpen }) {
  const collections = [
    {
      id: "frontend",
      label: "Frontend & React",
      count: 4,
    },
    {
      id: "ai-tools",
      label: "AI & Tools",
      count: 2,
    },
    {
      id: "reading",
      label: "Reading List",
      count: 1,
    },
  ];
  return (
    <div
      className={`border-e bg-sidebar border-border w-[255.24px] z-1000 ps-4 md:block py-[11.62px] h-screen shrink-0 overflow-y-auto fixed top-0 left-0 bottom-0 md:sticky md:z-auto transition-[translate, visibable] md:translate-x-0 md:visible ${isSidebarOpen ? "block" : "hidden"} `}
    >
      <div className="flex items-center gap-[9.99px] pb-[12.38px] border-b border-border">
        <button className="text-white bg-button rounded-lg w-8 ps-[7.99px] h-8">
          <LuBookmark className="dark:text-[#0F172B] w-4 h-4 shrink-0" />
        </button>
        <h3 className="text-[#0F172B] dark:text-[#F1F5F9] text-[16px] font-semibold">
          LinkVault
        </h3>
      </div>
      <div className="mt-4 pe-3">
        <h2 className="mb-2 text-[#90A1B9] dark:text-text text-card font-semibold">
          SMART VIEWS
        </h2>
        <div className="flex flex-col gap-1 w-full">
          <SidebarLink
            to="/"
            icon={LuBookmark}
            label={"All Bookmarks"}
            count={7}
          />
          <SidebarLink
            to="/favorites"
            icon={FaRegStar}
            label={"Favorites"}
            count={3}
          />
        </div>
        <div className="mt-6">
          <div className="flex items-center justify-between w-full">
            <h2 className="text-[#90A1B9] text-card font-semibold leading-4 tracking-[0.6px]">
              COLLECTIONS
            </h2>
            <button className="flex items-center gap-1 text-[#45556C] text-card font-semibold leading-4">
              <FiPlus className="text-[#45556C]" />
              New
            </button>
          </div>
          <div className="mt-2 flex flex-col gap-1 w-full">
            {collections.map((collection) => (
              <SidebarLink
                key={collection.id}
                to={`/collections/${collection.id}`}
                icon={CiFolderOn}
                label={collection.label}
                count={collection.count}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
