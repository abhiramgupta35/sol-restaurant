import { useEffect, useRef, useState, useCallback } from 'react';
import {
  FiMapPin,
  FiPhone,
  FiClock,
  FiSend,
  FiUser,
  FiMail,
  FiMessageSquare,
  FiCheck,
  FiArrowRight,
} from 'react-icons/fi';
import { FaInstagram } from 'react-icons/fa';

/* ─── tiny reusable animated particle ─── */
function FloatingParticle({ delay, left, size, duration }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: `${left}%`,
        bottom: '-10px',
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(212,114,43,0.35), transparent 70%)',
        animation: `contactFloat ${duration}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
        pointerEvents: 'none',
      }}
    />
  );
}

export default function Contact() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', message: '' });
      }, 3500);
    },
    []
  );

  const contactCards = [
    {
      icon: <FiMapPin size={22} />,
      label: 'Visit Us',
      value: 'Tippusulthan Nagar, Murikkavu,\nWest Yakkara, Palakkad,\nKerala 678001',
      href: 'https://maps.google.com/?q=Sol+Cafe+Sultanpet+Palakkad',
      gradient: 'linear-gradient(135deg, #D4722B, #E8944A)',
    },
    {
      icon: <FiPhone size={22} />,
      label: 'Call Us',
      value: '098473 07072',
      href: 'tel:09847307072',
      gradient: 'linear-gradient(135deg, #B85E1F, #D4722B)',
    },
    {
      icon: <FiClock size={22} />,
      label: 'Opening Hours',
      value: 'Open Daily · Closes 10 PM',
      href: null,
      gradient: 'linear-gradient(135deg, #D4A843, #E8C468)',
    },
    {
      icon: <FaInstagram size={22} />,
      label: 'Follow Us',
      value: '@solca.fe',
      href: 'https://www.instagram.com/solca.fe/',
      gradient: 'linear-gradient(135deg, #E8944A, #D4722B)',
    },
  ];

  /* animation inline‑styles (keyframes injected via <style>) */
  const stagger = (i, base = 200) => ({
    transitionDelay: `${base + i * 120}ms`,
  });

  const particles = [
    { delay: 0, left: 10, size: 6, duration: 6 },
    { delay: 1.5, left: 25, size: 4, duration: 7 },
    { delay: 0.8, left: 45, size: 8, duration: 5 },
    { delay: 2, left: 65, size: 5, duration: 8 },
    { delay: 1, left: 80, size: 7, duration: 6 },
    { delay: 2.5, left: 92, size: 4, duration: 7 },
  ];

  return (
    <>
      {/* Inject component‑scoped keyframes */}
      <style>{`
        @keyframes contactFloat {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.4; }
          50% { transform: translateY(-180px) scale(1.4); opacity: 0.8; }
        }
        @keyframes contactPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(212,114,43,0.25); }
          50% { box-shadow: 0 0 0 12px rgba(212,114,43,0); }
        }
        @keyframes contactShine {
          0% { left: -100%; }
          100% { left: 200%; }
        }
        @keyframes successPop {
          0% { transform: scale(0.6); opacity: 0; }
          50% { transform: scale(1.15); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes confettiFall {
          0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(60px) rotate(360deg); opacity: 0; }
        }
        @keyframes iconBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      <section
        id="contact"
        ref={sectionRef}
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, var(--color-cream-dark) 0%, #EDD9C0 50%, #1A0E08 100%)',
          paddingTop: 'clamp(5rem, 10vw, 8rem)',
          paddingBottom: 'clamp(3rem, 6vw, 5rem)',
        }}
      >
        {/* ── Floating particles ── */}
        {particles.map((p, i) => (
          <FloatingParticle key={i} {...p} />
        ))}

        {/* ── Decorative blurs ── */}
        <div
          className="absolute"
          style={{
            top: '10%',
            right: '-5%',
            width: '420px',
            height: '420px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(212,114,43,0.12), transparent 70%)',
            filter: 'blur(60px)',
            pointerEvents: 'none',
          }}
        />
        <div
          className="absolute"
          style={{
            bottom: '20%',
            left: '-8%',
            width: '350px',
            height: '350px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(212,168,67,0.10), transparent 70%)',
            filter: 'blur(50px)',
            pointerEvents: 'none',
          }}
        />

        {/* ── Dot pattern accents ── */}
        <div className="dot-pattern absolute" style={{ top: 40, right: 60, opacity: 0.06 }} />
        <div className="dot-pattern absolute" style={{ bottom: 120, left: 40, opacity: 0.05, width: 80, height: 80 }} />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* ═══ Section Header ═══ */}
          <div
            className="text-center mb-20"
            style={{
              transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1)',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(40px)',
            }}
          >
            <span
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold tracking-[0.2em] uppercase mb-6"
              style={{
                background: 'rgba(212,114,43,0.1)',
                color: 'var(--color-primary)',
                border: '1px solid rgba(212,114,43,0.2)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  background: 'var(--color-primary)',
                  animation: 'contactPulse 2s ease-in-out infinite',
                }}
              />
              Get in Touch
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-script)',
                fontSize: 'clamp(2.8rem, 6vw, 4.2rem)',
                color: 'var(--color-brown)',
                marginBottom: '1rem',
                lineHeight: 1.1,
              }}
            >
              Contact Us
            </h2>
            <p
              className="section-subtitle"
              style={{
                maxWidth: '520px',
                margin: '0 auto',
              }}
            >
              Have a question or want to reserve a table? We'd love to hear
              from you!
            </p>
          </div>

          {/* ═══ Contact Info Cards (horizontal row) ═══ */}
          <div
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-20 px-2 sm:px-0"
            style={{
              transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
              transitionDelay: '300ms',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(30px)',
            }}
          >
            {contactCards.map((card, idx) => {
              const isHovered = hoveredCard === idx;
              const Wrapper = card.href ? 'a' : 'div';
              const linkProps = card.href
                ? {
                    href: card.href,
                    target: card.href.startsWith('http') ? '_blank' : undefined,
                    rel: card.href.startsWith('http') ? 'noopener noreferrer' : undefined,
                  }
                : {};

              return (
                <Wrapper
                  key={idx}
                  {...linkProps}
                  className="group relative"
                  style={{
                    padding: 'clamp(1.5rem, 3.5vw, 2.25rem)',
                    borderRadius: '20px',
                    background: isHovered
                      ? 'rgba(255,255,255,0.95)'
                      : 'rgba(255,255,255,0.55)',
                    border: `1px solid ${isHovered ? 'rgba(212,114,43,0.35)' : 'rgba(212,114,43,0.1)'}`,
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    boxShadow: isHovered
                      ? '0 20px 50px rgba(212,114,43,0.15), 0 0 0 1px rgba(212,114,43,0.1)'
                      : 'var(--shadow-sm)',
                    cursor: card.href ? 'pointer' : 'default',
                    transition: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                    transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
                    overflow: 'hidden',
                    ...stagger(idx, 300),
                  }}
                  onMouseEnter={() => setHoveredCard(idx)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Shine sweep on hover */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: isHovered ? '200%' : '-100%',
                      width: '60%',
                      height: '100%',
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
                      transition: 'left 0.6s ease',
                      pointerEvents: 'none',
                    }}
                  />

                  {/* Icon */}
                  <div
                    className="flex items-center justify-center mb-5"
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '14px',
                      background: isHovered ? card.gradient : 'linear-gradient(135deg, rgba(212,114,43,0.12), rgba(212,168,67,0.12))',
                      color: isHovered ? 'white' : 'var(--color-primary)',
                      transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                      animation: isHovered ? 'iconBounce 0.6s ease' : 'none',
                      boxShadow: isHovered ? '0 8px 20px rgba(212,114,43,0.3)' : 'none',
                    }}
                  >
                    {card.icon}
                  </div>

                  <p
                    className="text-xs font-bold uppercase tracking-[0.15em] mb-1.5"
                    style={{ color: 'var(--color-primary)' }}
                  >
                    {card.label}
                  </p>
                  <p
                    className="text-sm leading-relaxed whitespace-pre-line"
                    style={{ color: 'var(--color-text-light)' }}
                  >
                    {card.value}
                  </p>

                  {card.href && (
                    <div
                      className="flex items-center gap-1 mt-3"
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        color: 'var(--color-primary)',
                        opacity: isHovered ? 1 : 0,
                        transform: isHovered ? 'translateX(0)' : 'translateX(-8px)',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <span style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        {card.href.startsWith('tel') ? 'Call Now' : card.href.startsWith('http') ? 'Open' : 'View'}
                      </span>
                      <FiArrowRight size={12} />
                    </div>
                  )}
                </Wrapper>
              );
            })}
          </div>

          {/* ═══ Main Content: Map + Form ═══ */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-12 items-start px-2 sm:px-0">
            {/* ── Left: Map ── */}
            <div
              style={{
                transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1)',
                transitionDelay: '500ms',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateX(0)' : 'translateX(-40px)',
              }}
            >
              <div
                className="relative overflow-hidden"
                style={{
                  borderRadius: '24px',
                  border: '1px solid rgba(212,114,43,0.15)',
                  boxShadow: '0 20px 60px rgba(26,14,8,0.12)',
                }}
              >
                {/* Map header bar */}
                <div
                  className="flex items-center gap-3 px-6 py-4"
                  style={{
                    background: 'linear-gradient(135deg, rgba(44,24,16,0.95), rgba(26,14,8,0.95))',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  <div
                    className="flex items-center justify-center"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: 'linear-gradient(135deg, #D4722B, #B85E1F)',
                      boxShadow: '0 4px 12px rgba(212,114,43,0.4)',
                    }}
                  >
                    <FiMapPin size={16} color="white" />
                  </div>
                  <div>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: 'white', fontFamily: 'var(--font-heading)' }}
                    >
                      Our Location
                    </p>
                    <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
                      Sultanpet, Palakkad
                    </p>
                  </div>
                </div>

                {/* Google Map */}
                <iframe
                  title="Sol Cafe Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3921.123456789!2d76.6548!3d10.7781!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSol+Cafe+Sultanpet+Palakkad!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
                  width="100%"
                  height="320"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Quick contact row under map */}
              <div
                className="grid grid-cols-2 gap-4 mt-6"
                style={{
                  transition: 'all 0.8s ease',
                  transitionDelay: '700ms',
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(15px)',
                }}
              >
                <a
                  href="tel:09847307072"
                  className="group flex items-center gap-3 transition-all duration-400 hover:-translate-y-1"
                  style={{
                    padding: '14px 18px',
                    borderRadius: '18px',
                    background: 'rgba(255,255,255,0.7)',
                    border: '1px solid rgba(212,114,43,0.12)',
                    backdropFilter: 'blur(12px)',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 12px 35px rgba(212,114,43,0.18)';
                    e.currentTarget.style.borderColor = 'rgba(212,114,43,0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                    e.currentTarget.style.borderColor = 'rgba(212,114,43,0.12)';
                  }}
                >
                  <div
                    className="flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '12px',
                      background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))',
                      boxShadow: '0 4px 14px rgba(212,114,43,0.3)',
                    }}
                  >
                    <FiPhone size={16} color="white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold" style={{ color: 'var(--color-brown)', fontFamily: 'var(--font-heading)' }}>Call Us</p>
                    <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>Reserve a table</p>
                  </div>
                </a>
                <a
                  href="https://www.instagram.com/solca.fe/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 transition-all duration-400 hover:-translate-y-1"
                  style={{
                    padding: '14px 18px',
                    borderRadius: '18px',
                    background: 'rgba(255,255,255,0.7)',
                    border: '1px solid rgba(212,114,43,0.12)',
                    backdropFilter: 'blur(12px)',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 12px 35px rgba(212,114,43,0.18)';
                    e.currentTarget.style.borderColor = 'rgba(212,114,43,0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                    e.currentTarget.style.borderColor = 'rgba(212,114,43,0.12)';
                  }}
                >
                  <div
                    className="flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '12px',
                      background: 'linear-gradient(135deg, #E1306C, #C13584)',
                      boxShadow: '0 4px 14px rgba(225,48,108,0.25)',
                    }}
                  >
                    <FaInstagram size={16} color="white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold" style={{ color: 'var(--color-brown)', fontFamily: 'var(--font-heading)' }}>Instagram</p>
                    <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>@solca.fe</p>
                  </div>
                </a>
              </div>
            </div>

            {/* ── Right: Contact Form ── */}
            <div
              style={{
                transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1)',
                transitionDelay: '600ms',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateX(0)' : 'translateX(40px)',
              }}
            >
              <div
                className="relative"
                style={{
                  padding: 'clamp(2rem, 4vw, 2.75rem)',
                  paddingTop: 'clamp(2.5rem, 5vw, 3.25rem)',
                  borderRadius: '28px',
                  background: 'rgba(255,255,255,0.82)',
                  backdropFilter: 'blur(24px)',
                  WebkitBackdropFilter: 'blur(24px)',
                  border: '1px solid rgba(212,114,43,0.12)',
                  boxShadow: '0 24px 60px rgba(26,14,8,0.12), inset 0 1px 0 rgba(255,255,255,0.6)',
                }}
              >
                {/* Form decorative corner accent */}
                <div
                  className="absolute"
                  style={{
                    top: '-1px',
                    right: '-1px',
                    width: '80px',
                    height: '80px',
                    borderRadius: '0 28px 0 80px',
                    background: 'linear-gradient(135deg, transparent 40%, rgba(212,114,43,0.08))',
                    pointerEvents: 'none',
                  }}
                />

                <div className="flex items-center gap-3 mb-2">
                  <div
                    style={{
                      width: '40px',
                      height: '3px',
                      borderRadius: '2px',
                      background: 'linear-gradient(90deg, var(--color-primary), var(--color-gold))',
                    }}
                  />
                  <span
                    className="text-xs font-bold tracking-[0.15em] uppercase"
                    style={{ color: 'var(--color-primary)' }}
                  >
                    Message Us
                  </span>
                </div>
                <h3
                  className="mb-1"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(1.5rem, 3vw, 1.85rem)',
                    color: 'var(--color-brown)',
                    fontWeight: 700,
                    lineHeight: 1.2,
                  }}
                >
                  Send us a Message
                </h3>
                <p
                  className="mb-8"
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--color-text-light)',
                    lineHeight: 1.6,
                  }}
                >
                  We'll get back to you as soon as possible.
                </p>

                {submitted ? (
                  /* ── Success State ── */
                  <div
                    className="flex flex-col items-center justify-center py-12 relative"
                    style={{ animation: 'successPop 0.5s ease-out forwards' }}
                  >
                    {/* Confetti dots */}
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        style={{
                          position: 'absolute',
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          background: ['#D4722B', '#D4A843', '#B85E1F', '#F0A465'][i % 4],
                          top: '20%',
                          left: `${20 + i * 8}%`,
                          animation: `confettiFall 1.2s ease-out ${i * 0.1}s forwards`,
                          opacity: 0,
                        }}
                      />
                    ))}
                    <div
                      className="flex items-center justify-center mb-4"
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #D4722B, #D4A843)',
                        boxShadow: '0 8px 30px rgba(212,114,43,0.35)',
                      }}
                    >
                      <FiCheck size={28} color="white" strokeWidth={3} />
                    </div>
                    <h4
                      className="text-xl font-bold mb-2"
                      style={{
                        color: 'var(--color-brown)',
                        fontFamily: 'var(--font-heading)',
                      }}
                    >
                      Message Sent!
                    </h4>
                    <p className="text-sm text-center" style={{ color: 'var(--color-text-light)' }}>
                      Thank you for reaching out. We'll respond shortly.
                    </p>
                  </div>
                ) : (
                  /* ── Form ── */
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name */}
                    <div className="relative">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-[0.1em] mb-2"
                        style={{ color: 'var(--color-text-light)' }}
                      >
                        Your Name
                      </label>
                      <div className="relative">
                        <FiUser
                          className="absolute left-4 top-1/2"
                          style={{
                            color: focusedField === 'name' ? 'var(--color-primary)' : 'var(--color-text-light)',
                            transform: 'translateY(-50%)',
                            transition: 'color 0.3s ease',
                            opacity: 0.7,
                          }}
                          size={17}
                        />
                        <input
                          id="contact-name"
                          type="text"
                          placeholder="e.g. John Doe"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          style={{
                            width: '100%',
                            padding: '14px 16px 14px 44px',
                            borderRadius: '14px',
                            fontSize: '0.9rem',
                            fontFamily: 'var(--font-body)',
                            color: 'var(--color-text)',
                            background: focusedField === 'name' ? 'rgba(253,246,236,1)' : 'rgba(253,246,236,0.6)',
                            border: `2px solid ${focusedField === 'name' ? 'rgba(212,114,43,0.4)' : 'rgba(212,114,43,0.08)'}`,
                            outline: 'none',
                            transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                            boxShadow: focusedField === 'name' ? '0 4px 20px rgba(212,114,43,0.1)' : 'none',
                          }}
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="relative">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-[0.1em] mb-2"
                        style={{ color: 'var(--color-text-light)' }}
                      >
                        Your Email
                      </label>
                      <div className="relative">
                        <FiMail
                          className="absolute left-4 top-1/2"
                          style={{
                            color: focusedField === 'email' ? 'var(--color-primary)' : 'var(--color-text-light)',
                            transform: 'translateY(-50%)',
                            transition: 'color 0.3s ease',
                            opacity: 0.7,
                          }}
                          size={17}
                        />
                        <input
                          id="contact-email"
                          type="email"
                          placeholder="e.g. john@email.com"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          style={{
                            width: '100%',
                            padding: '14px 16px 14px 44px',
                            borderRadius: '14px',
                            fontSize: '0.9rem',
                            fontFamily: 'var(--font-body)',
                            color: 'var(--color-text)',
                            background: focusedField === 'email' ? 'rgba(253,246,236,1)' : 'rgba(253,246,236,0.6)',
                            border: `2px solid ${focusedField === 'email' ? 'rgba(212,114,43,0.4)' : 'rgba(212,114,43,0.08)'}`,
                            outline: 'none',
                            transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                            boxShadow: focusedField === 'email' ? '0 4px 20px rgba(212,114,43,0.1)' : 'none',
                          }}
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="relative">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-[0.1em] mb-2"
                        style={{ color: 'var(--color-text-light)' }}
                      >
                        Your Message
                      </label>
                      <div className="relative">
                        <FiMessageSquare
                          className="absolute left-4"
                          style={{
                            top: '16px',
                            color: focusedField === 'message' ? 'var(--color-primary)' : 'var(--color-text-light)',
                            transition: 'color 0.3s ease',
                            opacity: 0.7,
                          }}
                          size={17}
                        />
                        <textarea
                          id="contact-message"
                          placeholder="How can we help you?"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          onFocus={() => setFocusedField('message')}
                          onBlur={() => setFocusedField(null)}
                          style={{
                            width: '100%',
                            padding: '14px 16px 14px 44px',
                            borderRadius: '14px',
                            fontSize: '0.9rem',
                            fontFamily: 'var(--font-body)',
                            color: 'var(--color-text)',
                            background: focusedField === 'message' ? 'rgba(253,246,236,1)' : 'rgba(253,246,236,0.6)',
                            border: `2px solid ${focusedField === 'message' ? 'rgba(212,114,43,0.4)' : 'rgba(212,114,43,0.08)'}`,
                            outline: 'none',
                            resize: 'none',
                            transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                            boxShadow: focusedField === 'message' ? '0 4px 20px rgba(212,114,43,0.1)' : 'none',
                          }}
                        />
                      </div>
                    </div>

                    {/* Submit */}
                    <button
                      id="contact-submit"
                      type="submit"
                      className="group relative w-full flex items-center justify-center gap-2.5 overflow-hidden"
                      style={{
                        padding: '16px 32px',
                        borderRadius: '16px',
                        background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))',
                        backgroundSize: '200% 200%',
                        animation: 'gradientShift 3s ease infinite',
                        color: 'white',
                        fontFamily: 'var(--font-body)',
                        fontWeight: 700,
                        fontSize: '0.95rem',
                        border: 'none',
                        cursor: 'pointer',
                        boxShadow: '0 8px 30px rgba(212,114,43,0.35)',
                        transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                        letterSpacing: '0.03em',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 12px 40px rgba(212,114,43,0.5)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 8px 30px rgba(212,114,43,0.35)';
                      }}
                    >
                      {/* Shine effect */}
                      <div
                        className="absolute top-0 w-1/2 h-full pointer-events-none"
                        style={{
                          left: '-100%',
                          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                          animation: 'contactShine 3s ease-in-out infinite',
                        }}
                      />
                      <FiSend
                        size={18}
                        className="relative z-10"
                        style={{ transition: 'transform 0.3s ease' }}
                      />
                      <span className="relative z-10">Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
