import React, { useState } from "react";

const TrafficSignalChanging = () => {
  // State to manage traffic signals and selected signal
  const [trafficSignals, setTrafficSignals] = useState([
    { id: 1, location: "Cardiff City Centre", status: "Red" },
    { id: 2, location: "Cardiff Bay", status: "Green" },
    { id: 3, location: "Bute Park", status: "Red" },
    { id: 4, location: "Roath Park", status: "Green" },
  ]);
  const [selectedSignal, setSelectedSignal] = useState(null);

  // Function to toggle the traffic signal status
  const toggleSignal = () => {
    setTrafficSignals((prevData) =>
      prevData.map((signal) =>
        signal.id === selectedSignal.id
          ? {
              ...signal,
              status: signal.status === "Red" ? "Green" : "Red",
            }
          : signal
      )
    );
  };

  return (
    <div className="flex shadow-sm border text-sm">
      {/* Left Side: Traffic Signal List */}
      <div className="w-1/3">
        <h2 className="text-sm font-semibold mb-4">Traffic Signals</h2>
        <ul className="space-y-4">
          {trafficSignals.map((signal) => (
            <li
              key={signal.id}
              className="cursor-pointer"
              onClick={() => setSelectedSignal(signal)}>
              <div
                className={`p-2 rounded border shadow-sm ${
                  selectedSignal?.id === signal.id ? "bg-blue-200" : ""
                }`}>
                {signal.location}
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Right Side: Traffic Light SVG and Toggle */}
      <div className="w-2/3">
        {selectedSignal ? (
          <div>
            <h3 className="text-sm font-semibold mb-4">
              {selectedSignal.location} Traffic Light
            </h3>
            {/* SVG for traffic light */}
            <div className="flex flex-col items-center">
              <svg
                width="100"
                height="100"
                viewBox="0 0 100 300"
                xmlns="http://www.w3.org/2000/svg">
                {/* Top Red light */}
                <circle
                  cx="50"
                  cy="50"
                  r="30"
                  fill={selectedSignal.status === "Red" ? "red" : "gray"}
                />
                {/* Middle Yellow light */}
                <circle
                  cx="50"
                  cy="150"
                  r="30"
                  fill={selectedSignal.status === "Yellow" ? "yellow" : "gray"}
                />
                {/* Bottom Green light */}
                <circle
                  cx="50"
                  cy="250"
                  r="30"
                  fill={selectedSignal.status === "Green" ? "green" : "gray"}
                />
              </svg>
            </div>
          </div>
        ) : (
          <div>Select a traffic signal from the list</div>
        )}
      </div>
    </div>
  );
};

export default TrafficSignalChanging;
