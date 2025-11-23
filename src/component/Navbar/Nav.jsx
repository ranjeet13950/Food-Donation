import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import { toast } from "react-toastify";
import { motion } from "motion/react";
import { FaBars, FaSignOutAlt, FaThLarge } from "react-icons/fa";

const Nav = () => {
  const { user, handlesignOut } = useContext(AuthContext);

  const logoutUser = () => {
    handlesignOut()
      .then(() => {
        toast.success("Successfully LogOut!");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  const navLinks = (
    <>
      <li className="text-sm font-bold">
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "border-b-2 border-orange-300 text-orange-300 bg-transparent hover:bg-white/10"
              : "hover:bg-white/10 hover:text-orange-200 transition-colors"
          }
          to={"/"}
        >
          Home
        </NavLink>
      </li>

      <li className="text-sm font-bold">
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "border-b-2 border-orange-300 text-orange-300 bg-transparent hover:bg-white/10"
              : "hover:bg-white/10 hover:text-orange-200 transition-colors"
          }
          to={"/avlailablefood"}
        >
          Available Foods
        </NavLink>
      </li>
      {user && (
        <>
          <li className="text-sm font-bold">
            <NavLink
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-orange-300 text-orange-300 bg-transparent hover:bg-white/10"
                  : "hover:bg-white/10 hover:text-orange-200 transition-colors"
              }
              to={"/addfood"}
            >
              Add Food
            </NavLink>
          </li>
          <li className="text-sm font-bold">
            <NavLink
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-orange-300 text-orange-300 bg-transparent hover:bg-white/10"
                  : "hover:bg-white/10 hover:text-orange-200 transition-colors"
              }
              to={"/managefood"}
            >
              Manage My Food
            </NavLink>
          </li>
          <li className="text-sm font-bold">
            <NavLink
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-orange-300 text-orange-300 bg-transparent hover:bg-white/10"
                  : "hover:bg-white/10 hover:text-orange-200 transition-colors"
              }
              to={"/foodrequest"}
            >
              My Food Request
            </NavLink>
          </li>
        </>
      )}

      <li className="text-sm font-bold">
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "border-b-2 border-orange-300 text-orange-300 bg-transparent hover:bg-white/10"
              : "hover:bg-white/10 hover:text-orange-200 transition-colors"
          }
          to={"/blogs"}
        >
          Blog
        </NavLink>
      </li>
    </>
  );

  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-[#2E7D32]/90 backdrop-blur-md fixed z-50 text-white shadow-lg"
    >
      <div className="navbar responsive">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <FaBars className="text-xl" />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-[#2E7D32] rounded-box z-1 mt-3 w-52 p-2 shadow-lg border border-white/20"
            >
              {navLinks}
            </ul>
          </div>
          <Link
            to={"/"}
            className="flex items-center gap-1 md:text-2xl text-xl italic font-extrabold group"
          >
            <motion.span
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Share
            </motion.span>
            <motion.span
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="text-orange-300 text-2xl md:text-3xl"
            >
              Bite
            </motion.span>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-1">{navLinks}</ul>
        </div>
        <div className="navbar-end flex gap-3">
          {user ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar ring-2 ring-orange-300 ring-offset-2 ring-offset-[#2E7D32] transition-all hover:scale-105"
              >
                <div className="w-10 rounded-full">
                  <img
                    alt="User Avatar"
                    src={
                      user?.photoURL ||
                      "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                    }
                  />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-white text-gray-800 rounded-box z-1 mt-3 w-52 p-2 shadow-xl border border-gray-200"
              >
                <li className="menu-title text-gray-500">
                  {user.displayName || "User"}
                </li>
                <li>
                  <Link to="/managefood" className="justify-between hover:bg-green-50 hover:text-green-700">
                    <span className="flex items-center gap-2">
                      <FaThLarge /> Dashboard
                    </span>
                    <span className="badge badge-sm badge-primary">New</span>
                  </Link>
                </li>
                <li>
                  <button onClick={logoutUser} className="hover:bg-red-50 hover:text-red-600">
                    <FaSignOutAlt /> Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link to={"/login"}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn btn-sm md:btn-md bg-transparent border-white text-white hover:bg-white hover:text-[#2E7D32]"
                >
                  LogIn
                </motion.button>
              </Link>
              <Link to={"/signup"}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn btn-sm md:btn-md bg-orange-400 border-none text-white hover:bg-orange-500"
                >
                  SignUp
                </motion.button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Nav;
