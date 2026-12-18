import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import SideBar from "./SideBar";
import { useState } from "react";
import AddBookmarkModal from "../bookmarks/AddBookmarkModal";

export default function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => {
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };
  return (
    <div className="flex min-h-screen">
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}
      <SideBar isSidebarOpen={isSidebarOpen} />
      <div className="flex-1 min-w-0">
        <Navbar toggleSidebar={toggleSidebar} openModal={openModal} />
        <main>
          <Outlet />
        </main>
      </div>
      <AddBookmarkModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}
