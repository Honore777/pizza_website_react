import React from "react";
import { motion } from "framer-motion";

const Features = () => {
  const features = [
    {
      icon: "🚀",
      title: "Fast Delivery",
      description: "Get your favorite meals delivered to your door in minutes.",
    },
    {
      icon: "🍅",
      title: "Fresh Ingredients",
      description: "We use only the freshest ingredients for a rich taste.",
    },
    {
      icon: "💰",
      title: "Affordable Prices",
      description: "Enjoy delicious food without breaking the bank.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50" id="features">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Section title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4"
        >
          Why Choose Us?
        </motion.h2>

        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "6rem" }}
          transition={{ duration: 0.8 }}
          className="h-1 bg-orange-500 mx-auto mb-12"
        ></motion.div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.07, rotate: 1 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-orange-500 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
