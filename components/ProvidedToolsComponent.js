import React from "react";
import Image from "next/image";

function ToolsComponent({ image, title, description }) {
  return (
    <div className="flex items-center justify-evenly max-w-sm my-5">
      <div className="mx-5">
        <Image
          className="object-scale-down "
          style={{ backgroundColor: "#F5F5F5" }}
          src={image}
          height="200"
          width="200"
          alt=""
        />
      </div>

      <div className="flex flex-col items-start">
        <h1 className="my-2 text-xl font-bold text-[#032E42]">{title}</h1>

        <p className="text-sm text-gray-700 text-left md:text-justify">
          {description}
        </p>
      </div>
    </div>
  );
}

export default ToolsComponent;
