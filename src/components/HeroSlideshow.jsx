import React, { useState, useEffect, useRef } from "react";

const HERO_SLIDES = [
  {
    id: "slide-stage",
    image: "/images/hero/hero_slide_01.jpg",
    alt: "Dr. Malavika M. Sunil — Classical Bharatanatyam Margam",
    title: "Dr. Malavika M. Sunil",
    role: "Classical Bharatanatyam Margam"
  },
  {
    id: "slide-pose",
    image: "/images/hero/hero_slide_02.jpg",
    alt: "Dr. Malavika M. Sunil — Sacred Mudras and Classical Natya",
    title: "Dr. Malavika M. Sunil",
    role: "Sacred Mudras & Abhinaya"
  },
  {
    id: "slide-portrait",
    image: "/images/hero/hero_slide_03.jpg",
    alt: "Dr. Malavika M. Sunil — MBBS Physician and Classical Dancer",
    title: "Dr. Malavika M. Sunil",
    role: "MBBS Physician & Movement Mentor"
  },
  {
    id: "slide-vocal",
    image: "/images/hero/hero_slide_04.jpg",
    alt: "Dr. Malavika M. Sunil — Carnatic Vocal Music Lineage",
    title: "Dr. Malavika M. Sunil",
    role: "Carnatic Vocal & Shruti Sadhana"
  }
];

export default function HeroSlideshow() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const totalSlides = HERO_SLIDES.length;

  const nextSlide = () => {
    setActiveIdx((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setActiveIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  // Auto-play slideshow every 4.5 seconds (pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % totalSlides);
    }, 4500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, totalSlides]);

  const [touchStartX, setTouchStartX] = useState(0);

  const handleTouchStart = (e) => {
    if (e.touches && e.touches[0]) {
      setTouchStartX(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = (e) => {
    if (e.changedTouches && e.changedTouches[0]) {
      const touchEndX = e.changedTouches[0].clientX;
      const diffX = touchEndX - touchStartX;
      if (diffX > 40) {
        prevSlide();
      } else if (diffX < -40) {
        nextSlide();
      }
    }
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative mx-auto w-full max-w-[200px] xs:max-w-[230px] sm:max-w-[270px] md:max-w-[290px] lg:max-w-[310px] xl:max-w-[330px] select-none"
    >
      {/* Museum Arch Stage Frame — Reference Double-Bordered Plum & Antique Gold */}
      <div className="arch relative">
        <div
          className="w-full aspect-[2/3] bg-[#141214] relative overflow-hidden rounded-[14px] border border-[#c9ab6c]/35"
        >
          {/* Ambient blurred glow background so portraits frame gracefully */}
          {HERO_SLIDES.map((slide, idx) => {
            const isVisible = idx === activeIdx;
            return (
              <img
                key={`blur-${slide.id}`}
                src={slide.image}
                alt=""
                className={`absolute inset-0 w-full h-full object-cover blur-xl scale-110 pointer-events-none transition-opacity duration-[1350ms] ease-out ${
                  isVisible ? "opacity-35" : "opacity-0"
                }`}
                aria-hidden="true"
              />
            );
          })}

          {/* Full uncropped foreground images — Ken Burns slow-zoom crossfade without lightbox popup */}
          {HERO_SLIDES.map((slide, idx) => {
            const isVisible = idx === activeIdx;
            return (
              <img
                key={slide.id}
                src={slide.image}
                alt={slide.alt}
                className={`hs absolute inset-0 z-10 w-full h-full object-contain object-center drop-shadow-[0_8px_20px_rgba(0,0,0,0.6)] pointer-events-none ${
                  isVisible ? "on opacity-100" : "opacity-0"
                }`}
              />
            );
          })}

          {/* Minimal Bottom Pagination Dots */}
          <div className="dots absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-[#151515]/60 px-2.5 py-1 rounded-full border border-white/10 backdrop-blur-xs">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  idx === activeIdx
                    ? "w-5 h-1.5 bg-[#dcc489]"
                    : "w-1.5 h-1.5 bg-white/40 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Calm Live Class Indicator Strip — inspired by (7).html */}
        <div className="mt-2.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-[#c9ab6c]/25 backdrop-blur-md flex items-center justify-center gap-2 text-[10px] sm:text-[11px] tracking-wide text-[#f3ede4]/85">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span>Live 1-to-1 &amp; Cohort Classes on Google Meet</span>
        </div>
      </div>
    </div>
  );
}
