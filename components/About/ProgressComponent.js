import React from "react";

function ProgressComponent({ title, percentage }) {
  return (
    <div className="flex flex-col px-5 py-2 md:px-16 ">
      <div className="flex justify-between">
        <span className="text-base font-medium text-[#032E42]">{title}</span>
        <span className="text-sm font-medium text-[#032E42]">{percentage}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 my-2">
        <div
          className="bg-[#F36B22] h-2.5 rounded-full"
          style={{ width: percentage }}
        ></div>
      </div>
    </div>
  );
}

export default ProgressComponent;
