import { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { FaInstagram } from 'react-icons/fa';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 shadow-lg'
          : 'py-5'
      }`}
      style={{
        background: scrolled
          ? 'rgba(26, 14, 8, 0.92)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="flex items-center gap-2 group"
        >
          <img
            src="/images/LOGO.webp"
            alt="Sol Cafe Logo"
            className="w-10 h-10 object-contain rounded-full transition-all duration-300 group-hover:scale-110"
            style={{
              boxShadow: '0 4px 15px rgba(212, 114, 43, 0.3)',
            }}
          />
          <span
            className="text-2xl text-white transition-all duration-300"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            Sol Cafe
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-sm font-medium tracking-wide uppercase transition-all duration-300 relative group"
                style={{ color: 'rgba(255,255,255,0.85)' }}
                onMouseEnter={(e) => (e.target.style.color = '#F0A465')}
                onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.85)')}
              >
                {link.label}
                <span
                  className="absolute bottom-[-4px] left-0 h-[2px] w-0 transition-all duration-300 group-hover:w-full"
                  style={{ background: '#D4722B' }}
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://www.instagram.com/solca.fe/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/80 hover:text-[#F0A465] transition-colors duration-300"
          >
            <FaInstagram size={20} />
          </a>
          <a
            href="tel:09847307072"
            className="btn-primary !py-2.5 !px-5 !text-sm"
          >
            Book a Table
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          id="mobile-menu-toggle"
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ background: 'rgba(26, 14, 8, 0.98)' }}
      >
        <ul className="flex flex-col items-center gap-6 py-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-white/90 text-lg font-medium tracking-wider uppercase hover:text-[#F0A465] transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href="tel:09847307072" className="btn-primary !text-sm">
              Book a Table
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
