"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FaInstagram,
  FaWhatsapp,
  FaTelegram,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaLocationDot,
} from "react-icons/fa6";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.current) return;

    setLoading(true);

    emailjs
      .sendForm(
        "service_70xiq4k",
        "template_evc6uuu",
        form.current,
        "mLkqBFrEMTY-rV8jF"
      )
      .then(() => {
        setLoading(false);
        setSuccess("Message Sent Successfully ✅");
        form.current?.reset();

        setTimeout(() => setSuccess(""), 3000);
      })
      .catch(() => {
        setLoading(false);
        alert("Something went wrong.");
      });
  };

  return (
    <section
      id="contact"
      className="bg-[#050505] py-36 px-6 text-white"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold">
            Let's Work Together
          </h2>

          <p className="text-gray-400 mt-5 text-lg">
            Ready to create something cinematic? I'd love to hear about your
            project.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* LEFT SIDE */}

          <div className="bg-zinc-900 border border-white/10 rounded-3xl p-10">

            <h3 className="text-3xl font-bold mb-8">
              Contact Information
            </h3>

            <div className="space-y-8">

              <div className="flex items-center gap-5">
                <div className="text-yellow-400 text-2xl">
                  <FaEnvelope />
                </div>

                <div>
                  <p className="text-gray-500">Email</p>
                  <p className="text-lg">
                    muhammednashwan313@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="text-yellow-400 text-2xl">
                  <FaPhone />
                </div>

                <div>
                  <p className="text-gray-500">Phone</p>
                  <p className="text-lg">
                    +91 8943094811
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="text-yellow-400 text-2xl">
                  <FaLocationDot />
                </div>

                <div>
                  <p className="text-gray-500">Location</p>
                  <p className="text-lg">
                    Kerala, India
                  </p>
                </div>
              </div>

            </div>

            <div className="flex gap-5 text-3xl mt-12">

              <a
                href="https://instagram.com/_naswn_"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram className="hover:text-pink-500 transition" />
              </a>

              <a
                href="https://wa.me/918943094811"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="hover:text-green-500 transition" />
              </a>

              <a
                href="https://t.me/naswn313"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaTelegram className="hover:text-sky-400 transition" />
              </a>

              <a
                 href="https://www.linkedin.com/in/muhammed-nashwan-271092306/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin className="hover:text-blue-500 transition" />
              </a>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <form
            ref={form}
            onSubmit={sendEmail}
            className="bg-zinc-900 border border-white/10 rounded-3xl p-10 space-y-6"
          >

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 focus:outline-none focus:border-yellow-400"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 focus:outline-none focus:border-yellow-400"
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 focus:outline-none focus:border-yellow-400"
            />

            <textarea
              rows={6}
              name="message"
              placeholder="Tell me about your project..."
              required
              className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 focus:outline-none focus:border-yellow-400"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-yellow-400 text-black py-4 rounded-xl font-bold hover:scale-105 transition duration-300"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {success && (
              <p className="text-green-400 text-center">
                {success}
              </p>
            )}

          </form>

        </div>

      </div>
    </section>
  );
}