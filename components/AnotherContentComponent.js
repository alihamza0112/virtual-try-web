import React from "react";

function AnotherContentComponent({ title, description, heading }) {
  return (
    <div className="mb-10 flex flex-col items-center justify-evenly xl:flex-row">
      <div className="flex flex-col justify-evenly">
        <div>
          <h1 className="text-[#8021a3] font-bold text-xl">{title}</h1>
        </div>
        <div className="mt-2">
          <h1 className="text-4xl font-bold text-[#032E42]">{heading}</h1>
        </div>
      </div>
      <div className="max-w-3xl mt-5">
        <p className="text-justify text-gray-700 text-base lg:p-0 px-5">
          {description}
        </p>
      </div>
    </div>
  );
}

export default AnotherContentComponent;
