import React, { useState, useEffect } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import apiKey from "../data/googleapikey.js";

const containerStyle = {
  width: "100%",
  height: "100vh",
};

const defaultIcon = "http://maps.google.com/mapfiles/ms/icons/orange-dot.png"; // Normal marker
const selectedIcon = "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"; // Highlighted marker

const ShowMapLocation = ({ coordinates = [], onSelectEVStation }) => {
  const [markerLocations, setMarkerLocations] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [mapCenter, setMapCenter] = useState({ lat: 51.4816, lng: -3.1791 }); // Initial Cardiff center

  // Update marker locations
  useEffect(() => {
    setMarkerLocations([...coordinates]);
  }, [coordinates]);

  if (!apiKey) {
    console.error("Google Maps API key is missing!");
    return <div>Error: Google Maps API key is not set.</div>;
  }

  return (
    <LoadScript googleMapsApiKey={apiKey}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={mapCenter} // Keep the center fixed
        zoom={12}>
        {markerLocations.map((coord, index) => (
          <Marker
            key={index}
            position={{ lat: coord.lat, lng: coord.lng }}
            icon={index === selectedIndex ? selectedIcon : defaultIcon}
            onClick={() => {
              setSelectedIndex(index); // Highlight the marker
              onSelectEVStation(index); // Notify parent component
            }}
          />
        ))}
      </GoogleMap>
    </LoadScript>
  );
};

export default ShowMapLocation;
