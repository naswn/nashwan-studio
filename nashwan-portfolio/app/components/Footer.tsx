import {
  FaInstagram,
  FaWhatsapp,
  FaTelegram,
  FaLinkedin,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Brand */}

          <div>

            <h2 className="text-4xl font-bold">
              NASHWAN
              <span className="text-yellow-400"> FILMS</span>
            </h2>

            <p className="text-gray-400 mt-6 leading-8">
              Cinematic videography and photography that transforms
              moments into unforgettable visual stories.
            </p>

          </div>

          {/* Navigation */}

          <div>

            <h3 className="text-xl font-semibold mb-6">
              Navigation
            </h3>

            <div className="space-y-3">

              <a href="#about" className="block hover:text-yellow-400 transition">
                About
              </a>

              <a href="#portfolio" className="block hover:text-yellow-400 transition">
                Portfolio
              </a>

              <a href="#gallery" className="block hover:text-yellow-400 transition">
                Gallery
              </a>

              <a href="#services" className="block hover:text-yellow-400 transition">
                Services
              </a>

              <a href="#contact" className="block hover:text-yellow-400 transition">
                Contact
              </a>

            </div>

          </div>

          {/* Social */}

          <div>

            <h3 className="text-xl font-semibold mb-6">
              Follow Me
            </h3>

            <div className="flex gap-6 text-3xl">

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

        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-center text-gray-500">
          © {new Date().getFullYear()} NASHWAN FILMS. All Rights Reserved.
        </div>

      </div>

    </footer>
  );
}