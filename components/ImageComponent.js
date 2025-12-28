import Image from "next/image";
import React from "react";

function ImageComponent({ image, height, width }) {
  return (
    <div className="max-w-lg">
      <Image
        className="object-contain"
        src={image}
        width={width}
        height={height}
        alt=""
      />
    </div>
  );
}

export default ImageComponent;
