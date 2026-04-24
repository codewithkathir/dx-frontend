import { Outlet } from "react-router-dom";
import AppHeader from "./AppHeader";
import AppSidebar from "./AppSidebar";

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <AppSidebar />

      <div className="ml-[72px]">
        <AppHeader />

        <main className="p-6 mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
