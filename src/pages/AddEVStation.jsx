import React, { useState } from "react";
import InputField from "../components/InputField"; // Assuming you have InputField component
import ComboBox from "../components/ComboBox"; // Assuming you have ComboBox component
import { address, div, form } from "framer-motion/client";
import { RiCloseCircleLine, RiCloseLine } from "react-icons/ri";
import GeoLocation from "../api/geoLocation";
import api from "../data/googleapikey";
import EVStation from "../api/evstation";

const AddEVStation = () => {
  // State to handle form data
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    zip_code: "",
    distance_km: "",
    charger_types: [],
    number_of_ports: "",
    charging_speed_kW: "",
    per_kWh: "",
    time_based: "",
    operating_hours: "",
    amenities: [], // List of amenities
  });
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const geoCoordinates = await GeoLocation.getCoordinates(
      `${formData.address}, ${formData.city}, ${formData.zip_code}`,
      api
    );
    const data = {
      name: formData.name,
      location: {
        address: formData.address,
        city: formData.city,
        zip_code: formData.zip_code, // Include zip_code if necessary
      },
      geoCoordinates,
      distance_km: formData.distance_km,
      availability: formData.availability,
      details: {
        charger_types: formData.charger_types,
        number_of_ports: formData.number_of_ports,
        charging_speed_kW: formData.charging_speed_kW,
        pricing: {
          per_kWh: formData.per_kWh,
          time_based: formData.time_based,
        },
        operating_hours: formData.operating_hours,
        amenities: formData.amenities,
      },
    };
    const response = await EVStation.create(data);

    console.log("Response", response);
  };
  // State for the new amenity being added
  const [newAmenity, setNewAmenity] = useState("");

  // Handle input field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleChargerTypeChange = (e) => {
    const { value, checked } = e.target;
    setFormData((prev) => {
      let updatedChargerTypes = [...prev.charger_types];
      if (checked) {
        updatedChargerTypes.push(value); // Add to the list
      } else {
        updatedChargerTypes = updatedChargerTypes.filter(
          (type) => type !== value
        ); // Remove from the list
      }
      return { ...prev, charger_types: updatedChargerTypes };
    });
  };
  const handleRemoveAmenity = (index) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.filter((_, i) => i !== index), // Remove the amenity at the given index
    }));
  };
  // Handle adding new amenity
  const handleAddAmenity = () => {
    if (newAmenity.trim() !== "") {
      setFormData({
        ...formData,
        amenities: [...formData.amenities, newAmenity.trim()],
      });
      setNewAmenity(""); // Clear the input after adding
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault(); // Prevent form submission
      handleAddAmenity(); // Add the new amenity
    }
  };

  return (
    <div className="min-h-screen mx-auto w-full">
      <div className="w-full  bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">
          Add EV Charging Station
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <InputField
            label="Charging Station Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter station name"
          />

          <div className="grid grid-cols-3 gap-2">
            {/* Address, City, Zip */}
            <InputField
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter address"
            />

            <InputField
              label="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter city"
            />

            <InputField
              label="Zip Code"
              name="zip_code"
              value={formData.zip_code}
              onChange={handleChange}
              placeholder="Enter zip code"
            />
          </div>

          {/* Charger Types and Number of Ports */}

          {/* Charging Speed, Price per kWh, Time-Based Pricing */}
          <div className="grid grid-cols-3 gap-2">
            <InputField
              label="Charging Speed (kW)"
              name="charging_speed_kW"
              type="number"
              value={formData.charging_speed_kW}
              onChange={handleChange}
              placeholder="Enter charging speed"
            />

            <InputField
              label="Price per kWh"
              name="per_kWh"
              type="number"
              value={formData.per_kWh}
              onChange={handleChange}
              placeholder="Enter price per kWh"
            />

            <InputField
              label="Time-Based Pricing"
              name="time_based"
              value={formData.time_based}
              onChange={handleChange}
              placeholder="Enter time-based pricing"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <InputField
              label="Number of Ports"
              name="number_of_ports"
              type="number"
              value={formData.number_of_ports}
              onChange={handleChange}
              placeholder="Enter number of ports"
            />
            {/* Operating Hours */}
            <InputField
              label="Operating Hours"
              name="operating_hours"
              value={formData.operating_hours}
              onChange={handleChange}
              placeholder="Enter operating hours"
            />
          </div>
          <div className="mb-6">
            <label className="block mb-2 text-gray-700">Amenities</label>
            <div className="flex mb-2">
              <input
                type="text"
                value={newAmenity}
                onKeyDown={handleKeyDown}
                onChange={(e) => setNewAmenity(e.target.value)}
                className="w-full p-3 border !border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                placeholder="Enter an amenity"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {formData.amenities.map((amenity, index) => (
                <div className="flex flex-row items-center gap-1 px-4 py-2 bg-gray-200 rounded-full text-gray-700 hover:!bg-blue-500 hover:text-white">
                  <span key={index}>{amenity}</span>
                  <RiCloseLine
                    size={20}
                    onClick={(e) => handleRemoveAmenity(index)}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="mb-4">
            <label className="block mb-2 text-gray-700">Charger Types</label>
            <div className="flex flex-wrap gap-4">
              {["Level 1", "Level 2", "DC Fast Charging"].map((type) => (
                <div key={type} className="flex items-center">
                  <input
                    type="checkbox"
                    value={type}
                    checked={formData.charger_types.includes(type)}
                    onChange={handleChargerTypeChange}
                    className="mr-2"
                  />
                  <span className="ml-2 text-gray-700">{type}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 !bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
            Add
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddEVStation;
