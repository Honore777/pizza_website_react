import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 text-center">
      <div className="max-w-6xl mx-auto px-6">
        {/* Brand Name */}
        <h3 className="text-xl font-bold text-orange-500 mb-2">
          Mama Pizzalo
        </h3>

        {/* Divider Line */}
        <div className="w-16 h-1 bg-orange-500 mx-auto mb-4"></div>

        {/* Copyright Text */}
        <p className="text-gray-300 text-sm">
          © {new Date().getFullYear()}{" "}
          <span className="font-medium text-white">MamaPizzalo</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
