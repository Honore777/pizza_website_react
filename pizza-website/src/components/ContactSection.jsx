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
        <div className="grid md:grid-cols-4 gap-10 text-gray-700 text-lg">

          {/* Location */}
          <div className="flex flex-col items-center">
            <span className="text-3xl mb-2">📍</span>
            <h3 className="font-semibold text-xl text-gray-900 mb-1">
              Visit Us
            </h3>
            <p className="font-medium">KG 326 Street</p>
            <p>Kigali, Rwanda</p>

            {/* Google Maps Link */}
            <a
              href="https://maps.app.goo.gl/2XSg872rRhWxpDZu7"
              target="_blank"
              className="text-orange-500 hover:text-orange-600 mt-2 underline"
            >
              View on Google Maps
            </a>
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
              +250 790 509 7835
            </a>
          </div>

          {/* Working Hours */}
          <div className="flex flex-col items-center">
            <span className="text-3xl mb-2">🕓</span>
            <h3 className="font-semibold text-xl text-gray-900 mb-3">
              Working Hours
            </h3>

            <div className="bg-white shadow rounded-xl px-4 py-3 text-sm leading-relaxed w-full max-w-xs">
              <p className="font-semibold text-orange-500">Monday – Friday</p>
              <p className="mb-3">10:00 AM – 9:00 PM</p>

              <p className="font-semibold text-orange-500">Saturday – Sunday</p>
              <p>10:00 AM – 9:30 PM</p>
            </div>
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

        {/* Google Maps Embed */}
        <div className="mt-16">
         
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3937.8590792244095!2d30.110710400000013!3d-1.9329054999999946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dca763c0684829%3A0x30ebd4dab11a320a!2sMama%20Pizzalo!5e0!3m2!1sen!2srw!4v1763565671690!5m2!1sen!2srw"
           width="100%" 
           height="350"
            
            allowfullscreen="" 
            loading="lazy" 
            referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>

        {/* Whatsapp Order Button */}
        <div className="mt-12">
          <a
            href="https://wa.me/250790597835?text=Order!%20I%20want%20to%20Every%20to%20Delicious%20an%20%20🍕"
            target="_blank"
            className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full font-semibold text-lg transition shadow-lg"
          >
            Order Now on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
