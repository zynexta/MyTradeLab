import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import StatsBand from './components/StatsBand';
import HowItWorks from './components/HowItWorks';
import WhiteLabel from './components/WhiteLabel';
import WhiteLabelModal from './components/WhiteLabelModal';
import WaitlistModal from './components/WaitlistModal';
import SignalQModal from './components/SignalQModal';
import AboutModal from './components/AboutModal';
import BlogModal from './components/BlogModal';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function App() {
  const [whiteLabelModalOpen, setWhiteLabelModalOpen] = useState(false);
  const [waitlistModalOpen, setWaitlistModalOpen] = useState(false);
  const [signalQModalOpen, setSignalQModalOpen] = useState(false);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [blogModalOpen, setBlogModalOpen] = useState(false);

  // Triggered when clicking "Start for free →" or "Get started"
  const handleStartFree = () => {
    // Smooth scroll down to products or open SignalQ
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#162447] flex flex-col selection:bg-[#C9A84C]/20 selection:text-[#162447]">
      {/* 1. Navigation */}
      <Navbar
        onOpenWhiteLabel={() => setWhiteLabelModalOpen(true)}
        onOpenAbout={() => setAboutModalOpen(true)}
        onOpenBlog={() => setBlogModalOpen(true)}
      />

      <main className="flex-grow">
        {/* 2. Hero Section (with Market Coverage Strip) */}
        <Hero onStartFree={handleStartFree} />

        {/* 3. Products Section */}
        <Products
          onExploreSignalQ={() => setSignalQModalOpen(true)}
          onJoinWaitlist={() => setWaitlistModalOpen(true)}
        />

        {/* 4. Statistics Band */}
        <StatsBand />

        {/* 5. How It Works */}
        <HowItWorks onStartFree={handleStartFree} />

        {/* 6. White-label Section */}
        <WhiteLabel onOpenEnquiry={() => setWhiteLabelModalOpen(true)} />

        {/* 7. Testimonials */}
        <Testimonials />
      </main>

      {/* 8. Footer */}
      <Footer
        onOpenAbout={() => setAboutModalOpen(true)}
        onOpenWhiteLabel={() => setWhiteLabelModalOpen(true)}
        onOpenBlog={() => setBlogModalOpen(true)}
        onOpenSignalQ={() => setSignalQModalOpen(true)}
        onOpenWaitlist={() => setWaitlistModalOpen(true)}
      />

      {/* Interactive Modals */}
      <WhiteLabelModal
        isOpen={whiteLabelModalOpen}
        onClose={() => setWhiteLabelModalOpen(false)}
      />

      <WaitlistModal
        isOpen={waitlistModalOpen}
        onClose={() => setWaitlistModalOpen(false)}
      />

      <SignalQModal
        isOpen={signalQModalOpen}
        onClose={() => setSignalQModalOpen(false)}
        onStartFree={handleStartFree}
      />

      <AboutModal
        isOpen={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
      />

      <BlogModal
        isOpen={blogModalOpen}
        onClose={() => setBlogModalOpen(false)}
      />
    </div>
  );
}
