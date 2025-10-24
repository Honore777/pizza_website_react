import React from "react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
          Contact Us
        </h2>
        <div className="w-24 h-1 bg-orange-500 mx-auto mb-12"></div>

        {/* Contact Info Grid */}
        <div className="flex flex-col md:flex-row justify-around items-center gap-8 text-gray-700 text-lg">
          {/* Location */}
          <div className="flex flex-col items-center">
            <span className="text-3xl mb-2">📍</span>
            <h3 className="font-semibold text-xl text-gray-900 mb-1">
              Visit Us
            </h3>
            <p>Kigali, Rwanda</p>
          </div>

          {/* Phone */}
          <div className="flex flex-col items-center">
            <span className="text-3xl mb-2">📞</span>
            <h3 className="font-semibold text-xl text-gray-900 mb-1">
              Call Us
            </h3>
            <a
              href="tel:+2507905097835"
              className="text-orange-500 hover:text-orange-600 font-medium"
            >
              +250 7905097835
            </a>
          </div>

          {/* Working Hours */}
          <div className="flex flex-col items-center">
            <span className="text-3xl mb-2">🕓</span>
            <h3 className="font-semibold text-xl text-gray-900 mb-1">
              Working Hours
            </h3>
             <p>
             
              <u><strong>We are open</strong></u>
              
              </p>

            <p>
             
              Mon - Sun: 9:00 AM - 10:00 PM
              
              </p>
              

          </div>

          {/* Email */}
          <div className="flex flex-col items-center">
            <span className="text-3xl mb-2">📧</span>
            <h3 className="font-semibold text-xl text-gray-900 mb-1">
              Email Us
            </h3>
            <a
              href="mailto:pizzalomama@gmail.com"
              className="text-orange-500 hover:text-orange-600 font-medium"
            >
              pizzalomama@gmail.com
            </a>
          </div>
        </div>

        {/* Call-to-Action Button */}
        <div className="mt-12">
          <a
            href="#menu"
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition"
          >
            Order Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
