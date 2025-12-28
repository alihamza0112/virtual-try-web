import Image from "next/image";
import React from "react";

function TechComponent({ color, image, heading, description, circleColor }) {
  return (
    <div
      style={{
        backgroundColor: color,
      }}
      className={`flex h-[300px] flex-col items-start justify-evenly px-10`}
    >
      <Image
        className="object-contain rounded-full"
        style={{ backgroundColor: circleColor }}
        src={image}
        height="70"
        width="70"
        alt=""
      />
      <div>
        <h1 className="text-white text-xl font-bold">{heading}</h1>
        <p className="text-white text-base  my-2">{description}</p>
      </div>
    </div>
  );
}

export default TechComponent;
