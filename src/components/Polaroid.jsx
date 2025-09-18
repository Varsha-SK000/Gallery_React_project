import React, { useMemo } from "react";

export default function Polaroid({ src, title }) {
  // small random rotation
  const rot = useMemo(() => (Math.random() * 6 - 3).toFixed(2), []);

  return (
    <figure
      className="bg-transparent flex flex-col items-center cursor-default transition-transform duration-200 hover:-translate-y-2 hover:scale-105"
      style={{ transform: `rotate(${rot}deg)` }}
    >
      <div className="bg-white border border-gray-300 shadow-md p-2 w-full">
        <img
          src={src}
          alt={title}
          className="w-full h-48 object-cover"
        />
      </div>
      <figcaption className="w-full text-center mt-2 text-sm font-medium border border-gray-200 border-t-0 p-2">
        {title}
      </figcaption>
    </figure>
  );
}
