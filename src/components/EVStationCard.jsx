import React from "react";
import {
  RiCloseFill,
  RiPlug2Fill,
  RiMapPin2Fill,
  RiSpeedFill,
  RiMoneyDollarCircleFill,
  RiTimeFill,
  RiCheckboxCircleFill,
  RiDirectionLine,
  RiClockwise2Fill,
  RiTimeLine,
  RiVipFill,
} from "react-icons/ri";
import Chart from "react-apexcharts";
import { Link, useNavigate } from "react-router-dom";
const isInTime = (operating_hours) => {
  try {
    // Get the current time
    const currentTime = new Date();
    const currentTimeClone = new Date(currentTime); // Clone currentTime to avoid modification

    // Define helper function to parse time string into a Date object
    const parseTime = (timeStr) => {
      const [hours, minutes] = timeStr.split(":").map(Number);
      const time = new Date(currentTimeClone.setHours(hours, minutes, 0, 0)); // Use cloned time
      return time;
    };

    // Split the operating hours into start and end times
    const [startTime, endTime] = operating_hours.split(" - ");

    // Parse the start and end times into Date objects
    const [startHour, startMeridiem] = startTime.split(" ");
    const [endHour, endMeridiem] = endTime.split(" ");

    // Adjust times to ensure they are correctly set to AM/PM
    const getDateWithAdjustedTime = (hour, meridiem) => {
      let date = new Date(currentTimeClone); // Clone current time to avoid modification
      let adjustedHour = parseInt(hour);
      if (meridiem === "PM" && adjustedHour !== 12) {
        adjustedHour += 12; // Convert PM hour to 24-hour format
      }
      if (meridiem === "AM" && adjustedHour === 12) {
        adjustedHour = 0; // Convert 12 AM to 00:00
      }
      date.setHours(adjustedHour, 0, 0, 0);
      return date;
    };

    const startDate = getDateWithAdjustedTime(startHour, startMeridiem);
    const endDate = getDateWithAdjustedTime(endHour, endMeridiem);

    // Check if the current time falls within the start and end times
    return currentTime >= startDate && currentTime <= endDate;
  } catch (e) {
    console.log(operating_hours);
    console.log(e);
  }
};

const EVStationCard = ({ EVStation, onClose }) => {
  const { location, geoCoordinates, distance_km, availability, details } =
    EVStation;
  console.log(EVStation);
  const navigate = useNavigate();
  // Calculate the occupied and available slots
  const total_slots = 12; // Example: you can set this as per your logic or available data
  const available_slots = total_slots - details.number_of_ports; // Example logic: calculate available slots
  const occupied_slots = total_slots - available_slots;

  const maxSpeed = 250;
  const getSpeedometerColor = (speed) => {
    if (speed < 100) return "#FF5733"; // Red for low speed
    if (speed < 175) return "#FACC15"; // Yellow for medium speed
    return "#4CAF50"; // Green for high speed
  };

  const speedometerChartOptions = (chargingSpeed) => ({
    chart: {
      type: "radialBar",
    },
    colors: [getSpeedometerColor(chargingSpeed)],
    plotOptions: {
      radialBar: {
        startAngle: -90, // Start at -90 degrees
        endAngle: 90, // End at 90 degrees (semi-circle)
        track: {
          background: "#E5E7EB", // Light gray track
          strokeWidth: "100%",
        },
        hollow: {
          size: "60%",
        },
        dataLabels: {
          name: { show: false }, // Hide default name
          value: {
            fontSize: "22px",
            color: "#333",
            formatter: function (val) {
              return `${Math.round((val / 100) * maxSpeed)} kW`; // Convert % to kW
            },
          },
        },
      },
    },
    stroke: {
      lineCap: "round",
    },
  });

  return (
    <div className="card border-2 min-w-sm w-80 h-full mb-0 !border-gray-300 p-4 shadow-lg rounded-lg bg-white">
      {/* Header: Station Name & Close Button */}
      <div className="flex justify-between items-center border-b-2 !border-gray-200 pb-2">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          {EVStation.name} -{" "}
          {isInTime(details.operating_hours) ? "Open" : "Closed"}
        </h3>
        <RiCloseFill
          className="cursor-pointer text-2xl transition-transform duration-200 hover:scale-125 text-gray-600"
          onClick={onClose}
        />
      </div>
      {/* Location & Distance */}
      <p className="text-sm text-gray-500 mt-2 flex items-center gap-2 mb-2">
        <RiMapPin2Fill className="text-gray-500 mr-1" size={20} />
        <span className="font-bold">
          {location.address}, {location.city} - {location.zip_code}
        </span>
      </p>
      {/* <p className="flex flex-row gap-2 ">
        <RiDirectionLine className="text-gray-500 mr-1" size={20} />
        <span className="font-bold">{distance_km} km away</span>
      </p> */}
      {/* Charging Slots Status */}
      <div className="mt-3">
        <p className="font-medium text-gray-600 mb-2 flex items-center">
          Charging Slots:
        </p>
        <div className="flex gap-1 flex-wrap">
          {/* Taken Slots (Blue) */}
          {[...Array(occupied_slots)].map((_, index) => (
            <RiPlug2Fill
              key={`taken-${index}`}
              className="text-blue-500 text-2xl"
            />
          ))}
          {/* Available Slots (Gray) */}
          {[...Array(available_slots)].map((_, index) => (
            <RiPlug2Fill
              key={`available-${index}`}
              className="text-gray-400 text-2xl"
            />
          ))}
        </div>
      </div>
      {/* Charging Speed & Pricing */}
      <div className="mt-3 space-y-1">
        <p className="text-sm flex items-center">
          <Chart
            options={speedometerChartOptions(details.charging_speed_kW)}
            series={[(details.charging_speed_kW / maxSpeed) * 100]}
            type="radialBar"
            height={150}
          />
        </p>
        <p className="text-sm flex items-center gap-2">
          <strong>Pricing:</strong>{" "}
          <span>${details.pricing.per_kWh} per kWh</span>
        </p>
      </div>
      {/* Real-time Status */}
      <div className="mt-3">
        <p className="text-sm flex items-center gap-2">
          <strong>Estimated Wait Time: </strong>
          <span>{details.operating_hours}</span>
        </p>
      </div>
      <div className="mt-3">
        <p className="text-sm flex items-center gap-2">
          <strong>Charger Types:</strong>
          <span>{details.charger_types.join(" / ")}</span>
        </p>
      </div>
      {/* Operating Hours and Amenities */}
      <div className="mt-3">
        <p className="text-sm flex items-center gap-2">
          <RiTimeLine />
          <span>{details.operating_hours}</span>
        </p>
        <p className="text-sm flex items-center gap-2">
          <RiVipFill />
          <span>{details.amenities.join(" / ")}</span>
        </p>
      </div>
      <button
        onClick={() => navigate(`/recharge/${EVStation._id}`)}
        className="w-full mt-2 py-3 !bg-blue-500 text-white font-semibold rounded-md  focus:outline-none focus:ring-2 focus:ring-blue-500">
        Charge
      </button>
    </div>
  );
};

export default EVStationCard;
