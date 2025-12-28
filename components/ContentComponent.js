import React from "react";

function ContentComponent({ title, description }) {
  return (
    <div className="flex flex-col items-start justify-evenly mx-5">
      <div>
        <h1 className="font-bold text-xl text-[#8021a3]">{title}</h1>
      </div>
      <div className="mt-3">
        <p className="text-justify text-gray-700 text-base">{description}</p>
      </div>
    </div>
  );
}

export default ContentComponent;
