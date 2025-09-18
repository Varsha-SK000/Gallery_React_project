import React from "react";
import Gallery from "./components/Gallery";

const photos = [
  { id: 1, src: "/images/dog1.jpg", title: "The Innocent Look" },
  { id: 2, src: "/images/dog2.jpg", title: "Dog's Love " },
  { id: 3, src: "/images/dog3.jpg", title: "Big Eyed Buggy" },
  { id: 4, src: "/images/dog4.jpg", title: "The Saint Doggo" },
  { id: 5, src: "/images/dog5.jpg", title: "Big nose Buggy" },
  { id: 6, src: "/images/dog6.jpg", title: "The Wonder Look" },
  { id: 7, src: "/images/dog7.jpg", title: "The pets Doggo" },
  { id: 8, src: "/images/dog8.jpg", title: "Julie's Rabbit head" },
];

export default function App() {
  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Polaroid Gallery</h1>
      <Gallery items={photos} />
    </div>
  );
}
