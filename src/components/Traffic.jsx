import React, { useState, useEffect } from "react";
import Chart from "react-apexcharts"; // Unused in this component, can be removed if not needed
import {
  GoogleMap,
  LoadScript,
  DirectionsService,
  DirectionsRenderer,
} from "@react-google-maps/api";
import apiKey from "../data/googleapikey";

const Traffic = () => {
  const [trafficLevel, setTrafficLevel] = useState("Low"); // Dynamic Traffic Status
  const [vehicleCount, setVehicleCount] = useState(0);
  const [directionsResponse, setDirectionsResponse] = useState(null); // Primary route
  const [directionsResponseAlt, setDirectionsResponseAlt] = useState(null); // Alternative route
  const [shortestRoute, setShortestRoute] = useState(null); // To track shortest route

  useEffect(() => {
    // Simulate live vehicle count updates
    const interval = setInterval(() => {
      const randomCount = Math.floor(Math.random() * 100); // Random vehicle count
      setVehicleCount(randomCount);

      if (randomCount < 30) setTrafficLevel("Low");
      else if (randomCount < 70) setTrafficLevel("Medium");
      else setTrafficLevel("High");
    }, 60000); // Updates every minute

    return () => clearInterval(interval);
  }, []);

  // Handle Google Maps Directions API
  useEffect(() => {
    const directionsService = new window.google.maps.DirectionsService();
    const origin = "New York, NY";
    const destination = "Brooklyn, NY";

    // Fetch routes with alternatives
    directionsService.route(
      {
        origin,
        destination,
        travelMode: "DRIVING",
        provideRouteAlternatives: true,
      },
      (result, status) => {
        if (status === "OK" && result.routes.length > 1) {
          // Set primary route (first route)
          setDirectionsResponse(result);

          // Set alternative route (second route)
          const altResult = { ...result, routes: [result.routes[1]] }; // Take the second route
          setDirectionsResponseAlt(altResult);

          // Determine the shortest route by distance
          const primaryDistance = result.routes[0].legs[0].distance.value; // Distance in meters
          const altDistance = result.routes[1].legs[0].distance.value;
          setShortestRoute(
            primaryDistance < altDistance ? "primary" : "alternative"
          );
        } else if (status === "OK") {
          // If only one route, set it as primary and mark it shortest
          setDirectionsResponse(result);
          setShortestRoute("primary");
        }
      }
    );
  }, []);

  return (
    <div className="w-full h-screen bg-gray-900 text-white p-6">
      {/* Live Traffic Density */}
      <div className="p-4 bg-gray-800 rounded-lg text-center">
        <h2 className="text-xl font-semibold">🚦 Live Traffic Density</h2>
        <p
          className={`text-3xl font-bold mt-2 ${
            trafficLevel === "Low"
              ? "text-green-400"
              : trafficLevel === "Medium"
              ? "text-yellow-400"
              : "text-red-500"
          }`}>
          {trafficLevel}
        </p>
      </div>

      {/* Sensor Readings */}
      <div className="mt-6 p-4 bg-gray-800 rounded-lg text-center">
        <h2 className="text-xl font-semibold">🔄 Sensor Readings</h2>
        <p className="text-3xl font-bold text-blue-400">
          {vehicleCount} Vehicles/Min
        </p>
      </div>

      {/* Alternative Routes Map */}
      <div className="mt-6 p-4 bg-gray-800 rounded-lg">
        <h2 className="text-xl font-semibold text-center">
          🗺️ Alternative Routes
        </h2>
        <LoadScript googleMapsApiKey={apiKey}>
          <GoogleMap
            mapContainerStyle={{ width: "100%", height: "400px" }}
            center={{ lat: 40.7128, lng: -74.006 }} // New York coordinates
            zoom={11}>
            {directionsResponse && (
              <DirectionsRenderer
                directions={directionsResponse}
                options={{
                  polylineOptions: {
                    strokeColor:
                      shortestRoute === "primary" ? "#00FF00" : "#FF0000", // Green for shortest, Red for other
                    strokeWeight: shortestRoute === "primary" ? 6 : 4, // Thicker for shortest
                  },
                }}
              />
            )}
            {directionsResponseAlt && (
              <DirectionsRenderer
                directions={directionsResponseAlt}
                options={{
                  polylineOptions: {
                    strokeColor:
                      shortestRoute === "alternative" ? "#00FF00" : "#0000FF", // Green for shortest, Blue for other
                    strokeWeight: shortestRoute === "alternative" ? 6 : 4, // Thicker for shortest
                  },
                }}
              />
            )}
          </GoogleMap>
        </LoadScript>
        {/* Route Info */}
        {directionsResponse && (
          <div className="mt-2 text-center">
            <p>
              Primary Route Distance:{" "}
              {directionsResponse.routes[0].legs[0].distance.text}{" "}
              {shortestRoute === "primary" && "(Shortest)"}
            </p>
          </div>
        )}
        {directionsResponseAlt && (
          <div className="mt-2 text-center">
            <p>
              Alternative Route Distance:{" "}
              {directionsResponseAlt.routes[0].legs[0].distance.text}{" "}
              {shortestRoute === "alternative" && "(Shortest)"}
            </p>
          </div>
        )}
      </div>

      {/* Smart Traffic Light Adjustments */}
      <div className="mt-6 p-4 bg-gray-800 rounded-lg text-center">
        <h2 className="text-xl font-semibold">
          🚥 Smart Traffic Light Adjustments
        </h2>
        <p className="mt-2 text-lg">
          {trafficLevel === "Low"
            ? "🟢 Green Signal Extended"
            : trafficLevel === "Medium"
            ? "⚠️ Balanced Signals"
            : "🔴 Red Signal Shortened"}
        </p>
      </div>
    </div>
  );
};

export default Traffic;
