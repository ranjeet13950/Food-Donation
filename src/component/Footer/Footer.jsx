import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
  FaPhone,
  FaMapMarkerAlt,
  FaEnvelope,
} from "react-icons/fa";
import { Link } from "react-router";
import { motion } from "motion/react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <FaFacebook />, href: "#", color: "hover:text-blue-500" },
    { icon: <FaInstagram />, href: "#", color: "hover:text-pink-500" },
    { icon: <FaLinkedin />, href: "#", color: "hover:text-blue-700" },
    { icon: <FaTwitter />, href: "#", color: "hover:text-blue-400" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="responsive grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Brand Section */}
        <div className="space-y-4">
          <Link to={"/"} className="flex items-center gap-2 group">
            <h1 className="text-3xl font-bold italic text-white">
              Share<span className="text-[#2E7D32]">Bite</span>
            </h1>
          </Link>
          <p className="text-sm leading-relaxed text-gray-400">
            Join our mission to reduce food waste and help those in need.
            Together, we can create a world where no one goes hungry.
          </p>
          <div className="flex gap-4 pt-2">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                whileHover={{ y: -3, scale: 1.1 }}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className={`text-xl transition-colors duration-300 ${social.color}`}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 border-b-2 border-[#2E7D32] w-fit pb-1">
            Quick Links
          </h3>
          <ul className="space-y-3">
            {["Home", "Available Foods", "Add Food", "Blogs"].map((item, index) => (
              <li key={index}>
                <Link
                  to={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "")}`}
                  className="hover:text-[#2E7D32] transition-colors duration-200 flex items-center gap-2"
                >
                  <span className="text-[#2E7D32] text-xs">●</span> {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 border-b-2 border-[#2E7D32] w-fit pb-1">
            Contact Us
          </h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-[#2E7D32] mt-1 text-lg" />
              <span>Greater Noida, Uttar Pradesh, India</span>
            </li>
            <li className="flex items-center gap-3">
              <FaPhone className="text-[#2E7D32] text-lg" />
              <span>+91 9113191992</span>
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-[#2E7D32] text-lg" />
              <span>kumarranjeet13950@gmail.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6 border-b-2 border-[#2E7D32] w-fit pb-1">
            Newsletter
          </h3>
          <p className="text-sm text-gray-400 mb-4">
            Subscribe to get updates on new food listings and community stories.
          </p>
          <div className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="input input-bordered w-full bg-gray-800 border-gray-700 focus:border-[#2E7D32] focus:outline-none text-white"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn bg-[#2E7D32] hover:bg-[#1b5e20] text-white border-none w-full"
            >
              Subscribe
            </motion.button>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 pt-8 mt-8 text-center">
        <p className="text-sm text-gray-500">
          © {currentYear} <span className="text-white font-semibold">ShareBite</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
