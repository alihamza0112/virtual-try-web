import React from "react";
import Slider from "react-slick";
import Image from "next/image";

function ToolsTechnologyComponent({
  heading,
  description,
  data,
  data1,
  data2,
}) {
  const LargeScreensettings = {
    infinite: false,
    speed: 500,
    dots: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false,
  };
  const SmallScreensettings = {
    infinite: false,
    speed: 500,
    dots: true,
    slidesToShow: 2,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <div className="m-5">
      <div className="flex items-center flex-col">
        <h1 className="text-3xl font-bold text-[#032E42] my-5">{heading}</h1>
        <p className="text-base text-gray-700 font-bold">{description}</p>
      </div>
      <div className="hidden lg:block mx-56 my-16">
        <Slider {...LargeScreensettings}>
          {data.map((item, index) => {
            return (
              <Image
                className="object-contain"
                key={index}
                src={item.image}
                width="150"
                height="150"
                alt=""
              />
            );
          })}
        </Slider>
      </div>
      <div className="hidden lg:block mx-56 my-16">
        <Slider {...LargeScreensettings}>
          {data1.map((item, index) => {
            return (
              <Image
                className="object-contain"
                key={index}
                src={item.image}
                width="150"
                height="150"
                alt=""
              />
            );
          })}
        </Slider>
      </div>

      <div className="hidden lg:block mx-56 my-16">
        <Slider {...LargeScreensettings}>
          {data2?.map((item, index) => {
            return (
              <Image
                className="object-contain"
                key={index}
                src={item.image}
                width="150"
                height="150"
                alt=""
              />
            );
          })}
        </Slider>
      </div>

      <div className="block lg:hidden mx-10 my-16">
        <Slider {...SmallScreensettings}>
          {data.map((item, index) => {
            return (
              <Image
                className="object-contain"
                key={index}
                src={item.image}
                width="150"
                height="150"
                alt=""
              />
            );
          })}
        </Slider>
      </div>
      <div className="block lg:hidden mx-10 my-16">
        <Slider {...SmallScreensettings}>
          {data1.map((item, index) => {
            return (
              <Image
                className="object-contain"
                key={index}
                src={item.image}
                width="150"
                height="150"
                alt=""
              />
            );
          })}
        </Slider>
      </div>
      <div className="block lg:hidden mx-10 my-16">
        <Slider {...SmallScreensettings}>
          {data2?.map((item, index) => {
            return (
              <Image
                className="object-contain"
                key={index}
                src={item.image}
                width="150"
                height="150"
                alt=""
              />
            );
          })}
        </Slider>
      </div>
    </div>
  );
}

export default ToolsTechnologyComponent;
