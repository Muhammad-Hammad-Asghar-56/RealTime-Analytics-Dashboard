import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  RiBatteryChargeFill,
  RiTrafficLightLine,
  RiBankFill,
  RiTruckFill,
  RiBnbFill,
  RiMenuFoldFill,
  RiMenuUnfoldFill,
  RiLogoutBoxLine,
} from "react-icons/ri";
import { resetUser } from "../redux/reducers/userSlice";
import { useDispatch } from "react-redux";
export default function Sidebar({ collapsed = false, setCollapsed }) {
  // const [collapsed, setCollapsed] = useState(false);
  const dispatch = useDispatch();

  return (
    <div
      className={`h-screen shadow-xl border-gray-700 transition-all duration-300 
                  ${
                    collapsed ? "w-20 p-5" : "w-72 p-6"
                  } rounded-r-3xl flex flex-col justify-between`}>
      {/* Top Section */}
      <div>
        <div className="flex flex-row justify-between items-center">
          {/* Logo Section (Visible only when expanded) */}
          {!collapsed && (
            <div className="px-4">
              <span className="text-lg font-bold text-gray-700">Dashboard</span>
            </div>
          )}

          {/* Sidebar Toggle Button */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-gray-600 hover:text-blue-500 cursor-pointer">
            {collapsed ? (
              <RiMenuUnfoldFill size={24} />
            ) : (
              <RiMenuFoldFill size={24} />
            )}
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className={`flex flex-col  mt-10`}>
          {[
            { label: "Waste Management", icon: RiTruckFill, path: "/" },
            {
              label: "EV Stations",
              icon: RiBatteryChargeFill,
              path: "/ev-station",
            },
            {
              label: "Traffic Sensors",
              icon: RiTrafficLightLine,
              path: "/traffic-sensor",
            },
            { label: "Diagram", icon: RiBnbFill, path: "/methodology" },
            {
              label: "Transactions",
              icon: RiBankFill,
              path: "/blockchain-transaction",
            },
          ].map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 p-3 rounded-lg text-lg font-medium transition-all group 
                ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-400 hover:bg-gray-300 hover:text-gray-900 hover:shadow-sm"
                }`
              }>
              <item.icon className="text-xl transition group-hover:scale-110" />
              {!collapsed && (
                <span className="transition-all duration-100 text-nowrap">
                  {item.label}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom Section (Logout / User Info) */}
      <div className="pb-6">
        <button
          onClick={() => {
            dispatch(resetUser());
          }}
          className="flex items-center gap-4 p-3 rounded-lg text-lg font-medium transition-all group relative text-gray-400 hover:bg-gray-800 hover:text-white hover:shadow-lg">
          <RiLogoutBoxLine className="text-xl transition group-hover:scale-110" />
          {!collapsed && (
            <span className="transition-all duration-200">Logout</span>
          )}
        </button>
      </div>
    </div>
  );
}
