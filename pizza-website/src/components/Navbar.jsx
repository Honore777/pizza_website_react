import React, { useState } from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Menu", href: "#menu" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
        {/* ✅ Logo Section */}
        <div className="flex items-center space-x-3">
          <img
            src="/images/logo.jpeg" // <-- replace with your actual logo path
            alt="MamaPizzalo Logo"
            className="w-12 h-12 rounded-full object-cover"
          />
          <h1 className="text-2xl font-extrabold text-orange-500 tracking-wide">
            MamaPizzalo
          </h1>
        </div>

        {/* ✅ Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-lg font-medium">
          {navLinks.map((link) => (
            <motion.li
              key={link.name}
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <a
                href={link.href}
                className="relative text-gray-700 hover:text-orange-500 transition duration-300"
              >
                {link.name}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-orange-500 transition-all duration-300 hover:w-full"></span>
              </a>
            </motion.li>
          ))}
        </ul>

        {/* ✅ Mobile Menu Button */}
        <button
          className="md:hidden text-gray-800 focus:outline-none text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* ✅ Mobile Dropdown Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white shadow-md"
        >
          <ul className="flex flex-col items-center space-y-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 hover:text-orange-500 text-lg transition duration-300"
              >
                {link.name}
              </a>
            ))}
          </ul>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
