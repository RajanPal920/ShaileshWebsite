import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { heroSlides } from '../data/slides';

const AUTOPLAY_DURATION_MS = 5500;
const EASE_CINEMATIC = [0.22, 1, 0.36, 1];

const CTA_ROUTE_MAP = {
  '#home': '/',
  '#about': '/about',
  '/about': '/about',
  '#products': '/products',
  '#product': '/products',
  '/product': '/products',
  '/products': '/products',
  '#certificates': '/certificates',
  '/certificates': '/certificates',
  '#contact': '/contact',
  '/contact': '/contact',
  '#quote': '/contact',
};

const resolveRoute = (href) => {
  if (!href) return '/products';
  if (CTA_ROUTE_MAP[href]) return CTA_ROUTE_MAP[href];
  if (href.startsWith('#')) return `/${href.slice(1)}`;
  if (href.startsWith('/')) return href;
  return `/${href}`;
};

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartRef = useRef({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();

  const totalSlides = heroSlides.length;
  const activeSlide = heroSlides[currentIndex];

  const isPlaying = !isUserPaused && !isHovered && totalSlides > 1;

  // Preload remaining images
  useEffect(() => {
    if (totalSlides <= 1) return;
    const timers = heroSlides.slice(1).map((slide, idx) =>
      setTimeout(() => {
        const img = new Image();
        img.src = slide.image;
      }, (idx + 1) * 350)
    );
    return () => timers.forEach(clearTimeout);
  }, [totalSlides]);

  const goToSlide = useCallback(
    (index) => {
      if (totalSlides <= 0) return;
      setCurrentIndex(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const handleNext = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  // Autoplay
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, AUTOPLAY_DURATION_MS);

    return () => clearTimeout(timer);
  }, [isPlaying, currentIndex, totalSlides]);

  // Touch devices par hover stuck na ho
  useEffect(() => {
    const handleTouchEnd = () => {
      setIsHovered(false);
    };
    window.addEventListener('touchend', handleTouchEnd);
    return () => window.removeEventListener('touchend', handleTouchEnd);
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      handlePrev();
    }
  };

  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e) => {
    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;

    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) handleNext();
      else handlePrev();
    }
  };

  const handleCtaClick = (href) => {
    navigate(resolveRoute(href));
  };

  if (!activeSlide) return null;

  return (
    <section
      id="home"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Cinematic Copper World Showcase"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-[72vh] min-h-[520px] md:h-[78vh] md:min-h-[580px] lg:h-[calc(100vh-108px)] lg:min-h-[580px] lg:max-h-[840px] bg-[#0B1B2B] overflow-hidden select-none focus:outline-none"
    >
      {/* Background Image Slider */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.15 : 0.85,
            ease: EASE_CINEMATIC,
          }}
          className="absolute inset-0 z-0 overflow-hidden"
        >
          <motion.img
            src={activeSlide.image}
            alt={activeSlide.imageAlt}
            loading={currentIndex === 0 ? 'eager' : 'lazy'}
            fetchpriority={currentIndex === 0 ? 'high' : 'auto'}
            decoding="async"
            initial={
              prefersReducedMotion
                ? { scale: 1 }
                : {
                  scale: 1.06,
                  x: activeSlide.drift?.xFrom ?? 0,
                  y: activeSlide.drift?.yFrom ?? 0,
                }
            }
            animate={
              prefersReducedMotion
                ? { scale: 1 }
                : { scale: 1.0, x: 0, y: 0 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 6.2, ease: 'easeOut' }
            }
            className={`w-full h-full object-cover ${activeSlide.objectPosition || 'object-center'
              }`}
          />
        </motion.div>
      </AnimatePresence>

      {/* Centered Hero Content */}
      <div className="relative z-10 max-w-6xl w-full h-full mx-auto px-5 sm:px-8 flex flex-col items-center justify-center text-center pb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.25 }}
            className="flex flex-col items-center bg-white/25 backdrop-blur-md border border-white/80 rounded-2xl px-6 py-8 sm:px-10 sm:py-10 shadow-xl"
            style={{
              textShadow: '0 1px 6px rgba(0,0,0,0.32)',
            }}
          >
            {/* Eyebrow */}
            <motion.p
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.45,
                delay: 0.05,
                ease: EASE_CINEMATIC,
              }}
              className="font-mono text-xs sm:text-sm md:text-[15px] uppercase tracking-[0.22em] font-semibold text-white/90 mb-3 sm:mb-4"
            >
              {activeSlide.category}
            </motion.p>

            {/* Headline — BADA + logo colors (pehla word navy, baaki red) */}
            <motion.h1
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.5,
                delay: 0.12,
                ease: EASE_CINEMATIC,
              }}
              className="font-display text-[2.5rem] sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[5.75rem] font-black uppercase tracking-tight leading-[1.03] max-w-6xl"
            >
              {String(activeSlide.headline)
                .split(' ')
                .map((word, i) => {
                  const isFirst = i === 0;
                  return (
                    <span
                      key={`${word}-${i}`}
                      className={
                        isFirst ? 'text-white' : 'text-yellow-400'
                      }
                      style={{
                        textShadow: '0 1px 4px rgba(0,0,0,0.26)',
                      }}
                    >
                      {word}
                      {i <
                        String(activeSlide.headline).split(' ').length - 1
                        ? ' '
                        : ''}
                    </span>
                  );
                })}
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.48,
                delay: 0.24,
                ease: EASE_CINEMATIC,
              }}
              className="mt-5 sm:mt-6 text-lg sm:text-xl md:text-2xl lg:text-[26px] font-bold text-white leading-[1.45] max-w-[840px]"
            >
              {activeSlide.description}
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.45,
                delay: 0.36,
                ease: EASE_CINEMATIC,
              }}
              className="mt-8 sm:mt-9 flex flex-wrap items-center justify-center gap-3"
            >
              {activeSlide.cta && (
                <button
                  type="button"
                  onClick={() => handleCtaClick(activeSlide.cta.href)}
                  className="inline-flex items-center justify-center bg-[#D51F2A] hover:bg-[#B51822] text-white text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] px-7 sm:px-8 py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                >
                  {activeSlide.cta.label}
                </button>
              )}

              {activeSlide.secondaryActionLabel && (
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      resolveRoute(
                        activeSlide.secondaryActionHref || '/contact'
                      )
                    )
                  }
                  className="inline-flex items-center justify-center bg-white hover:bg-[#123D70] text-[#123D70] hover:text-white border border-white text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] px-7 sm:px-8 py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                >
                  {activeSlide.secondaryActionLabel}
                </button>
              )}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Left Arrow */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous slide"
        className="hidden sm:inline-flex items-center justify-center absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white text-[#123D70] border border-[#D51F2A]/50 hover:bg-[#D51F2A] hover:text-white hover:border-[#D51F2A] shadow-md transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#D51F2A]"
      >
        <ChevronLeft className="w-6 h-6 lg:w-7 lg:h-7 stroke-[2.2]" aria-hidden="true" />
      </button>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next slide"
        className="hidden sm:inline-flex items-center justify-center absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white text-[#123D70] border border-[#D51F2A]/50 hover:bg-[#D51F2A] hover:text-white hover:border-[#D51F2A] shadow-md transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#D51F2A]"
      >
        <ChevronRight className="w-6 h-6 lg:w-7 lg:h-7 stroke-[2.2]" aria-hidden="true" />
      </button>

      {/* Mobile Arrows */}
      <div className="sm:hidden absolute inset-x-3 top-1/2 -translate-y-1/2 z-30 flex items-center justify-between pointer-events-none">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous slide"
          className="pointer-events-auto w-10 h-10 inline-flex items-center justify-center rounded-full bg-white text-[#123D70] border border-[#D51F2A]/50 hover:bg-[#D51F2A] hover:text-white hover:border-[#D51F2A] shadow-md transition-all duration-200"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.2]" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next slide"
          className="pointer-events-auto w-10 h-10 inline-flex items-center justify-center rounded-full bg-white text-[#123D70] border border-[#D51F2A]/50 hover:bg-[#D51F2A] hover:text-white hover:border-[#D51F2A] shadow-md transition-all duration-200"
        >
          <ChevronRight className="w-5 h-5 stroke-[2.2]" aria-hidden="true" />
        </button>
      </div>

      {/* Screen reader announcement */}
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        Slide {activeSlide.indexLabel} of {String(totalSlides).padStart(2, '0')}:{' '}
        {activeSlide.headline}
      </span>
    </section>
  );
}