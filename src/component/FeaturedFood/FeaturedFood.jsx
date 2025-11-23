import React from "react";
import { Link } from "react-router";
import { FaArrowRight } from "react-icons/fa6";
import { motion } from "motion/react";

const FeaturedFood = ({ food }) => {
  const { _id, foodName, foodImage, notes } = food;
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300 overflow-hidden border border-gray-100"
    >
      <figure className="relative overflow-hidden h-64">
        <motion.img
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
          src={foodImage}
          alt={foodName}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3">
          <div className="badge badge-secondary badge-lg shadow-md">Featured</div>
        </div>
      </figure>
      <div className="card-body p-6">
        <h2 className="card-title text-2xl font-bold text-gray-800 mb-2">
          {foodName}
        </h2>
        <p className="text-gray-600 mb-4 line-clamp-2">{notes}</p>
        <div className="card-actions justify-end mt-auto">
          <Link to={`/details/${_id}`}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn bg-[#2E7D32] hover:bg-[#1b5e20] text-white border-none px-6 flex items-center gap-2 rounded-full shadow-md"
            >
              Details <FaArrowRight />
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default FeaturedFood;
