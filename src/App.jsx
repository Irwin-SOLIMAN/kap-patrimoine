import React, { useEffect, useState } from 'react'
import SEO from './components/SEO'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <SEO />

      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="skip-to-content"
        aria-label="Aller au contenu principal"
      >
        Aller au contenu principal
      </a>

      {/* Sticky Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white shadow-lg py-3'
            : 'bg-transparent py-5'
        }`}
        role="navigation"
        aria-label="Navigation principale"
      >
        <div className="section-container">
          <div className="flex items-center justify-between">
            <a
              href="#hero"
              className={`text-2xl font-bold transition-colors ${
                isScrolled ? 'text-primary-700' : 'text-white'
              }`}
              aria-label="Retour à l'accueil"
            >
              KAP <span className="text-gold-500">Patrimoine</span>
            </a>

            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#about"
                className={`font-medium transition-colors hover:text-gold-500 ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                À propos
              </a>
              <a
                href="#services"
                className={`font-medium transition-colors hover:text-gold-500 ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                Services
              </a>
              <a
                href="#why-us"
                className={`font-medium transition-colors hover:text-gold-500 ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                Nos atouts
              </a>
              <a
                href="#contact"
                className="btn-primary"
              >
                Contact
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              className={`md:hidden ${isScrolled ? 'text-gray-700' : 'text-white'}`}
              aria-label="Menu de navigation mobile"
              aria-expanded="false"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main id="main-content" role="main">
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
