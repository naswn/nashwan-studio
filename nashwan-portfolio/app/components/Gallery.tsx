"use client";

import { useState } from "react";
import Image from "next/image";

const images = [
  "/Gallery/photo1.JPEG",
  "/Gallery/photo2.jpg",
  "/Gallery/photo3.jpg",
];

export default function Gallery() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section
      id="gallery"
      className="bg-[#050505] py-32 px-6 text-white"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl md:text-6xl font-bold text-center">
          Gallery
        </h2>

        <p className="text-center text-gray-400 mt-6 mb-20 text-lg">
          Moments captured through my lens.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {images.map((img) => (
            <div
              key={img}
              onClick={() => setSelected(img)}
              className="group overflow-hidden rounded-3xl cursor-pointer"
            >
              <Image
                src={img}
                alt="Gallery"
                width={700}
                height={900}
                className="w-full h-[500px] object-cover rounded-3xl transition duration-500 group-hover:scale-110"
              />
            </div>
          ))}

        </div>

        {selected && (
          <div
            onClick={() => setSelected(null)}
            className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 p-6 cursor-pointer"
          >
            <Image
              src={selected}
              alt="Fullscreen"
              width={1600}
              height={1200}
              className="max-w-full max-h-[90vh] object-contain rounded-2xl"
            />
          </div>
        )}

      </div>
    </section>
  );
}