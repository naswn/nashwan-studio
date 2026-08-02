"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Wedding Film",
    category: "Wedding",
    year: "2026",
    video: "/videos/wedding.mp4",
  },
  {
    title: "Travel Story",
    category: "Travel",
    year: "2026",
    video: "/videos/travel.mp4",
  },
  {
    title: "Commercial Ad",
    category: "Commercial",
    year: "2026",
    video: "/videos/commercial.mp4",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-[#050505] py-32 px-6">
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl font-bold text-center text-white"
        >
          Featured Projects
        </motion.h2>

        <p className="text-center text-gray-400 mt-6 mb-16">
          Cinematic stories crafted with passion.
        </p>

        <div className="grid lg:grid-cols-3 gap-10">

          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group overflow-hidden rounded-3xl bg-[#111] border border-white/10"
            >

              <video
                className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                muted
                loop
                controls
              >
                <source src={project.video} type="video/mp4" />
              </video>

              <div className="p-8">

                <p className="text-yellow-400 uppercase tracking-[3px]">
                  {project.category}
                </p>

                <h3 className="mt-3 text-3xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="mt-2 text-gray-400">
                  {project.year}
                </p>

                <button className="mt-8 rounded-full border border-white px-6 py-3 transition hover:bg-white hover:text-black">
                  View Project
                </button>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}