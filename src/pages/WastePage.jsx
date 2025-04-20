import React from "react";
import WasteTruckTable from "../components/WasteTruckTable";
import WasteBinHealthCard from "../components/WasteBinHealthCard";
import BinLocationMap from "../components/BinLocationMap";

const WastePage = () => {
  return (
    <div className="w-full px-4">
      {/* Section for Image, Health Card, and Table */}
      <div className="flex flex-col md:flex-row w-full gap-4">
        {/* Image and Health Card side by side on mobile */}
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-1/3">
          {/* Image Card */}
          <div className="card flex justify-center items-center p-4">
            <img
              src="./src/assets/images/bg-Img/image1.png"
              alt="Background"
              className="w-auto h-auto min-w-sm max-w-xs md:max-w-md"
            />
          </div>

          {/* WasteBin Health Card */}
          <div className="w-full max-w-md sm:w-1/2">
            <WasteBinHealthCard />
          </div>
        </div>

        {/* Waste Truck Table - Full width on mobile, shared space on large */}
        <div className="w-full">
          <WasteTruckTable />
        </div>
      </div>

      {/* Bin Location Map Section */}
      <div className="mt-6">
        <BinLocationMap />
      </div>
    </div>
  );
};

export default WastePage;
