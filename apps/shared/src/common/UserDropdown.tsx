import { useState, useRef, useEffect } from "react";
import { FaUser, FaCog, FaQuestionCircle, FaSignOutAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function UserDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={toggleDropdown}
        className="flex items-center gap-2 text-gray-700 focus:outline-none cursor-pointer"
      >
        <img
          src="https://i.pravatar.cc/40?img=19"
          alt="User"
          className="h-11 w-11 rounded-full"
        />
        <span className="font-medium text-sm">Musharof</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2  w-64 rounded-xl border border-gray-200 bg-white shadow-lg z-50">
          <div className="px-4 py-3 border-b border-gray-200">
            <p className="text-sm font-medium text-gray-900">Musharof Chowdhury</p>
            <p className="text-xs text-gray-500">randomuser@pimjo.com</p>
          </div>
          <ul className="flex flex-col gap-1 p-3 border-b border-gray-200">
            <li>
              <Link
                to="admin/profile"
                className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-gray-100"
              >
                <FaUser /> Edit Profile
              </Link>
            </li>
            <li>
              <Link
                to="/account"
                className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-gray-100"
              >
                <FaCog /> Account Settings
              </Link>
            </li>
            <li>
              <Link
                to="/support"
                className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-gray-100"
              >
                <FaQuestionCircle /> Support
              </Link>
            </li>
          </ul>
          <Link
            to="/admin"
            className="flex items-center gap-3 px-3 py-2 my-3 mx-3 text-sm text-gray-700 rounded-lg hover:bg-gray-100"
          >
            <FaSignOutAlt /> Sign Out
          </Link>
        </div>
      )}
    </div>
  );
}
