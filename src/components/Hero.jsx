import { useEffect, useRef } from 'react';
import { FiArrowDown } from 'react-icons/fi';
import { FaDog, FaTree } from 'react-icons/fa';

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const children = el.querySelectorAll('[data-animate]');
    children.forEach((child, i) => {
      child.style.opacity = '0';
      setTimeout(() => {
        child.style.opacity = '1';
        child.classList.add('animate-fade-in-up');
      }, i * 150);
    });
  }, []);

  const scrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[75vh] md:min-h-screen flex items-center justify-center overflow-hidden py-20 md:py-0"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #1A0E08 0%, #2C1810 40%, #1A0E08 100%)',
          }}
        />
        {/* Decorative orange circles */}
        <div
          className="absolute top-20 right-[-100px] w-[400px] h-[400px] rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, #D4722B, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-20 left-[-80px] w-[300px] h-[300px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #D4A843, transparent 70%)',
          }}
        />
        {/* Subtle dot pattern */}
        <div
          className="absolute top-10 left-10 dot-pattern"
          style={{ width: '80px', height: '80px', opacity: 0.08 }}
        />
        <div
          className="absolute bottom-32 right-20 dot-pattern"
          style={{ width: '100px', height: '100px', opacity: 0.06 }}
        />
      </div>

      {/* Floating food images */}
      <div className="absolute top-[8%] right-[4%] w-20 h-20 md:top-[15%] md:right-[8%] md:w-64 md:h-64 rounded-full overflow-hidden shadow-2xl animate-float z-10 border-2 md:border-4 border-[#D4722B]/30">
        <img
          src="/images/hero-burger.webp"
          alt="Gourmet burger"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute bottom-[20%] right-[3%] w-16 h-16 md:bottom-[18%] md:right-[5%] md:w-44 md:h-44 rounded-full overflow-hidden shadow-2xl animate-float-reverse z-10 border-2 md:border-4 border-[#D4A843]/30"
        style={{ animationDelay: '1s' }}
      >
        <img
          src="/images/coffee-latte.webp"
          alt="Coffee latte"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute top-[25%] left-[3%] w-18 h-18 md:top-[30%] md:left-[3%] md:w-48 md:h-48 rounded-full overflow-hidden shadow-2xl animate-float z-10 border-2 md:border-4 border-[#D4722B]/20"
        style={{ animationDelay: '2s' }}
      >
        <img
          src="/images/fish-curry.webp"
          alt="Kerala fish curry"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <div data-animate className="mb-6">
          <span
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium tracking-wider uppercase"
            style={{
              background: 'rgba(212, 114, 43, 0.15)',
              color: '#F0A465',
              border: '1px solid rgba(212, 114, 43, 0.3)',
            }}
          >
            <span className="w-2 h-2 rounded-full bg-[#D4722B] animate-pulse" />
            Open Now · Closes 10 PM
          </span>
        </div>

        {/* Main Title */}
        <h1
          data-animate
          className="mb-4 text-white leading-tight"
          style={{
            fontFamily: 'var(--font-script)',
            fontSize: 'clamp(3.5rem, 10vw, 7rem)',
            textShadow: '0 4px 30px rgba(212, 114, 43, 0.3)',
          }}
        >
          Sol Cafe
        </h1>

        {/* Subtitle */}
        <p
          data-animate
          className="text-lg md:text-xl mb-2 font-light"
          style={{
            color: 'rgba(255,255,255,0.7)',
            fontFamily: 'var(--font-heading)',
            fontStyle: 'italic',
          }}
        >
          Sultanpet, Palakkad
        </p>

        {/* Tagline */}
        <p
          data-animate
          className="text-base md:text-lg mb-8 max-w-lg mx-auto"
          style={{ color: 'rgba(255,255,255,0.55)' }}
        >
          Authentic Kerala cuisine meets modern cafe vibes. Savor every bite in our cozy retreat.
        </p>

        {/* Service badges */}
        <div data-animate className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium"
            style={{
              background: 'rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.7)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <FaTree size={14} style={{ color: '#4CAF50' }} />
            Outdoor Seating
          </span>
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium"
            style={{
              background: 'rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.7)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <FaDog size={14} style={{ color: '#D4A843' }} />
            Dogs Allowed Outside
          </span>
        </div>

        {/* CTA Buttons */}
        <div data-animate className="flex flex-wrap items-center justify-center gap-4 mt-10 md:mt-12">
          <button onClick={scrollToMenu} className="btn-primary !text-base !px-8 !py-4">
            Explore Menu
            <FiArrowDown className="animate-bounce" />
          </button>
          <button onClick={scrollToAbout} className="btn-secondary !text-base !px-8 !py-4 !text-white/80 !border-white/30 hover:!bg-white/10 hover:!text-white">
            Know More
          </button>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 w-full z-20">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-[60px] md:h-[80px]"
        >
          <path
            d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z"
            fill="#FDF6EC"
          />
        </svg>
      </div>
    </section>
  );
}
