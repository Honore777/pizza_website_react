import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import MenuSection from "./components/MenuSection";
import FloatingWhatsapp from "./components/FloatingWhatsapp";
import ContactSection from "./components/ContactSection";

import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center bg-orange-50">
        <Hero />
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-white">
        <Features />
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-16 bg-white">
        <MenuSection />
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-orange-50">
        <ContactSection />
      </section>

      <Footer />

      <FloatingWhatsapp />
    </>
  );
}

export default App;
