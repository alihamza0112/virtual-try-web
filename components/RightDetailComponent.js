import React from "react";
import Image from "next/image";
import Link from "next/link";

function RightDetailComponent({
  aboutTitle,
  heading,
  topDescription,
  Image1,
  Image2,
  image1Description,
  image2Description,
  bottomDescription,
  buttonText,
}) {
  return (
    <div className="flex flex-col max-w-2xl px-5">
      <div className="mb-5">
        <p className="text-[#8021a3] font-bold text-xl">{aboutTitle}</p>
      </div>

      <div className="mb-5">
        <h1 className="text-4xl font-bold text-[#032E42]">{heading}</h1>
      </div>

      <div>
        <p className="text-justify text-gray-700 text-base">{topDescription}</p>
      </div>

      <div className="flex items-center justify-evenly mt-5">
        <Image
          className="object-contain"
          src={Image1}
          width={80}
          height={80}
          alt=""
        />
        <p className="px-5 font-bold text-[#032E42] text-sm md:text-base">
          {image1Description}
        </p>

        <Image
          className="object-contain"
          src={Image2}
          width={80}
          height={80}
          alt=""
        />
        <p className="px-5 font-bold text-[#032E42] text-sm md:text-base">
          {image2Description}
        </p>
      </div>
      <div className="mt-5">
        <p className="text-justify text-gray-700 text-base">
          {bottomDescription}
        </p>
      </div>
      <Link href="/Contact">
        <div className="mt-10 mb-10">
          <button className="transition duration-500  w-40 rounded h-12 outline  outline-2  text-[#8021a3] font-bold hover:bg-[#8021a3] hover:text-white text-center">
            {buttonText}
          </button>
        </div>
      </Link>
    </div>
  );
}

export default RightDetailComponent;
