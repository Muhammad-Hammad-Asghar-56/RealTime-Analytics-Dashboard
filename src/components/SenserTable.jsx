import React, { useEffect, useState } from "react";
import trafficSensorData from "../data/TrafficSensorData.js";

const SenserTable = () => {
  const [sensorData, setSensorData] = useState(trafficSensorData);
  const increaseTraffic = () => {
    setSensorData((prevData) =>
      prevData.map((sensor) => {
        if (sensor.sensorStatus === "Active") {
          const randomIncrease = Math.floor(Math.random() * 150); // Random number between 0-10
          const newTrafficVolume = randomIncrease; // Add the random increase to the traffic volume
          let trafficLevel = "Low"; // Default to low
          if (newTrafficVolume > 100) {
            trafficLevel = "High"; // If volume is more than 100, set to High
          } else if (newTrafficVolume >= 50) {
            trafficLevel = "Medium"; // If volume is between 50 and 100, set to Medium
          }
          return {
            ...sensor,
            trafficVolume: newTrafficVolume,
            lastUpdated: new Date().toISOString().split("T")[1].slice(0, 8), // Update the timestamp
            trafficLevel: trafficLevel,
          };
        }
        return sensor;
      })
    );
  };

  // Simulate traffic increase every 5 seconds (adjustable)
  useEffect(() => {
    const interval = setInterval(increaseTraffic, 5000); // Update every 5 seconds
    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, []);
  const badge = {
    High: "danger",
    Medium: "info",
    Low: "success",
  };
  return (
    <div className="overflow-auto max-w-full">
      <table className="min-w-full border border-gray-200 shadow-sm rounded-lg text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="py-4 px-2 text-left">Sensor Id</th>
            <th className="py-4 px-2 text-left">Address</th>
            <th className="py-4 px-2 text-left">Traffic Vol</th>
            <th className="py-4 px-2 text-left">Traffic Level</th>
            <th className="py-4 px-2 text-left">Last Update</th>
          </tr>
        </thead>
        <tbody className="bg-white text-sm">
          {sensorData.map((traffic, index) => (
            <tr
              key={index}
              className={`border-b ${
                traffic.sensorStatus != "Active" && " text-gray-400"
              }`}>
              <td className="py-4 px-2">{traffic.sensorID}</td>
              <td className="py-4 px-2">
                <div className="text-xs font-semibold">{traffic.address}</div>
              </td>
              <td className=" px-2">{traffic.trafficVolume}</td>
              <td className="py-4  px-2 whitespace-normal">
                <span
                  className={`badge badge-${
                    traffic.sensorStatus !== "Active"
                      ? "diable"
                      : badge[traffic.trafficLevel]
                  }-light`}>
                  {traffic.trafficLevel}
                </span>
              </td>
              <td className="py-4  px-2">
                <span className={`py-1 text-xs font-semibold rounded`}>
                  {traffic.lastUpdated}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SenserTable;
