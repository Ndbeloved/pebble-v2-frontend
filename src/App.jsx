import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Terminal from './components/Terminal'
import DownloadSection from './components/DownloadSection'
import Features from './components/Features'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    // Scroll reveal animations
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
      reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
          element.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    return () => window.removeEventListener('scroll', revealOnScroll);
  }, []);

  return (
    <>
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      
      <Header />
      
      <main>
        <Hero />
        <Terminal />
        <DownloadSection />
        <Features />
      </main>
      
      <Footer />
    </>
  )
}

export default App