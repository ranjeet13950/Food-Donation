import React from "react";
import { Link } from "react-router";
import { motion } from "motion/react";

const Banner = () => {
  return (
    <div
      className="hero min-h-screen"
      style={{
        backgroundImage:
          "url(/banner_bg.png)",
      }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content text-neutral-content text-center">
        <div className="max-w-md">
          <motion.h1
            initial={{ scale: 0 }}
            animate={{ scale: 1, transition: { duration: 2 } }}
            className="mb-5 text-5xl font-bold"
          >
            Join the Fight Aganist{" "}
            <motion.span
              animate={{
                color: ["#50cc0d", "#33ff33", "#5ff60e"],
                transition: { duration: 4, repeat: Infinity },
              }}
            >
              Food Waste
            </motion.span>{" "}
          </motion.h1>
          <motion.p
            className="mb-5"


            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2, ease: 'easeOut' }}

          >
            Share your surplus food with those who neees it most. Together, we
            can build a community where no one sleeps hungry.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 3, ease: 'easeOut' }}
            className="flex items-center justify-center gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                className="border-2 border-white px-6 py-3 rounded-full font-bold text-white hover:bg-white hover:text-[#2E7D32] transition-colors duration-300"
                to={"/avlailablefood"}
              >
                Explore Food
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                className="bg-[#2E7D32] border-2 border-[#2E7D32] px-6 py-3 rounded-full font-bold text-white hover:bg-[#1b5e20] hover:border-[#1b5e20] transition-colors duration-300 shadow-lg"
                to={"/addfood"}
              >
                Donate Food
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
