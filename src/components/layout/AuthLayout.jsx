import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <main className="min-h-screen flex w-full px-6 py-10 lg:px-4 lg:py-8 dark:bg-[#020618] items-center justify-center">
      <div className="w-full max-w-md">
        <Outlet />
      </div>
    </main>
  );
}
