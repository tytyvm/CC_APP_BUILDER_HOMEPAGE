import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Dumbbell } from 'lucide-react'
import './Navbar.css'

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <motion.nav
      className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="navbar__container container">
        <a href="#home" className="navbar__logo" onClick={(e) => { e.preventDefault(); scrollToSection('home') }}>
          <Dumbbell size={28} />
          <span>FitApp Studio</span>
        </a>

        <div className="navbar__links">
          <button onClick={() => scrollToSection('home')}>Home</button>
          <button onClick={() => scrollToSection('examples')}>Examples</button>
          <button onClick={() => scrollToSection('contact')}>Contact</button>
        </div>

        <button
          className="navbar__mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {isMobileMenuOpen && (
          <motion.div
            className="navbar__mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <button onClick={() => scrollToSection('home')}>Home</button>
            <button onClick={() => scrollToSection('examples')}>Examples</button>
            <button onClick={() => scrollToSection('contact')}>Contact</button>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}

export default Navbar
