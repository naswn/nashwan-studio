"use client";

import { useState } from "react";

export default function Hero() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section className="relative h-screen flex items-center justify-center text-white overflow-hidden">

        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/showreel.MP4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 text-center px-6">

          <h1 className="text-6xl md:text-8xl font-bold">
            NASHWAN
          </h1>

          <p className="mt-6 text-xl text-gray-300">
            Cinematic Videographer & Photographer
          </p>

          <button
            onClick={() => setOpen(true)}
            className="mt-10 px-8 py-4 rounded-full bg-white text-black font-semibold hover:scale-105 transition"
          >
            ▶ Watch Showreel
          </button>

        </div>
      </section>

      {open && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
        >
          <button
            onClick={() => setOpen(false)}
            className="absolute top-8 right-8 text-white text-4xl"
          >
            ✕
          </button>

          <video
            controls
            autoPlay
            className="w-[90%] max-w-5xl rounded-2xl"
          >
            <source src="/videos/showreel.MP4" type="video/mp4" />
          </video>
        </div>
      )}
    </>
  );
}