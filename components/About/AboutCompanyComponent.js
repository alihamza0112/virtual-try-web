import React from "react";

function AboutCompanyComponent({ title, heading, description }) {
  return (
    <div className="flex flex-col my-5 mx-5">
      <h1 className="font-bold text-xl text-[#F36B22]">{title}</h1>
      <h1 className="text-4xl font-bold text-[#032E42] my-5">{heading}</h1>
      <p className="text-justify text-gray-700 text-base">{description}</p>
    </div>
  );
}

export default AboutCompanyComponent;
