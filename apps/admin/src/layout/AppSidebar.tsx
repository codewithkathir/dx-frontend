import React from "react";
import { Link, useLocation } from "react-router-dom";
import Tooltip from "@shared/src/components/ui/Tooltip";
import {
  GridIcon,
  CalenderIcon,
  UserCircleIcon,
  UsersIcon,
} from "@src/icons";

const navItems = [
  { name: "Dashboard", icon: <GridIcon />, path: "/admin/dashboard" },
  { name: "Employees", icon: <UsersIcon />, path: "/admin/employees" },
  { name: "Project", icon: <CalenderIcon />, path: "/admin/project" },
  { name: "Profile", icon: <UserCircleIcon />, path: "/admin/profile" },
];

const AppSidebar: React.FC = () => {
  const location = useLocation();

  return (
    <aside className="fixed top-0 left-0 z-40 h-screen w-[72px] bg-white border-r border-gray-200">
      {/* LOGO */}
      <div className="flex justify-center py-5">
        <Link to="/">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv5WfLgfHoaIHg8WX-6FwpGbHD3v9avw2jUQ&s"
            alt="Logo"
            className="h-8 w-8 object-contain"
          />
        </Link>
      </div>

      {/* NAVIGATION */}
      <nav className="flex flex-col items-center gap-2 py-3">
        {navItems.map((item) => {
          const active = location.pathname === item.path;

          return (
            <Tooltip
              key={item.name}
              label={item.name}
              placement="right"
            >
              <Link
                to={item.path}
                className={`
                  flex h-11 w-11 items-center justify-center rounded-lg
                  transition-colors
                  ${
                    active
                      ? "bg-blue-100 text-blue-600"
                      : "text-gray-500 hover:bg-gray-100"
                  }
                `}
              >
                {item.icon}
              </Link>
            </Tooltip>
          );
        })}
      </nav>
    </aside>
  );
};

export default AppSidebar;
