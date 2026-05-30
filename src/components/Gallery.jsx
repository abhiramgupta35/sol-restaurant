import { useEffect, useRef, useState } from 'react';

const galleryImages = [
  {
    src: '/images/hero-burger.webp',
    alt: 'Gourmet Chicken Burger',
    caption: 'Chicken Burger',
  },
  {
    src: '/images/fish-curry.webp',
    alt: 'Kerala Fish Curry',
    caption: 'Kerala Fish Curry',
  },
  {
    src: '/images/cafe-interior.webp',
    alt: 'Sol Cafe Interior',
    caption: 'Our Cozy Space',
  },
  {
    src: '/images/coffee-latte.webp',
    alt: 'Coffee Latte Art',
    caption: 'Handcrafted Latte',
  },
  {
    src: '/images/beef-curry.webp',
    alt: 'Kerala Beef Curry',
    caption: 'Kerala Beef Curry',
  },
  {
    src: '/images/ela-ada.webp',
    alt: 'Ela Ada Traditional Snack',
    caption: 'Traditional Ela Ada',
  },
];

export default function Gallery() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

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

  const openLightbox = (idx) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
  };

  const navLightbox = (dir) => {
    setLightboxIndex((prev) => (prev + dir + galleryImages.length) % galleryImages.length);
  };

  return (
    <>
      <section
        id="gallery"
        ref={sectionRef}
        className="relative py-24 md:py-32 overflow-hidden"
        style={{ background: 'var(--color-cream)' }}
      >
        {/* Decorative */}
        <div
          className="absolute top-10 left-20 w-24 h-24 rounded-full opacity-8"
          style={{ background: 'var(--color-gold)', filter: 'blur(40px)' }}
        />

        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span
              className="text-sm font-semibold tracking-widest uppercase mb-4 block"
              style={{ color: 'var(--color-primary)' }}
            >
              Visual Feast
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-script)',
                fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                color: 'var(--color-brown)',
                marginBottom: '0.75rem',
              }}
            >
              Gallery
            </h2>
            <p className="section-subtitle">
              A sneak peek into our food, space, and the vibe we serve at Sol Cafe.
            </p>
          </div>

          {/* Gallery Grid — Clean Uniform 3x2 Grid */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 delay-200 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {galleryImages.map((img, idx) => (
              <div
                key={idx}
                className="group relative rounded-3xl overflow-hidden cursor-pointer shadow-md aspect-[4/3] bg-neutral-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                onClick={() => openLightbox(idx)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Hover overlay with gradient */}
                <div
                  className="absolute inset-0 flex items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6"
                  style={{
                    background: 'linear-gradient(to top, rgba(26,14,8,0.85) 0%, rgba(26,14,8,0.3) 50%, transparent 100%)',
                  }}
                >
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <p
                      className="text-white text-lg font-semibold mb-1"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {img.caption}
                    </p>
                    <p className="text-white/60 text-xs font-light">
                      Click to expand
                    </p>
                  </div>
                </div>

                {/* Corner Zoom Icon Accent */}
                <div
                  className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-100 scale-75"
                  style={{
                    background: 'rgba(212,114,43,0.9)',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.92)' }}
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors cursor-pointer z-10"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Prev button */}
          <button
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors cursor-pointer z-10"
            onClick={(e) => { e.stopPropagation(); navLightbox(-1); }}
            aria-label="Previous image"
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Next button */}
          <button
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors cursor-pointer z-10"
            onClick={(e) => { e.stopPropagation(); navLightbox(1); }}
            aria-label="Next image"
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Image */}
          <img
            src={galleryImages[lightboxIndex].src}
            alt={galleryImages[lightboxIndex].alt}
            className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Caption */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 text-sm font-medium tracking-wide">
            {galleryImages[lightboxIndex].caption} — {lightboxIndex + 1}/{galleryImages.length}
          </div>
        </div>
      )}
    </>
  );
}
