import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <main className="min-h-screen flex dark:bg-[#020618] items-center justify-center">
      <div className="w-full max-w-md">
        <Outlet />
      </div>
    </main>
  );
}
