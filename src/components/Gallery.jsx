import React from "react";
import Polaroid from "./Polaroid";

export default function Gallery({ items = [] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {items.map((item) => (
        <Polaroid key={item.id} src={item.src} title={item.title} />
      ))}
    </div>
  );
}
