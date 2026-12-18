// import { LuBookmark } from "react-icons/lu"
import { NavLink } from "react-router-dom";
export default function SidebarLink({ to, icon: Icon, label, count }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `flex items-center gap-2.5 bg-[#FFFFFF01] border-border 
          rounded-lg w-full h-[35.97px] py-2 px-2.5}${isActive ? "border border-border hover:shadow-[0_1px_2px_0_rgba(0,0,0,0.05),0_0_0_1px_#E2E8F0] hover:bg-white hover:dark:shadow-[0_1px_2px_0_rgba(0,0,0,0.05),0_0_0_1px_#314158]" : "hover:bg-border"}`
      }
    >
      <Icon className="text-text w-4 h-4 shrink-0" />
      <p className="text-[14px] font-semibold text-[#0F172B] dark:text-[#F1F5F9]">
        {label}
      </p>
      <span className="bg-[#E2E8F0B2] dark:bg-[#1D293D] ms-auto shrink-0 flex items-center justify-center rounded-full text-card font-semibold text-[#45556C] h-5 px-2 py-0.5">
        {count}
      </span>
    </NavLink>
  );
}
