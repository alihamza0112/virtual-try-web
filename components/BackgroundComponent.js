import React from "react";

function BackgroundComponent({ heading, src }) {
  return (
    <div
      className="flex flex-col bg-center h-[500px] w-auto bg-cover bg-no-repeat items-center justify-center"
      style={{ backgroundImage: `url(${src})` }}
    >
      <h1 className="text-3xl text-center md:text-6xl  font-bold text-white tracking-wide">
        {heading}
      </h1>
    </div>
  );
}

export default BackgroundComponent;
