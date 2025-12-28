import React from "react";

function PDFComponent({ title, description, buttonText }) {
  const downloadProfile = () => {
    const link = document.createElement("a");
    link.download = `Company-Profile-NerdWare.pdf`;
    link.href = "/company-profile.pdf";
    link.click();
  };

  return (
    <div className=" bg-[#F5F5F5] h-auto w-auto  flex flex-col my-2 max-w-xs p-5">
      <h1 className="text-xl font-bold text-[#032E42] my-2">{title}</h1>
      <p className="text-gray-700 text-base text-justify">{description}</p>
      <div className="self-center my-5">
        <button onClick={downloadProfile} className="bg-[#F36B22] h-12  w-60  rounded transition ease-in-out delay-150  hover:-translate-y-1   duration-300  hover:bg-[#FF7525] text-white font-bold">
          {buttonText}
        </button>
      </div>
    </div>
  );
}

export default PDFComponent;
