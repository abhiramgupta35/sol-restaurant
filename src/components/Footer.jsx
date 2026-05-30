import { FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { FiMapPin, FiPhone, FiHeart } from 'react-icons/fi';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #1A0E08, #0D0906)' }}
    >
      {/* Top wave removed — Contact section gradient now transitions seamlessly into footer */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/images/LOGO.webp"
                alt="Sol Cafe Logo"
                className="w-12 h-12 object-contain rounded-full"
                style={{
                  boxShadow: '0 4px 15px rgba(212, 114, 43, 0.4)',
                }}
              />
              <span
                className="text-3xl text-white"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                Sol Cafe
              </span>
            </div>
            <p
              className="text-sm leading-relaxed mb-6 max-w-xs"
              style={{ color: 'rgba(255,255,255,0.45)' }}
            >
              Your cozy culinary retreat in the heart of Sultanpet, Palakkad. Authentic
              Kerala cuisine meets modern cafe culture.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/solca.fe/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  color: 'rgba(255,255,255,0.6)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #D4722B, #B85E1F)';
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.borderColor = 'transparent';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                  e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                }}
                aria-label="Instagram"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="https://wa.me/919847307072"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  color: 'rgba(255,255,255,0.6)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #25D366, #128C7E)';
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.borderColor = 'transparent';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                  e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                }}
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="text-base font-semibold mb-5"
              style={{
                color: 'white',
                fontFamily: 'var(--font-heading)',
              }}
            >
              Quick Links
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-sm transition-all duration-300 hover:pl-2 inline-flex items-center gap-2"
                    style={{ color: 'rgba(255,255,255,0.5)' }}
                    onMouseEnter={(e) => (e.target.style.color = '#F0A465')}
                    onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.5)')}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#D4722B' }} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3
              className="text-base font-semibold mb-5"
              style={{
                color: 'white',
                fontFamily: 'var(--font-heading)',
              }}
            >
              Find Us
            </h3>
            <div className="space-y-4">
              <a
                href="https://maps.google.com/?q=Sol+Cafe+Sultanpet+Palakkad"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group"
              >
                <FiMapPin
                  size={16}
                  className="shrink-0 mt-1"
                  style={{ color: '#D4722B' }}
                />
                <span
                  className="text-sm transition-colors duration-300 group-hover:text-[#F0A465]"
                  style={{ color: 'rgba(255,255,255,0.5)' }}
                >
                  Tippusulthan Nagar, Murikkavu,
                  <br />
                  West Yakkara, Palakkad,
                  <br />
                  Kerala 678001
                </span>
              </a>
              <a
                href="tel:09847307072"
                className="flex items-center gap-3 group"
              >
                <FiPhone size={16} className="shrink-0" style={{ color: '#D4722B' }} />
                <span
                  className="text-sm transition-colors duration-300 group-hover:text-[#F0A465]"
                  style={{ color: 'rgba(255,255,255,0.5)' }}
                >
                  098473 07072
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-full h-[1px] mb-6"
          style={{
            background: 'linear-gradient(to right, transparent, rgba(212,114,43,0.3), transparent)',
          }}
        />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            © {new Date().getFullYear()} Sol Cafe, Sultanpet, Palakkad. All rights reserved.
          </p>
          <p className="text-xs flex items-center gap-1" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Made with <FiHeart size={12} style={{ color: '#D4722B' }} /> in Kerala
          </p>
        </div>
      </div>
    </footer>
  );
}
