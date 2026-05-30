import { useEffect, useRef, useState } from 'react';

const menuData = [
  {
    category: 'Main Course',
    emoji: '🍛',
    items: [
      { name: 'Fish Curry', price: 180, tag: 'Bestseller', image: '/images/fish-curry.webp' },
      { name: 'Beef Curry', price: 180, tag: 'Popular', image: '/images/beef-curry.webp' },
      { name: 'Egg Curry', price: 90, note: '1 Egg', image: null },
      { name: 'Kadala Curry', price: 70, tag: 'Veg', image: null },
    ],
  },
  {
    category: 'Snacks & Burgers',
    emoji: '🍔',
    items: [
      { name: 'French Fries', price: 120, image: null },
      { name: 'Chicken Burger', price: 100, tag: 'Must Try', image: '/images/hero-burger.webp' },
      { name: 'Ela Ada', price: 60, tag: 'Traditional', image: null },
    ],
  },
];

export default function Menu() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="menu" ref={sectionRef} className="relative pt-24 pb-36 md:pt-32 md:pb-44 overflow-hidden">
      {/* Dark background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(180deg, #1A0E08 0%, #2C1810 50%, #1A0E08 100%)',
        }}
      />

      {/* Decorative elements */}
      <div
        className="absolute top-20 left-10 w-32 h-32 rounded-full opacity-8"
        style={{ background: 'radial-gradient(circle, #D4722B, transparent 70%)' }}
      />
      <div
        className="absolute bottom-20 right-10 w-48 h-48 rounded-full opacity-6"
        style={{ background: 'radial-gradient(circle, #D4A843, transparent 70%)' }}
      />

      {/* Top wave */}
      <div className="absolute top-0 left-0 w-full z-10">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-[50px] md:h-[60px] rotate-180"
        >
          <path
            d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,20 1440,40 L1440,80 L0,80 Z"
            fill="#FDF6EC"
          />
        </svg>
      </div>

      <div className="relative z-20 max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span
            className="text-sm font-semibold tracking-widest uppercase mb-4 block"
            style={{ color: '#F0A465' }}
          >
            Taste the Best
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-script)',
              fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
              color: 'white',
              marginBottom: '0.75rem',
            }}
          >
            Our Menu
          </h2>
          <p
            className="max-w-lg mx-auto"
            style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1rem' }}
          >
            From traditional Kerala delicacies to modern cafe favorites — crafted with passion
            and served with love.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          className={`flex justify-center items-center gap-3 mb-12 flex-wrap transition-opacity duration-500 delay-150 ${
            visible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {menuData.map((cat, idx) => (
            <button
              key={idx}
              id={`menu-tab-${idx}`}
              onClick={() => setActiveCategory(idx)}
              className="px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 cursor-pointer inline-flex items-center gap-2 select-none"
              style={{
                background:
                  activeCategory === idx
                    ? 'linear-gradient(135deg, #D4722B, #B85E1F)'
                    : 'rgba(255,255,255,0.06)',
                color: activeCategory === idx ? 'white' : 'rgba(255,255,255,0.65)',
                border:
                  activeCategory === idx
                    ? 'none'
                    : '1px solid rgba(255,255,255,0.08)',
                boxShadow:
                  activeCategory === idx ? '0 4px 15px rgba(212,114,43,0.3)' : 'none',
              }}
            >
              <span>{cat.emoji}</span>
              <span>{cat.category}</span>
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div
          className={`grid md:grid-cols-2 gap-6 transition-all duration-1000 delay-400 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {menuData[activeCategory].items.map((item, idx) => (
            <div
              key={`${activeCategory}-${idx}`}
              className="group flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 hover:scale-[1.01]"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.06)',
                backdropFilter: 'blur(12px)',
                animationDelay: `${idx * 100}ms`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(212,114,43,0.08)';
                e.currentTarget.style.borderColor = 'rgba(212,114,43,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
              }}
            >
              {/* Food Image or Emoji */}
              {item.image ? (
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 shadow-md border border-white/10">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0 text-2xl"
                  style={{
                    background: 'linear-gradient(135deg, rgba(212,114,43,0.1), rgba(212,168,67,0.05))',
                    border: '1px solid rgba(212,114,43,0.15)',
                  }}
                >
                  {menuData[activeCategory].emoji}
                </div>
              )}

              {/* Item Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 w-full">
                  {/* Name */}
                  <span className="text-base font-semibold text-white truncate shrink-0 max-w-[50%]">
                    {item.name}
                  </span>
                  
                  {/* Tag */}
                  {item.tag && (
                    <span
                      className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0"
                      style={{
                        background:
                          item.tag === 'Bestseller'
                            ? 'rgba(255,179,71,0.15)'
                            : item.tag === 'Veg'
                            ? 'rgba(76,175,80,0.15)'
                            : 'rgba(212,114,43,0.15)',
                        color:
                          item.tag === 'Bestseller'
                            ? '#FFB347'
                            : item.tag === 'Veg'
                            ? '#81C784'
                            : '#F0A465',
                      }}
                    >
                      {item.tag}
                    </span>
                  )}

                  {/* Dotted Line */}
                  <span className="flex-1 border-b border-dashed border-white/15 h-[4px] mx-1 min-w-[20px]" />

                  {/* Price */}
                  <span
                    className="text-base md:text-lg font-bold text-[#F0A465] shrink-0 font-heading"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    <span className="font-sans mr-0.5 text-sm font-medium">₹</span>
                    {item.price}
                  </span>
                </div>
                
                {/* Note */}
                {item.note && (
                  <p className="text-xs mt-1 text-white/50 font-light">
                    {item.note}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-12 transition-all duration-1000 delay-600 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href="https://www.justdial.com/Palakkad/Sol-Cafe-Sultanpet/9999PX491-X491-240504090657-C8B3_BZDET/menu"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !text-base"
          >
            View Full Menu on Justdial
          </a>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 w-full z-10">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-[50px] md:h-[60px]"
        >
          <path
            d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,20 1440,40 L1440,80 L0,80 Z"
            fill="#FDF6EC"
          />
        </svg>
      </div>
    </section>
  );
}
