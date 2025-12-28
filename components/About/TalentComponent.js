import React from "react";
import ProgressComponent from "./ProgressComponent";

function TalentComponent({ heading, description }) {
  return (
    <div className="bg-none lg:bg-white w-auto lg:w-[40%] h-auto lg:h-[800px] xl:h-[700px] border-none  lg:border border-gray-200 shadow-none lg:shadow-lg">
      <div className="flex items-center flex-col p-4 md:p-12">
        <h1 className="text-2xl md:text-5xl text-[#032E42] tracking-tighter font-bold py-5">
          {heading}
        </h1>
        <p className="text-justify text-gray-700 text-base">{description}</p>
      </div>

      <ProgressComponent title="Data Science" percentage="87%" />
      <ProgressComponent title="Artificial Intelligence" percentage="81%" />
      <ProgressComponent title="Cloud Computing" percentage="80%" />
      <ProgressComponent title="DevOPS" percentage="85%" />
    </div>
  );
}

export default TalentComponent;
