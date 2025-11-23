import React, { useContext, useState } from "react";
import { FaRegEye, FaRegEyeSlash, FaGoogle, FaEnvelope, FaLock } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";
import { AuthContext } from "../../Context/AuthContext";
import { motion } from "motion/react";

const Login = () => {
  const [showPass, setShowPass] = useState(false);
  const { createUserWithGoogle, handleLoginWithEmailPass } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const resetPass = (e) => {
    e.preventDefault();
    const emailValue = document.getElementById("email")?.value;
    if (!emailValue) {
      toast.error("Please provide your email");
    } else {
      toast.info("Password reset feature coming soon!");
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    handleLoginWithEmailPass(email, password)
      .then(() => {
        toast.success("Successfully logged in!");
        navigate(location?.state || "/");
      })
      .catch((err) => {
        setError(err.message);
        toast.error(err.message);
      });
  };

  const handleUserWithGoogle = () => {
    createUserWithGoogle()
      .then(() => {
        toast.success("Logged in successfully!");
        navigate(location?.state || "/");
      })
      .catch((err) => {
        setError(err.message);
        toast.error(err.message);
      });
  };

  return (
    <div
      className="w-full min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{
        backgroundImage: "url('https://i.ibb.co/h1x6sGV9/victoria-shes-UC0-HZd-Uit-WY-unsplash.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      <title>LogIn - ShareBite</title>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-4xl bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row m-4 border border-white/20"
      >
        {/* Left Side - Welcome/Info */}
        <div className="md:w-1/2 p-10 flex flex-col justify-center items-center text-center bg-[#2E7D32]/80 text-white">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-4xl font-bold mb-4 italic">
              Share<span className="text-orange-300">Bite</span>
            </h1>
            <p className="text-lg mb-6">
              Welcome back! Log in to continue your journey of sharing and caring.
            </p>
            <div className="hidden md:block">
              <p className="text-sm opacity-80">Don&apos;t have an account yet?</p>
              <Link to="/signup">
                <button className="mt-4 px-6 py-2 border-2 border-white rounded-full hover:bg-white hover:text-[#2E7D32] transition-all font-semibold">
                  Sign Up
                </button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Right Side - Login Form */}
        <div className="md:w-1/2 p-10 bg-gray-900/80">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Login</h2>

          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            <div className="form-control">
              <label className="label">
                <span className="label-text text-gray-300 font-semibold">Email</span>
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  placeholder="Enter your email"
                  className="input input-bordered w-full pl-10 bg-gray-800 border-gray-700 text-white focus:border-[#2E7D32] focus:outline-none"
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text text-gray-300 font-semibold">Password</span>
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  required
                  name="password"
                  type={showPass ? "text" : "password"}
                  placeholder="Enter your password"
                  className="input input-bordered w-full pl-10 bg-gray-800 border-gray-700 text-white focus:border-[#2E7D32] focus:outline-none"
                />
                <div
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-white"
                >
                  {showPass ? <FaRegEyeSlash /> : <FaRegEye />}
                </div>
              </div>
              <label className="label">
                <a onClick={resetPass} className="label-text-alt link link-hover text-[#2E7D32]">
                  Forgot password?
                </a>
              </label>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn bg-[#2E7D32] hover:bg-[#1b5e20] text-white border-none w-full text-lg mt-2"
            >
              Login
            </motion.button>
          </form>

          <div className="divider divider-neutral text-gray-400 my-6">OR</div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleUserWithGoogle}
            className="btn btn-outline w-full border-gray-600 text-white hover:bg-white hover:text-black hover:border-white flex items-center gap-2"
          >
            <FaGoogle className="text-red-500" />
            Continue with Google
          </motion.button>

          <div className="mt-6 text-center md:hidden">
            <p className="text-gray-400 text-sm">
              Don&apos;t have an account?{" "}
              <Link to="/signup" className="text-[#2E7D32] font-bold hover:underline">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
