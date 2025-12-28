import Image from "next/image";
import React from "react";
import TalentComponent from "./TalentComponent";

function AboutCustomerComponent() {
  return (
    <div>
      <div className="bg-[#252628] h-[500px] lg:h-[500px] py-16 lg:py-28 relative">
        <div className="flex items-center justify-evenly flex-col lg:flex-row">
          <div className="flex items-center justify-evenly">
            <Image
              className="object-contain"
              src="/icon-concept.png"
              height="60"
              width="60"
              alt=""
            />
            <div className="flex flex-col item-center mx-5">
              <h1 className="text-5xl font-bold text-white">6149</h1>
              <p className="text-1xl font-bold text-gray-400 tracking-wider">
                Happy Customers
              </p>
            </div>
          </div>

          <div className="flex items-center justify-evenly py-3 lg:py-0">
            <Image
              className="object-contain"
              src="/icon-process.png"
              height="60"
              width="60"
              alt=""
            />
            <div className="flex flex-col item-center mx-5">
              <h1 className="text-5xl font-bold text-white">560+</h1>
              <p className="text-1xl font-bold text-gray-400 tracking-wider">
                Winning Awards
              </p>
            </div>
          </div>

          <div className="flex items-center justify-evenly py-3 lg:py-0">
            <Image
              className="object-contain"
              src="/icon-engineer.png"
              height="60"
              width="60"
              alt=""
            />
            <div className="flex flex-col item-center mx-5">
              <h1 className="text-5xl font-bold text-white">3507</h1>
              <p className="text-1xl font-bold text-gray-400 tracking-wider">
                Industries Served
              </p>
            </div>
          </div>

          <div className="flex items-center justify-evenly py-3 lg:py-0">
            <Image
              className="object-contain"
              src="/icon-artist.png"
              height="60"
              width="60"
              alt=""
            />
            <div className="flex flex-col item-center mx-5">
              <h1 className="text-5xl font-bold text-white">2100</h1>
              <p className="text-1xl font-bold text-gray-400 tracking-wider">
                Completed Projects
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center lg:justify-end relative lg:-top-60  lg:pr-32">
        <TalentComponent
          heading="Talent Can Come From Anywhere"
          description="Building robust and highly scalable business tools in variety of programming disciplines is our core area of expertise. We build business tools by utilizing power of Data Science and Artificial Intelligence."
        />
      </div>
    </div>
  );
}

export default AboutCustomerComponent;
