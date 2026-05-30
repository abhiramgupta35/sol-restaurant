import { useEffect, useRef, useState } from 'react';
import { FiCoffee, FiHeart, FiStar } from 'react-icons/fi';

export default function About() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: <FiCoffee size={24} />,
      title: 'Freshly Brewed',
      desc: 'Handcrafted coffee & beverages made with premium beans',
    },
    {
      icon: <FiHeart size={24} />,
      title: 'Made with Love',
      desc: 'Traditional Kerala recipes passed down through generations',
    },
    {
      icon: <FiStar size={24} />,
      title: 'Cozy Vibes',
      desc: 'A warm, inviting atmosphere perfect for every occasion',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ background: 'var(--color-cream)' }}
    >
      {/* Decorative elements */}
      <div
        className="absolute top-10 right-10 w-20 h-20 rounded-full opacity-10"
        style={{ background: 'var(--color-primary)' }}
      />
      <div
        className="absolute bottom-20 left-5 w-14 h-14 rounded-full opacity-8"
        style={{ background: 'var(--color-gold)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div
            className={`relative transition-all duration-1000 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            {/* Orange accent circle behind the image */}
            <div
              className="absolute -top-6 -left-6 w-full h-full rounded-[32px] z-0"
              style={{
                background: 'linear-gradient(135deg, #D4722B, #D4A843)',
                opacity: 0.15,
              }}
            />
            <div className="relative z-10 rounded-[32px] overflow-hidden shadow-xl">
              <img
                src="/images/cafe-interior.webp"
                alt="Sol Cafe interior"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
              {/* Overlay gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(26,14,8,0.3), transparent 50%)',
                }}
              />
            </div>
            {/* Floating stat card */}
            <div
              className="absolute bottom-6 left-6 z-20 glass-card px-5 py-3 flex items-center gap-3"
              style={{
                background: 'rgba(255,255,255,0.92)',
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                style={{ background: 'linear-gradient(135deg, #D4722B, #D4A843)' }}
              >
                <FiStar size={18} color="white" />
              </div>
              <div>
                <div className="text-xl font-bold leading-none mb-1" style={{ color: 'var(--color-brown)' }}>
                  4.5★
                </div>
                <div className="text-[10px] leading-none uppercase tracking-wider text-neutral-500 font-semibold">
                  Rating
                </div>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <span
              className="text-sm font-semibold tracking-widest uppercase mb-4 block"
              style={{ color: 'var(--color-primary)' }}
            >
              Our Story
            </span>
            <h2
              className="mb-6"
              style={{
                fontFamily: 'var(--font-script)',
                fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                color: 'var(--color-brown)',
                lineHeight: 1.2,
              }}
            >
              Welcome to Sol Cafe
            </h2>
            <p
              className="mb-4 leading-relaxed"
              style={{
                color: 'var(--color-text-light)',
                fontSize: '1.05rem',
              }}
            >
              Nestled in the heart of Sultanpet, Palakkad, Sol Cafe is your cozy culinary
              retreat where authentic Kerala flavors meet modern cafe culture. From our
              signature fish curry to our loaded burgers and refreshing beverages — every
              dish is crafted with love and the finest local ingredients.
            </p>
            <p
              className="mb-8 leading-relaxed"
              style={{
                color: 'var(--color-text-light)',
                fontSize: '1.05rem',
              }}
            >
              Whether you're catching up with friends over coffee, enjoying a hearty meal
              with family, or simply looking for a peaceful spot to unwind — Sol Cafe
              welcomes you with open arms and outdoor seating that's pet-friendly too.
            </p>

            {/* Feature Grid */}
            <div className="grid gap-5">
              {features.map((f, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-4 rounded-2xl transition-all duration-300 hover:shadow-md cursor-default"
                  style={{
                    background: 'rgba(212, 114, 43, 0.04)',
                    border: '1px solid rgba(212, 114, 43, 0.08)',
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, rgba(212,114,43,0.12), rgba(212,168,67,0.12))',
                      color: 'var(--color-primary)',
                    }}
                  >
                    {f.icon}
                  </div>
                  <div>
                    <h3
                      className="text-base font-semibold mb-1"
                      style={{ color: 'var(--color-brown)' }}
                    >
                      {f.title}
                    </h3>
                    <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
