import React, { useState } from "react";
import binLocationData from "../data/BinLocationData.js";
import "./css/battery.css";

const BinLocationMap = () => {
  const [selectedMap, setSelectedBin] = useState(null);

  return (
    <div className="card px-0">
      <h6 className="card-title">Bin Location</h6>
      <div className="w-full flex flex-row mt-4 gap-10">
        <div className="max-h-[500px] w-1/4 smooth-scrollbar overflow-y-auto">
          <ul className="space-y-3 text-sm leading-none">
            {binLocationData.map((item, index) => {
              // Determine battery color based on health level
              const batteryColor =
                item.health < 20
                  ? "#f44336" // Red (< 20%)
                  : item.health < 60
                  ? "#ffc107" // Yellow (20% - 60%)
                  : "#4caf50"; // Green (≥ 60%)

              return (
                <li key={index}>
                  <div
                    className="flex items-center flex-grow hover:bg-primary-100/50 dark:hover:bg-dark-icon p-2 rounded-md border !border-gray-300"
                    onClick={() => setSelectedBin(item)}>
                    <div className="pl-3 flex-grow">
                      <h6 className="text-xs leading-none text-heading font-bold">
                        {item.bin_id}
                      </h6>
                      <p className="font-light mt-1 text-xs leading-none text-gray-500 dark:text-dark-text">
                        {item.address}
                      </p>

                      {/* Battery Health Indicator */}
                      <div className="battery_icon mt-3">
                        <span className="w-full text-center z-1000">{`${item.health}%`}</span>
                        <div
                          className="charging_animation"
                          style={{
                            width: `${item.health}%`,
                            backgroundColor: batteryColor,
                          }}></div>
                      </div>
                    </div>
                    {/* Right Arrow Icon */}
                    <i className="ri-arrow-right-s-line text-gray-500 dark:text-dark-text ms-auto"></i>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right Panel: Shows selected bin details */}
        {selectedMap && (
          <div className="relative flex-1 h-[450px]">
            {/* Google Map as Background */}

            <iframe
              src={selectedMap.locationSrc}
              className="absolute top-0 left-0 w-full h-full"
              style={{ border: "0" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"></iframe>

            {/* Selected Bin Card Overlay */}
            <div
              className="absolute top-2 left-2 bg-white rounded-md shadow-lg p-4 border border-gray-300"
              style={{
                maxWidth: "300px",
                maxHeight: "320px",
                minWidth: "350px",
              }}>
              {/* Bin Image */}
              <div className="bg-gray-300 flex justify-center rounded-md">
                <img
                  src={selectedMap.bin_img}
                  alt="Bin"
                  className="max-h-[100px] rounded-md"
                />
              </div>

              {/* Bin Details */}
              <div className="mt-3">
                <h5 className="font-semibold text-lg">{selectedMap.bin_id}</h5>
                <p className="text-gray-600">{selectedMap.address}</p>

                {/* Battery Health Indicator */}
                <div className="battery_icon mt-4 relative z-0">
                  <span className="absolute w-full text-center text-xs font-bold z-1000">{`${selectedMap.health}%`}</span>
                  <div
                    className="charging_animation"
                    style={{
                      width: `${selectedMap.health}%`,
                      backgroundColor:
                        selectedMap.health < 20
                          ? "#f44336"
                          : selectedMap.health < 60
                          ? "#ffc107"
                          : "#4caf50",
                    }}></div>
                </div>

                <p className="text-sm mt-2">
                  Battery Health: <strong>{selectedMap.health}%</strong>
                </p>

                <button className="w-full mt-3">
                  <span class="badge badge-info-solid b-solid rounded-lg group/b-counter w-full">
                    Share Location
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(BinLocationMap);
