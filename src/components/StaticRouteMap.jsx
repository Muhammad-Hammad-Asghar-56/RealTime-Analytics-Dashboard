// import React, { useState, useEffect } from "react";
// import {
//   useJsApiLoader,
//   GoogleMap,
//   DirectionsRenderer,
// } from "@react-google-maps/api";
// import apikey from "../data/googleapikey";

// // Static coordinates (Example: New York to Los Angeles)
// const origin = { lat: 44.7128, lng: -74.006 }; // New York City
// const destination = { lat: 40.74337, lng: -74.2897 }; // Los Angeles

// function StaticRouteMap() {
//   const { isLoaded } = useJsApiLoader({
//     googleMapsApiKey: apikey,
//     libraries: ["places"], // We don't need places library in this case
//   });

//   const [directionsResponse, setDirectionsResponse] = useState(null);

//   useEffect(() => {
//     if (isLoaded && window.google) {
//       const directionsService = new window.google.maps.DirectionsService();
//       const request = {
//         origin: origin,
//         destination: destination,
//         travelMode: window.google.maps.TravelMode.DRIVING,
//       };

//       directionsService.route(request, (results, status) => {
//         if (status === "OK") {
//           setDirectionsResponse(results);
//         } else {
//           console.error("Directions request failed due to " + status);
//         }
//       });
//     }
//   }, [isLoaded]);

//   if (!isLoaded) {
//     return <div>Loading...</div>;
//   }

//   return (
//     <div className="relative h-screen w-screen">
//       {/* Map */}
//       <GoogleMap
//         center={origin}
//         zoom={7} // Adjust zoom for better visibility of both locations
//         mapContainerStyle={{ width: "100%", height: "100%" }}
//         options={{
//           zoomControl: false,
//           streetViewControl: false,
//           mapTypeControl: false,
//           fullscreenControl: false,
//         }}>
//         {directionsResponse && (
//           <DirectionsRenderer directions={directionsResponse} />
//         )}
//       </GoogleMap>
//     </div>
//   );
// }

// export default StaticRouteMap;

import React, { useState, useEffect } from "react";
import {
  useJsApiLoader,
  GoogleMap,
  DirectionsRenderer,
} from "@react-google-maps/api";
import apikey from "../data/googleapikey";

// Static locations in Cardiff, UK
const origin = "Cardiff City Centre, Cardiff, UK"; // Cardiff City Centre
const destination = "Cardiff Bay, Cardiff, UK"; // Cardiff Bay
const center = { lat: 51.4816, lng: -3.1791 }; // Cardiff City Centre for map centering

function StaticRouteMap() {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: apikey,
    libraries: ["places"], // Included for consistency, though not used here
  });

  const [directionsResponse, setDirectionsResponse] = useState(null); // Primary route
  const [directionsResponseAlt, setDirectionsResponseAlt] = useState(null); // Alternative route
  const [distance, setDistance] = useState("");
  const [duration, setDuration] = useState("");
  const [distanceAlt, setDistanceAlt] = useState(""); // Alternative route distance
  const [durationAlt, setDurationAlt] = useState(""); // Alternative route duration
  const [shortestRoute, setShortestRoute] = useState(null); // Track shortest route

  useEffect(() => {
    if (isLoaded && window.google) {
      const directionsService = new window.google.maps.DirectionsService();
      const request = {
        origin: origin,
        destination: destination,
        travelMode: window.google.maps.TravelMode.DRIVING,
        provideRouteAlternatives: true, // Request alternative routes
      };

      directionsService.route(request, (results, status) => {
        if (status === "OK" && results.routes.length > 0) {
          // Set primary route
          setDirectionsResponse(results);
          setDistance(results.routes[0].legs[0].distance.text);
          setDuration(results.routes[0].legs[0].duration.text);

          // Set alternative route if available
          if (results.routes.length > 1) {
            const altResult = { ...results, routes: [results.routes[1]] };
            setDirectionsResponseAlt(altResult);
            setDistanceAlt(results.routes[1].legs[0].distance.text);
            setDurationAlt(results.routes[1].legs[0].duration.text);

            // Determine shortest route by distance
            const primaryDistance = results.routes[0].legs[0].distance.value;
            const altDistance = results.routes[1].legs[0].distance.value;
            setShortestRoute(
              primaryDistance < altDistance ? "primary" : "alternative"
            );
          } else {
            setDirectionsResponseAlt(null);
            setDistanceAlt("");
            setDurationAlt("");
            setShortestRoute("primary");
          }
        } else {
          console.error("Directions request failed due to " + status);
        }
      });
    }
  }, [isLoaded]);

  if (!isLoaded) {
    return <div className="text-center text-gray-500 p-4">Loading...</div>;
  }

  return (
    <div className="relative flex flex-col items-center h-full w-full overflow-hidden">
      {/* Map */}
      <div className="absolute inset-0 w-full h-full">
        <GoogleMap
          center={center}
          zoom={13} // Adjusted zoom for Cardiff area
          mapContainerStyle={{ width: "100%", height: "100%" }}
          options={{
            zoomControl: false,
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: false,
          }}>
          {directionsResponse && (
            <DirectionsRenderer
              directions={directionsResponse}
              options={{
                polylineOptions: {
                  strokeColor:
                    shortestRoute === "primary" ? "#22c55e" : "#ef4444", // Green-500 for shortest, Red-500 for other
                  strokeWeight: shortestRoute === "primary" ? 6 : 4,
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
                    shortestRoute === "alternative" ? "#22c55e" : "#3b82f6", // Green-500 for shortest, Blue-500 for other
                  strokeWeight: shortestRoute === "alternative" ? 6 : 4,
                },
              }}
            />
          )}
        </GoogleMap>
      </div>

      {/* Route Info */}
      <div className="relative left-0 top-0 p-4 m-4 bg-white rounded-lg shadow-md w-full max-w-2xl z-10">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          Routes from Cardiff City Centre to Cardiff Bay
        </h2>
        <div className="text-gray-700">
          {distance && (
            <span>
              Primary Route: {distance}, {duration}{" "}
              {shortestRoute === "primary" && (
                <span className="text-green-600 font-semibold">(Shortest)</span>
              )}
            </span>
          )}
          {distanceAlt && (
            <span className="block mt-1">
              Alternative Route: {distanceAlt}, {durationAlt}{" "}
              {shortestRoute === "alternative" && (
                <span className="text-green-600 font-semibold">(Shortest)</span>
              )}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default StaticRouteMap;
