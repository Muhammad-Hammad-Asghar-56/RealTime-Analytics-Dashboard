import React from "react";

const EVCardList = ({ list, updateSelection }) => {
  const isInTime = (operating_hours) => {
    // Get the current time
    const currentTime = new Date();

    // Define helper function to parse time string into a Date object
    const parseTime = (timeStr) => {
      const [hours, minutes] = timeStr.split(":").map(Number);
      return new Date(currentTime.setHours(hours, minutes, 0, 0));
    };

    // Split the operating hours into start and end times
    const [startTime, endTime] = operating_hours.split(" - ");

    // Convert both start and end times to Date objects
    const [startHour, startMeridiem] = startTime.split(" ");
    const [endHour, endMeridiem] = endTime.split(" ");

    // Parse the start and end times into Date objects
    let startDate = new Date(currentTime);
    startDate.setHours(startHour === "12" ? 0 : parseInt(startHour), 0, 0, 0); // Handle "AM" or "PM"

    let endDate = new Date(currentTime);
    endDate.setHours(endHour === "12" ? 0 : parseInt(endHour), 0, 0, 0);

    // Adjust for "AM" and "PM" meridiem
    if (startMeridiem === "PM" && parseInt(startHour) !== 12) {
      startDate.setHours(startDate.getHours() + 12); // Add 12 hours if "PM"
    }
    if (endMeridiem === "PM" && parseInt(endHour) !== 12) {
      endDate.setHours(endDate.getHours() + 12); // Add 12 hours if "PM"
    }

    // Check if the current time falls within the start and end times
    return currentTime >= startDate && currentTime <= endDate;
  };

  return (
    <div className="h-full w-1/4 pr-2 overflow-y-auto border-r border-gray-300">
      <ul className="space-y-3 text-sm leading-none">
        {list.map((item, index) => {
          return (
            <li key={index}>
              <div
                className={`flex items-center flex-grow hover:bg-primary-100/50 dark:hover:bg-dark-icon p-2 rounded-md border !border-gray-300 ${
                  isInTime(item.details.operating_hours)
                    ? "border-l-2 !border-l-green-600"
                    : "border-l-2 !border-l-red-600"
                }`}
                onClick={() => updateSelection(item)}>
                <div className="pl-3 flex-grow">
                  <h6 className="text-xs leading-none text-heading font-bold">
                    {item.name}
                  </h6>
                  <p className="font-light mt-1 text-xs leading-none text-gray-500 dark:text-dark-text">
                    {item.location.address}, {item.location.city}
                  </p>
                </div>
                <i className="ri-arrow-right-s-line text-gray-500 dark:text-dark-text ms-auto"></i>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default EVCardList;
