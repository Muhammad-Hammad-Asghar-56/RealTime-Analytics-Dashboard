import React, { useState } from "react";
import Chart from "react-apexcharts";
import WasteBinHealthStatusData from "../data/WasteBinHealthStatusData.js";

const WasteBinHealthResult = ({ binData }) => {
  const chartOptions = {
    series: [binData.health], // Dynamic health value
    chart: {
      type: "radialBar",
      height: 200,
    },
    colors: ["#155dfc"],
    plotOptions: {
      radialBar: {
        track: {
          background: "#795DED",
          opacity: 0.1,
          margin: 6,
        },
        dataLabels: {
          showOn: "always",
          name: {
            fontSize: "14px",
            fontWeight: 500,
            show: true,
          },
          value: {
            show: true,
            fontSize: "12px",
            color: "#555",
            formatter: function (val) {
              return val + "%";
            },
          },
        },
      },
    },
    stroke: {
      lineCap: "round",
    },
    labels: ["Health"],
  };

  return (
    <div className="bg-white w-full shadow-lg rounded-lg py-4 w-72">
      <h4 className="text-lg font-semibold">{binData.location}</h4>
      <div className="mt-4 flex justify-center items-center">
        <Chart
          options={chartOptions}
          series={chartOptions.series}
          type="radialBar"
          height={200}
        />
      </div>
    </div>
  );
};

const WasteBinHealthCard = () => {
  const [selectedBin, setSelectedBin] = useState(WasteBinHealthStatusData[0]);
  const handleSelectionChange = (e) => {
    const selectedLocation = e.target.value;
    const foundBin = WasteBinHealthStatusData.find(
      (bin) => bin.location === selectedLocation
    );
    setSelectedBin(foundBin);
  };
  return (
    <div className="py-5">
      <div className="w-full flex-row">
        <h6 className="card-title">Bin Health Status</h6>

        <select
          className="form-input w-full form-select shrink-0 h-10 border rounded-md px-3"
          style={{ border: "1px solid #D5D5D5" }}
          onChange={handleSelectionChange}
          value={selectedBin.location}>
          {WasteBinHealthStatusData.map((bin) => (
            <option key={bin.location} value={bin.location}>
              {bin.location}
            </option>
          ))}
        </select>

        {/* Display Only the Selected Bin's Chart */}
        <WasteBinHealthResult binData={selectedBin} />
      </div>
    </div>
  );
};

export default WasteBinHealthCard;
