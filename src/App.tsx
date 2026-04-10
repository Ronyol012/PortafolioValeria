import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Bio from './components/Bio';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Services from './components/Services';
import CallToAction from './components/CallToAction';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen bg-void">
      {/* Film grain overlay */}
      <div className="grain" aria-hidden="true" />

      <Navbar />
      <Hero />
      <Bio />
      <Gallery />
      <Testimonials />
      <Services />
      <CallToAction />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
