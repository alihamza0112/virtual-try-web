import React from "react";

function BlogDescription({ title, description }) {
  return (
    <div className="flex flex-col items-start justify-evenly mx-5">
      <div>
        <h1 className="font-bold text-3xl text-[#032E42] mt-5">{title}</h1>
      </div>
      <div className="mt-3">
        <p className="text-justify text-xl leading-relaxed  text-gray-700">
          {description}
        </p>
      </div>
    </div>
  );
}

export default BlogDescription;
