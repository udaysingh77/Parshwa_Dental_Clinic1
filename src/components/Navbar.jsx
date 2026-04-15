import { useState, useEffect } from 'react';
import { Menu, X, Phone, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CLINIC } from '../data/clinicData';

const NAV_LINKS = [
  { href: '#home',        label: 'Home' },
  { href: '#about',       label: 'About' },
  { href: '#services',    label: 'Services' },
  { href: '#reviews',     label: 'Reviews' },
  { href: '#appointment', label: 'Appointment' },
  { href: '#faq',         label: 'FAQ' },
  { href: '#contact',     label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen]       = useState(false);
  const [scrolled, setScrolled]       = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowScrollTop(window.scrollY > 400);
      // Determine active section
      const sections = NAV_LINKS.map(l => l.href.substring(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      {/* Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-blue-900/10 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <span className="text-2xl">🦷</span>
            <div className="leading-tight">
              <span className="font-display font-bold text-blue-900 text-sm sm:text-base dark:text-blue-200 group-hover:text-blue-600 transition-colors">
                Parshwa Dental
              </span>
              <p className="text-xs text-blue-500 font-medium hidden sm:block">Dr. Drishti's Clinic</p>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeSection === link.href.substring(1)
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-700 hover:bg-blue-50 hover:text-blue-700 dark:text-slate-200 dark:hover:bg-blue-900/40'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Call button */}
            <a
              href={`tel:${CLINIC.phone}`}
              className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
            >
              <Phone size={16} />
              Call Now
            </a>
            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-md"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden glass border-t border-blue-100"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl font-medium transition-all ${
                      activeSection === link.href.substring(1)
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-700 hover:bg-blue-50 hover:text-blue-700'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={`tel:${CLINIC.phone}`}
                  className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-xl font-semibold mt-2"
                >
                  <Phone size={16} /> Call: {CLINIC.phone}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Scroll to top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="fixed bottom-28 right-6 z-50 w-12 h-12 bg-blue-600 text-white rounded-full shadow-xl shadow-blue-400/40 flex items-center justify-center hover:bg-blue-700 transition-colors"
          >
            <ChevronUp size={22} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
