import React from "react";
import bg from "../assets/images/bg-Img/traffic.png";
import Traffic from "../components/Traffic";
import StaticRouteMap from "../components/StaticRouteMap";
import SenserTable from "../components/SenserTable";
import TrafficSignalChanging from "../components/TafficSignalChanging";
const TrafficLight = () => {
  return (
    <div className="flex flex-row w-full h-full">
      <div className="flex flex-col items-center w-1/3">
        <img
          src={bg}
          alt="Traffic Light"
          style={{ width: "300px", height: "200px" }}
        />

        <SenserTable />
        {/* <TrafficSignalChanging /> */}
      </div>
      <div className="w-full">
        <StaticRouteMap />
      </div>
    </div>
  );
};

export default TrafficLight;
