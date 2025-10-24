import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[100vh] w-full flex flex-col items-center justify-center text-center overflow-hidden"

    >
      {/* Background Image with Floating Animation */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/burger.jpeg')" }}
        animate={{
          scale: [1, 1.05, 1],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 4,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      ></motion.div>

      {/* Overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Text Content */}
      <div className="relative z-10 text-white px-6">
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold text-orange-400 mb-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 3}}
        >
          Welcome to MamaPizzalo
        </motion.h1>

        <motion.h2
          className="text-xl md:text-2xl text-gray-200 font-semibold mb-4 uppercase tracking-wide"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3 }}
        >
          Exploring Exquisite Cuisine
        </motion.h2>

        <motion.p
          className="max-w-2xl mx-auto text-gray-300 text-lg mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6 }}
        >
          “Craving happiness? Dive into pizzas, burgers, and bites made to spark
          pure joy — one delicious moment at a time.”
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex flex-col md:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.9 }}
        >
          <a
            href="#menu"
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition"
          >
            View Our Menu ↓
          </a>
          <a
            href="#contact"
            className="border-2 border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white px-8 py-3 rounded-full font-semibold text-lg transition"
          >
            Contact Us
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
