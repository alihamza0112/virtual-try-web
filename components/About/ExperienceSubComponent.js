import React from "react";
import { CheckIcon } from "@heroicons/react/solid";
import Link from "next/link";

function ExperienceSubComponent({
  color,
  heading,
  description,
  expItems,
  buttonText,
  url,
}) {
  return (
    <div
      style={{ backgroundColor: color }}
      className="flex  h-auto lg:h-[600px] flex-col items-center justify-evenly  px-10"
    >
      <div className="flex flex-col items-start border border-none  lg:border-dashed lg:px-10 py-10">
        <h1 className="text-white text-4xl whitespace-nowrap font-bold self-center">
          {heading}
        </h1>
        <p className="text-white text-base  my-2 self-center whitespace-nowrap">
          {description}
        </p>

        {expItems.map((item) => (
          <div key={item.id} className="flex items-center">
            <CheckIcon className="w-7 h-7 text-[#F36B22]" />
            <p className="text-white text-base md:text-xl my-4 mx-4">
              {item.name}
            </p>
          </div>
        ))}
        <Link href={url} >
        <div className="self-center my-5">
          <button className="transition duration-500 w-80  rounded h-12 outline  outline-2  text-white font-bold hover:bg-[#F36B22] hover:outline-[#F36B22]  text-center">
            {buttonText}
          </button>
        </div>
        </Link>
      </div>
    </div>
  );
}

export default ExperienceSubComponent;
