import { useState, useRef, useEffect } from "react";
import { Link } from "react-router";
import NotificationDropdown from "@shared/src/common/NotificationDropdown";
import UserDropdown from "@shared/src/common/UserDropdown";
// import { ThemeToggleButton } from "./ThemeToggleButton";

export default function AppHeader() {
  const [isApplicationMenuOpen, setApplicationMenuOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const toggleApplicationMenu = () => setApplicationMenuOpen(!isApplicationMenuOpen);

  // Shortcut ⌘/Ctrl + K to focus search input
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 flex w-full bg-white border-b border-gray-200 z-50">
      <div className="flex lg:flex-row items-center justify-between w-full px-6 py-3">
        {/* Left Section */}
        <div className="text-xl font-semibold">
          Admin Dashboard
        </div>

        {/* Right Section */}
        <div
          className={`flex items-center gap-2 mt-4 lg:flex lg:mt-0`}
        >
          {/* <ThemeToggleButton />*/}
          <NotificationDropdown /> 
          <UserDropdown />
        </div>
      </div>
    </header>
  );
}
