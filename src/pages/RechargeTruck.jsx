import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import EVStation from "../api/evstation"; // Assuming EVStation API is already set up for getting data
import {
  RiTimeFill,
  RiBatteryChargeFill,
  RiMoneyDollarCircleFill,
} from "react-icons/ri";
import trucks from "../data/GarbageTruck";
import Billing from "../api/Billing";

const RechargeTruck = () => {
  const { evId } = useParams();
  const [station, setStation] = useState(null);
  const [chargingType, setChargingType] = useState("");
  const [kWh, setKWh] = useState("");
  const [hours, setHours] = useState("");
  const [totalPrice, setTotalPrice] = useState(0);
  const [selectedTruck, setSelectedTruck] = useState(trucks[0]);

  // Fetch the charging station details based on `evId`
  useEffect(() => {
    const fetchData = async () => {
      let stations = await EVStation.get();
      stations = stations.filter((item) => item._id === evId);
      setStation(stations[0]);
    };
    fetchData();
  }, [evId]);

  // Function to handle price calculation dynamically based on selected type and units
  useEffect(() => {
    if (!station) return;

    const { pricing } = station.details;

    if (chargingType === "kWh" && kWh) {
      // Calculate price based on kWh
      const price = pricing.per_kWh * parseFloat(kWh);
      setTotalPrice(price);
    } else if (chargingType === "hours" && hours) {
      // Calculate price based on time-based pricing
      const price = pricing.time_based * parseFloat(hours);
      setTotalPrice(price);
    } else {
      setTotalPrice(0); // Reset price if no valid inputs
    }
  }, [chargingType, kWh, hours, station]);

  // Handle truck click and show its details
  const handleTruckClick = (truck) => {
    setSelectedTruck(truck);
  };
  const navigate = useNavigate();
  const handleBill = async () => {
    if (selectedTruck && station) {
      // Collect the data to send
      const data = {
        kWh: kWh,
        truckId: selectedTruck.Truck_Id,
        stationId: station._id,
        stationName: station.name,
        bill: totalPrice.toFixed(2),
      };
      await Billing.create(data);
      navigate("/blockchain-transaction");
    } else {
      alert("Please select a truck and enter the required data.");
    }
  };
  return (
    <div className="!w-full min-h-screen overflow-y-scroll">
      <div className="p-4">
        {/* Check if the station data is available */}
        {station ? (
          <>
            <h2 className="text-xl font-semibold mb-4">
              Charging Station: {station.name}
            </h2>

            {/* Display Station Information */}
            <div className="my-6">
              <h3 className="font-medium text-lg">Station Information</h3>
              <p className="flex items-center gap-2 mt-2">
                <RiBatteryChargeFill size={20} /> Charging Speed:{" "}
                {station.details.charging_speed_kW} kW
              </p>
              <p className="flex items-center gap-2 mt-2">
                <RiMoneyDollarCircleFill size={20} /> Price: ${" "}
                {station.details.pricing.per_kWh} per kWh
              </p>
              <p className="flex items-center gap-2 mt-2">
                <RiTimeFill size={20} /> Operating Hours:{" "}
                {station.details.operating_hours}
              </p>
            </div>

            {/* List of Trucks */}
            <div className="grid grid-cols-2 gap-2">
              <div className="mt-6">
                <h3 className="font-medium text-lg">Available Trucks</h3>
                <div className="mt-2 border py-2 max-h-[200px] overflow-y-scroll">
                  {trucks.map((truck, index) => (
                    <div
                      key={index}
                      className={`p-2 border border-y-gray-300 ${
                        truck.Truck_Id === selectedTruck.Truck_Id
                          ? "!bg-blue-500 text-white"
                          : ""
                      } cursor-pointer hover:bg-gray-100`}
                      onClick={() => handleTruckClick(truck)}>
                      {truck.Truck_Id} - {truck.bin_location}
                    </div>
                  ))}
                </div>
              </div>

              {/* Display Selected Truck's Details */}
              {selectedTruck && (
                <div className="mt-16 p-4 border border-gray-300 rounded-md bg-gray-50">
                  <h4 className="font-medium text-lg">Truck Details</h4>
                  <p>Truck ID: {selectedTruck.Truck_Id}</p>
                  <p>Bin Location: {selectedTruck.bin_location}</p>
                  <p>Fill Level: {selectedTruck.fill_level}%</p>
                  <p>
                    Estimated Time Until Collection:{" "}
                    {selectedTruck.estimated_time_until_collection}
                  </p>
                  <p>
                    Scheduled Collection: {selectedTruck.scheduled_collection}
                  </p>
                </div>
              )}
            </div>
          </>
        ) : (
          <div>Loading...</div>
        )}

        {/* Charging Type and Price Calculation */}
        <div className="w-full mt-6">
          <h3 className="font-medium text-lg">Select Charging Type</h3>
          <div className="flex flex-row w-full">
            <div className="mb-6 w-full">
              <select
                className="p-2 w-full border border-gray-300 rounded-md mt-2"
                value={chargingType}
                onChange={(e) => setChargingType(e.target.value)}>
                <option value="">Select charging type</option>
                <option value="kWh">kWh</option>
                <option value="hours">Time-based (hours)</option>
              </select>
            </div>
          </div>

          {/* Input for kWh or hours */}
          {chargingType === "kWh" && (
            <div className="mb-6 w-full">
              <label className="block text-sm font-medium">
                Enter the number of kWh
              </label>
              <input
                type="number"
                className="p-2  w-full border border-gray-300 rounded-md mt-2"
                value={kWh}
                onChange={(e) => setKWh(e.target.value)}
                placeholder="e.g. 5 kWh"
              />
            </div>
          )}

          {chargingType === "hours" && (
            <div className="mb-6">
              <label className="block text-sm font-medium">
                Enter the number of hours
              </label>
              <input
                type="number"
                className="p-2 border border-gray-300 rounded-md mt-2"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                placeholder="e.g. 2 hours"
              />
            </div>
          )}

          {/* Display total price */}
          {totalPrice > 0 && (
            <div className="mt-6">
              <h3 className="text-xl font-semibold mb-2">Bill:</h3>
              <button
                onClick={handleBill}
                className="w-full py-3 !bg-blue-500 text-white font-semibold rounded-md  focus:outline-none focus:ring-2 focus:ring-blue-500">
                Pay {totalPrice.toFixed(2)} £
              </button>
            </div>
          )}
        </div>
      </div>{" "}
    </div>
  );
};

export default RechargeTruck;
