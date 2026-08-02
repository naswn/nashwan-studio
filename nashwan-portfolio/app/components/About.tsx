"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#050505] py-32 px-6 text-white"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Image
            src="/images/profile.JPG"
            alt="Nashwan"
            width={600}
            height={700}
            className="rounded-3xl shadow-2xl object-cover w-full"
          />
        </motion.div>

        {/* About Text */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="uppercase tracking-[5px] text-yellow-400 mb-4">
            About Me
          </p>

          <h2 className="text-5xl md:text-6xl font-bold leading-tight">
            Capturing Stories Through
            <span className="text-yellow-400"> Every Frame</span>
          </h2>

          <p className="text-gray-400 mt-8 text-lg leading-8">
            Hi, I'm <span className="text-white font-semibold">Nashwan</span>,
            a passionate videographer and photographer dedicated to creating
            cinematic visuals that tell meaningful stories. From weddings and
            travel films to commercial projects and portraits, my goal is to
            create visuals that people remember.
          </p>

          <div className="grid grid-cols-2 gap-8 mt-12">

            <div>
              <h3 className="text-4xl font-bold text-yellow-400">
                50+
              </h3>

              <p className="text-gray-400 mt-2">
                Projects Completed
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-yellow-400">
                100%
              </h3>

              <p className="text-gray-400 mt-2">
                Client Satisfaction
              </p>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}