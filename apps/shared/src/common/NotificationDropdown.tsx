import { useState, useRef, useEffect } from "react";
import { FaBell, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

interface Notification {
  id: number;
  user: string;
  project: string;
  time: string;
  avatar: string;
  status: "success" | "error";
}

const notifications: Notification[] = [
  {
    id: 1,
    user: "Terry Franci",
    project: "Nganter App",
    time: "5 min ago",
    avatar: "https://i.pravatar.cc/40?img=29",
    status: "success",
  },
  {
    id: 2,
    user: "Alena Franci",
    project: "Nganter App",
    time: "8 min ago",
    avatar: "https://i.pravatar.cc/40?img=49",
    status: "success",
  },
  {
    id: 3,
    user: "Brandon Philips",
    project: "Nganter App",
    time: "1 hr ago",
    avatar: "https://i.pravatar.cc/40?img=69",
    status: "error",
  },
];

export default function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasNew, setHasNew] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
    setHasNew(false);
  };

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
        className="relative flex items-center justify-center h-11 w-11 rounded-full border border-gray-200 text-gray-500 hover:text-gray-700 hover:bg-gray-100"
      >
        {hasNew && (
          <span className="absolute top-0 right-0 h-2 w-2 bg-orange-400 rounded-full animate-ping"></span>
        )}
        <FaBell size={18} /> 
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 max-h-[480px] overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-lg z-50 p-3">
          <div className="flex justify-between items-center mb-3 pb-3 border-b border-gray-200">
            <h5 className="text-lg font-semibold text-gray-800">Notifications</h5>
            <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-gray-700">
              <FaTimes />
            </button>
          </div>
          <ul className="flex flex-col gap-2">
            {notifications.map((n) => (
              <li key={n.id} className="flex gap-3 items-start p-3 rounded-lg hover:bg-gray-100">
                <img
                  src={n.avatar}
                  alt={n.user}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex flex-col">
                  <span className="text-sm text-gray-700">
                    <span className="font-medium">{n.user}</span> requested permission to change{" "}
                    <span className="font-medium">{n.project}</span>
                  </span>
                  <span className="text-xs text-gray-400">{n.time}</span>
                </div>
              </li>
            ))}
          </ul>
          <Link
            to="/notifications"
            className="block mt-3 px-4 py-2 text-center text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 border border-gray-200"
          >
            View All Notifications
          </Link>
        </div>
      )}
    </div>
  );
}
