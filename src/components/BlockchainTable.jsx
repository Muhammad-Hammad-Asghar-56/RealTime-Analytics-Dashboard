import React, { useState, useEffect } from "react";
import { RiSortAsc, RiSortDesc } from "react-icons/ri";
import Chart from "react-apexcharts";
import bg from "../assets/images/bg-Img/Bank accumulation.png";

const transactionsData = [
  {
    _id: "68054b101ad3f5b9150907ae",
    kWh: 150,
    bill: 67.5,
    stationId: { _id: "6804f5df08b89f2e01b453bc", name: "Singhpura Station" },
    stationName: "Singhpura Station",
    truckId: "Truck #13",
    date: "2025-04-20T19:29:20.986Z",
    __v: 0,
  },
  {
    _id: "68054b821ad3f5b9150907b2",
    kWh: 15,
    bill: 7.5,
    stationId: { _id: "6804f5df08b89f2e01b453bc", name: "Singhpura Station" },
    stationName: "Singhpura Station",
    truckId: "Truck #3",
    date: "2025-04-20T19:31:14.091Z",
    __v: 0,
  },
  {
    _id: "68054b881ad3f5b9150907b4",
    kWh: 8,
    bill: 2,
    stationId: {
      _id: "6804f6d008b89f2e01b453c2",
      name: "GreenCharge Station 1",
    },
    stationName: "GreenCharge Station 1",
    truckId: "Truck #5",
    date: "2025-04-20T19:31:20.306Z",
    __v: 0,
  },
  {
    _id: "68054b8d1ad3f5b9150907b6",
    kWh: 20,
    bill: 6,
    stationId: { _id: "6804f6e908b89f2e01b453c8", name: "Bahria Town Station" },
    stationName: "Bahria Town Station",
    truckId: "Truck #8",
    date: "2025-04-20T19:31:25.234Z",
    __v: 0,
  },
];

