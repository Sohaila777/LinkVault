import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import SideBar from "./SideBar";
import { useState } from "react";

export default function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  return (
    <div className="flex min-h-screen">
      <SideBar isOpen={isSidebarOpen}/>
      <div className="flex-1">
        <Navbar onMenuClick={() => {
          setIsSidebarOpen(!isSidebarOpen)
        }}/>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
