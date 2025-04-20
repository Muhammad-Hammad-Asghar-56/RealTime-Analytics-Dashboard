import React, { useState, useEffect } from "react";
import truckData from "../data/GarbageTruck";
import { RiSortAsc, RiSortDesc } from "react-icons/ri";

const WasteTruckTable = () => {
  const getRandomFiveElement = (list) => {
    if (!Array.isArray(list)) throw new Error("Input must be an array");

    // Fisher-Yates shuffle for better randomness
    let shuffled = [...list];
    for (let i = shuffled.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, 5);
  };

  const [trucks, setTruckData] = useState(
    getRandomFiveElement(truckData).map((truck) => ({
      ...truck,
      remainingTime: convertToSeconds(truck.estimated_time_until_collection),
    }))
  );
  const [sortBy, setSortBy] = useState(""); // Sorting field
  const [sortOrder, setSortOrder] = useState("asc"); // Sorting order

  // Convert "HH:MM:SS" into seconds
  function convertToSeconds(timeStr) {
    const [hours, minutes, seconds] = timeStr.split(":").map(Number);
    return hours * 3600 + minutes * 60 + seconds;
  }

  // Format seconds into "HH:MM:SS"
  function formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0"
    )}:${String(secs).padStart(2, "0")}`;
  }

  // Update countdown timer every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTruckData((prevTrucks) =>
        prevTrucks.map((truck) => ({
          ...truck,
          remainingTime: Math.max(truck.remainingTime - 1, 0),
        }))
      );
    }, 1000);

    return () => clearInterval(timer); // Cleanup interval on unmountS
  }, []);

  // Sorting function
  useEffect(() => {
    if (sortBy) {
      const sortedTrucks = [...trucks].sort((a, b) => {
        let valA, valB;
        switch (sortBy) {
          case "Truck_Id":
            valA = a.Truck_Id;
            valB = b.Truck_Id;
            break;
          case "fill_level":
            valA = a.fill_level;
            valB = b.fill_level;
            break;
          case "remainingTime":
            valA = a.remainingTime;
            valB = b.remainingTime;
            break;
          case "bin_location":
            valA = a.bin_location;
            valB = b.bin_location;
            break;
          case "scheduled_collection":
            valA = a.scheduled_collection;
            valB = b.scheduled_collection;
            break;
          default:
            return 0;
        }

        if (typeof valA === "string") {
          return sortOrder === "asc"
            ? valA.localeCompare(valB)
            : valB.localeCompare(valA);
        } else {
          return sortOrder === "asc" ? valA - valB : valB - valA;
        }
      });

      setTruckData(sortedTrucks);
    }
  }, [sortBy, sortOrder]);

  return (
    <div className="w-full">
      <div className="flex justify-between items-center px-4 py-3">
        <h6 className="text-lg font-semibold">Truck Status</h6>
        <div className="flex items-center gap-3 text-gray-900">
          {sortOrder === "asc" ? (
            <RiSortAsc
              onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
              size={20}
              className="cursor-pointer"
            />
          ) : (
            <RiSortDesc
              onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
              size={20}
              className="cursor-pointer"
            />
          )}
          <select
            className="form-input form-select shrink-0 h-10  rounded-md px-3"
            style={{ border: "1px solid #D5D5D5" }}
            onChange={(e) => setSortBy(e.target.value)}>
            <option value="" disabled selected>
              Sort By
            </option>
            <option value="fill_level">Level</option>
            <option value="remainingTime">Estimated Time</option>
            <option value="bin_location">Location</option>
            <option value="scheduled_collection">Next Collection</option>
          </select>
        </div>
      </div>

      <div className="overflow-auto max-w-full">
        <table className="min-w-full border border-gray-200 shadow-sm rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Truck Id</th>
              <th className="p-4 text-left">Level</th>
              <th className="p-4 text-left">Estimated Time</th>
              <th className="p-4 text-left">Location</th>
              <th className="p-4 text-left">Next Collection</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {trucks.map((truck, index) => (
              <tr key={index} className="border-b">
                <td className="p-4">{truck.Truck_Id}</td>
                <td className="p-4">
                  <div className="text-xs font-semibold">
                    {truck.fill_level}%
                  </div>
                  <div className="relative w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`absolute top-0 left-0 bottom-0 ${
                        truck.fill_level > 30 ? "bg-blue-500" : "bg-red-500"
                      } rounded-full`}
                      style={{ width: `${truck.fill_level}%` }}></div>
                  </div>
                </td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded ${
                      truck.remainingTime <= 3600
                        ? "bg-red-500 text-white"
                        : "bg-yellow-500 text-white"
                    }`}>
                    {formatTime(truck.remainingTime)}
                  </span>
                </td>
                <td className="p-4 whitespace-normal">{truck.bin_location}</td>
                <td className="p-4">{truck.scheduled_collection}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WasteTruckTable;