const BlockchainTable = () => {
  const [transactions, setTransactions] = useState([]);
  const [sortBy, setSortBy] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [chartData, setChartData] = useState({ categories: [], series: [] });

  // Format date for display
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  // Process transactions and chart data
  useEffect(() => {
    // Map transaction data to expected format
    const mappedTransactions = transactionsData.map((tx) => ({
      transaction_id: tx._id,
      amount: (tx.bill * 0.0005).toFixed(4), // Convert bill to ETH (arbitrary conversion)
      timestamp: tx.date,
      status: "Completed", // Assumption
      wallet_address: `0x${Math.random()
        .toString(16)
        .slice(2, 10)}...${Math.random().toString(16).slice(2, 10)}`, // Dummy wallet
      billing_details: { total_bill: tx.bill },
      kWh: tx.kWh,
    }));

    // Sort transactions
    const sortedTransactions = [...mappedTransactions].sort((a, b) => {
      if (!sortBy) return 0;
      const aValue = a[sortBy];
      const bValue = b[sortBy];
      if (sortOrder === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setTransactions(sortedTransactions);

    // Generate chart data (kWh usage per 5-minute interval)
    const intervals = {};
    mappedTransactions.forEach((tx) => {
      const date = new Date(tx.timestamp);
      const interval = Math.floor(date.getTime() / (5 * 60 * 1000)); // 5-minute intervals
      if (!intervals[interval]) {
        intervals[interval] = { kWh: 0, timestamp: date };
      }
      intervals[interval].kWh += tx.kWh;
    });

    const categories = Object.values(intervals).map((item) =>
      item.timestamp.toLocaleTimeString()
    );
    const series = [
      {
        name: "kWh Usage",
        data: Object.values(intervals).map((item) => item.kWh),
      },
    ];

    setChartData({ categories, series });
  }, [sortBy, sortOrder]);

  // Calculate analytics
  const totalTransactions = transactions.length;
  const completedTransactions = transactions.filter(
    (tx) => tx.status === "Completed"
  ).length;
  const failedTransactions = transactions.filter(
    (tx) => tx.status === "Failed"
  ).length;
  const totalPowerDrawn = transactions
    .reduce((sum, tx) => sum + tx.kWh, 0)
    .toFixed(2);

  return (
    <div className="w-full h-screen p-4 rounded-lg overflow-y-scroll shadow-lg flex flex-col bg-white">
      {/* Analytics Cards */}
      <div className="flex flex-row flex-wrap gap-6 items-center">
        <div>
          <img
            src={bg}
            alt=""
            className="h-auto min-w-sm max-w-xs md:max-w-md hidden lg:block"
          />
        </div>
        <div className="bg-gray-100 rounded-lg text-center lg:p-4">
          <h2 className="text-lg font-semibold">Total Transactions</h2>
          <p className="text-2xl font-bold text-green-600">
            {totalTransactions}
          </p>
        </div>
        <div className="bg-gray-100 p-4 rounded-lg text-center">
          <h2 className="text-lg font-semibold">Completed Transactions</h2>
          <p className="text-2xl font-bold text-blue-600">
            {completedTransactions}
          </p>
        </div>
        <div className="bg-gray-100 p-4 rounded-lg text-center">
          <h2 className="text-lg font-semibold">Failed Transactions</h2>
          <p className="text-2xl font-bold text-red-600">
            {failedTransactions}
          </p>
        </div>
        <div className="bg-gray-100 p-4 rounded-lg text-center">
          <h2 className="text-lg font-semibold">Total Power Used</h2>
          <p className="text-2xl font-bold text-yellow-600">
            {totalPowerDrawn} kWh
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-gray-100 p-4 rounded-lg shadow-md mb-6 hidden lg:block">
        <h2 className="text-lg font-semibold text-gray-700 mb-2">
          kWh Usage Per 5-Minute Interval
        </h2>
        <Chart
          options={{
            chart: {
              id: "kwh-usage-chart",
              animations: { enabled: true },
              background: "#F9FAFB",
            },
            xaxis: {
              categories: chartData.categories,
              labels: { style: { colors: "#374151" } },
            },
            yaxis: {
              title: { text: "kWh", style: { color: "#374151" } },
              labels: { style: { colors: "#374151" } },
            },
            colors: ["#155dfc"],
            stroke: { curve: "smooth" },
            dataLabels: { enabled: false },
          }}
          series={chartData.series}
          type="line"
          height={250}
        />
      </div>

      {/* Header */}
      <div className="flex justify-between items-center px-4 py-3 border-b border-gray-200">
        <h6 className="text-lg font-semibold">EV Charging Transactions</h6>
        <div className="flex items-center gap-3">
          {sortOrder === "asc" ? (
            <RiSortAsc
              onClick={() => setSortOrder("desc")}
              size={20}
              className="cursor-pointer text-gray-600"
            />
          ) : (
            <RiSortDesc
              onClick={() => setSortOrder("asc")}
              size={20}
              className="cursor-pointer text-gray-600"
            />
          )}
          <select
            className="form-input form-select shrink-0 h-10 rounded-md px-3 border-gray-300 text-gray-700"
            onChange={(e) => setSortBy(e.target.value)}>
            <option value="" disabled selected>
              Sort By
            </option>
            <option value="amount">Amount</option>
            <option value="timestamp">Timestamp</option>
            <option value="status">Status</option>
            <option value="wallet_address">Wallet Address</option>
          </select>
        </div>
      </div>

      {/* Scrollable Table Container */}
      <div className="flex-grow min-h-md overflow-y-auto">
        <table className="min-w-full min-h-md">
          <thead className="text-left sticky top-0 bg-gray-50">
            <tr>
              <th className="p-4">Tx ID</th>
              <th className="p-4">Amount (ETH)</th>
              <th className="p-4">Timestamp</th>
              <th className="p-4">Status</th>
              <th className="p-4">Wallet</th>
              <th className="p-4">Total Bill</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, index) => (
              <tr key={index} className="border-b border-gray-200">
                <td className="p-4 text-gray-600">
                  {tx.transaction_id.slice(0, 6)}...
                  {tx.transaction_id.slice(-4)}
                </td>
                <td className="p-4 font-semibold text-gray-800">
                  {tx.amount} ETH
                </td>
                <td className="p-4 text-gray-600">
                  {formatDate(tx.timestamp)}
                </td>
                <td className="p-4 font-bold">
                  <span
                    className={`badge px-3 py-1 rounded-full text-white ${
                      tx.status === "Completed"
                        ? "bg-green-500"
                        : tx.status === "Pending"
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}>
                    {tx.status}
                  </span>
                </td>
                <td className="p-4 text-gray-600">
                  {tx.wallet_address.slice(0, 6)}...
                  {tx.wallet_address.slice(-6)}
                </td>
                <td className="p-4 font-semibold text-blue-600">
                  {tx.billing_details.total_bill}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BlockchainTable;
