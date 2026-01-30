
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Roadmap from './components/Roadmap';
import CaseStudies from './components/CaseStudies';
import RegistrationModal from './components/RegistrationModal';
import Footer from './components/Footer';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-[#0a0f1f] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-blue-900/40 rounded-full filter blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-20%] w-[50%] h-[50%] bg-indigo-900/40 rounded-full filter blur-3xl opacity-50 animate-pulse animation-delay-4000"></div>
      </div>
      <div className="relative z-10">
        <Header onRegisterClick={handleOpenModal} />
        <main>
          <Hero onRegisterClick={handleOpenModal} />
          <Stats />
          <Roadmap />
          <CaseStudies />
        </main>
        <Footer />
      </div>
      <RegistrationModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  );
}

export default App;
