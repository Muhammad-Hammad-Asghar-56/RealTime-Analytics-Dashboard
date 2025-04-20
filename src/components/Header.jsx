

import { useLocation } from "react-router-dom";
import {
  RiSearchLine,
  RiNotification3Fill,
  RiSettings3Fill,
} from "react-icons/ri";
import { IoIosArrowDropdown } from "react-icons/io";

export function Header() {
  const location = useLocation();

  const pageTitles = {
    "/": "Home",
    "/accounts": "Accounts",
    "/alerts": "Alerts",
    "/devices": "Devices",
    "/communication": "Communication",
    "/payments": "Payments",
    "/analytics": "Analytics",
    "/settings": "Settings",
    "/users": "Users",
  };

  const activePage = pageTitles[location.pathname] || "Dashboard";

  return (
    <div className="flex items-center justify-between w-full bg-gray-900 text-white px-6 py-4 shadow-md ">
      {/* Active Page Title */}
      <h1 className="text-2xl font-bold text-blue-400 min-w-[180px]">{activePage}</h1>

      {/* Search Bar (Fixed Width to Prevent Movement) */}
      <div className="flex-1 flex items-center space-x-5 justify-center">
        <div className="relative w-72 min-w-[288px]">
          <input
            type="text"
            placeholder="Search here..."
            className="w-full text-sm p-2 pl-4 py-3 pr-10 bg-gray-800 text-white rounded-full border border-gray-600"
          />
          <RiSearchLine className="absolute right-6 top-[15px] text-gray-400" />
        </div>
        <div className="relative">
          <RiNotification3Fill className="text-gray-400 text-xl cursor-pointer" />
          <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-semibold w-5 h-5 flex items-center justify-center text-center rounded-full">
            16
          </span>
        </div>

        <RiSettings3Fill className="text-gray-400 text-xl cursor-pointer" />
      </div>

      {/* User Profile & Language Selection */}
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <div>
            <img className="w-8 h-8 rounded-full object-cover" src="./profile.webp" alt="" />
          </div>
          <div>
            <p className="text-gray-300 font-semibold leading-tight">Hersch</p>
            <p className="text-gray-500 text-sm leading-tight">hersch@gmail.com</p>
          </div>
        </div>

        <button className="px-5 py-2 bg-blue-600 text-white rounded-full flex items-center gap-2 cursor-pointer">
          EN
          <IoIosArrowDropdown />
        </button>
      </div>
    </div>
  );
}
