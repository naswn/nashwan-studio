"use client";

import { motion } from "framer-motion";
import {
  FaCamera,
  FaVideo,
  FaBriefcase,
  FaPlane,
} from "react-icons/fa";

const services = [
  {
    title: "Wedding Films",
    icon: <FaVideo />,
    description:
      "Cinematic wedding films that capture every emotion and unforgettable moment.",
  },
  {
    title: "Photography",
    icon: <FaCamera />,
    description:
      "Professional portraits, lifestyle, travel and event photography.",
  },
  {
    title: "Commercial Shoots",
    icon: <FaBriefcase />,
    description:
      "Creative brand videos, advertisements and promotional content.",
  },
  {
    title: "Travel Films",
    icon: <FaPlane />,
    description:
      "Beautiful cinematic travel films from destinations around the world.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-zinc-950 py-36 px-6 text-white"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold">
            Services
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            Professional visual storytelling tailored to your vision.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-zinc-900 border border-zinc-700 rounded-3xl p-8 transition duration-300 hover:border-yellow-400"
            >
              <div className="text-yellow-400 text-5xl mb-6">
                {service.icon}
              </div>

              <h3 className="text-3xl font-bold mb-4">
                {service.title}
              </h3>

              <p className="text-gray-400 leading-9 text-lg">
                {service.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}