import React from "react";
import menuItems from "../data/menuItems";

const MenuSection = () => {
  return (
    <section id="menu" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
          Our Delicious Menu
        </h2>
        <h3 className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          Every pizza we bake and every burger we grill tells a story — of fresh
          ingredients, bold flavors, and a love for good food.
        </h3>
        <div className="w-24 h-1 bg-orange-500 mx-auto mb-12"></div>

        {/* Menu Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="
                bg-gray-50 rounded-2xl shadow-md 
                hover:shadow-2xl 
                transform hover:-translate-y-2 
                transition-all duration-300 
                overflow-hidden group
              "
            >
              {/* Image with hover zoom */}
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="
                    w-full h-56 object-cover 
                    transform group-hover:scale-110 
                    transition-transform duration-500 ease-in-out
                  "
                />
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="text-orange-500 font-bold text-lg">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
