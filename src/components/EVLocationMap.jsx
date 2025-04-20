import React, { useEffect, useState } from "react";
import EVCardList from "./EVCardList.jsx";
import ShowMapLocation from "./ShowMapLocation.jsx";
import EVStationCard from "./EVStationCard.jsx";
import { Link } from "react-router-dom";
import EVStation from "../api/evstation.js";

// Function to generate random Cardiff coordinates
const getRandomCardiffCoordinates = () => {
  const minLat = 51.5;
  const maxLat = 51.52;
  const minLon = -3.25;
  const maxLon = -3.1;
  return {
    latitude: parseFloat(
      (minLat + Math.random() * (maxLat - minLat)).toFixed(6)
    ),
    longitude: parseFloat(
      (minLon + Math.random() * (maxLon - minLon)).toFixed(6)
    ),
  };
};

const EVLocationMap = () => {
  const [selectedEVStation, setSelectedEVStation] = useState(null);
  const [EVStationLst, setEVStationLst] = useState([]);
  const updateSelection = (item) => {
    setSelectedEVStation(item);
  };

  // Function to update selection when a marker is clicked
  const handleMarkerClick = (index) => {
    setSelectedEVStation(EVStationLst[index]);
  };
  useEffect(() => {
    const fetchData = async () => {
      const result = await EVStation.get();
      setEVStationLst(result);
    };
    fetchData();
  }, []);
  return (
    <div className="w-full h-screen flex flex-col py-1">
      <div className="flex flex-row justify-between">
        <h4 className="card-title text-2xl mb-4">EV Station</h4>
        <Link
          to="/add-station"
          className="py-2 px-2 my-1 bg-primary-500 text-white font-semibold rounded-md hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
          + Add new Station
        </Link>
      </div>
      <div className="flex flex-grow overflow-hidden pb-4">
        {/* Sidebar list of charging stations */}
        <EVCardList list={EVStationLst} updateSelection={updateSelection} />

        {/* Map container - Set as relative */}
        <div className="relative flex-grow bg-gray-800">
          {/* Show EV Station Card above the map - Set as absolute within the relative container */}
          {selectedEVStation && (
            <div className="absolute top-5 left-2 z-50 bg-white shadow-lg rounded-lg ">
              <EVStationCard
                EVStation={selectedEVStation}
                onClose={() => setSelectedEVStation(null)}
              />
            </div>
          )}

          {/* Map Component */}
          <ShowMapLocation
            coordinates={EVStationLst.map((station) => ({
              lat: station.geoCoordinates?.lat,
              lng: station.geoCoordinates?.lng,
            }))}
            onSelectEVStation={handleMarkerClick}
          />
        </div>
      </div>
    </div>
  );
};

export default EVLocationMap;
