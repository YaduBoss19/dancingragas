import React, { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import { playGhungrooChime } from "../utils/talamAudio";
import { ArrowRight } from "lucide-react";

const FOUR_PATHS = [
  {
    id: "path-bharatanatyam",
    numeral: "01",
    tag: "Pure Classical",
    title: "Bharatanatyam",
    subtitle: "Adavus, Margam & Expressive Abhinaya",
    description:
      "Structured Diploma and Non-Diploma training rooted in 21+ years of Gurukula lineage — refining Araimandi alignment, intricate Tala mathematics, and authentic storytelling.",
    courseTarget: "Online Bharatanatyam Diploma Course",
    bgGradient:
      "radial-gradient(circle at 75% 25%, rgba(92,26,52,0.88) 0%, #1d0c14 55%, #110b0f 100%)",
    accentText: "text-[#dcc489]"
  },
  {
    id: "path-carnatic",
    numeral: "02",
    tag: "Hereditary Shruti",
    title: "Carnatic Vocal",
    subtitle: "Shruti, Swara & Devotional Keerthanas",
    description:
      "16+ years of hereditary vocal pedagogy nurturing breath control, pitch alignment with the Tanpura, Sarali-Janta sequences, ragas, and concert-ready repertoire.",
    courseTarget: "Online Carnatic Music Classes",
    bgGradient:
      "radial-gradient(circle at 75% 25%, rgba(20,58,58,0.88) 0%, #0d2222 55%, #0c1415 100%)",
    accentText: "text-emerald-200"
  },
  {
    id: "path-semiclassical",
    numeral: "03",
    tag: "Grace & Rhythm",
    title: "Semi-Classical & Bollywood",
    subtitle: "Fusion Expressions & Bespoke Choreography",
    description:
      "Expressive choreography uniting classical hasta mudras and fluid grace with contemporary Indian music — tailored for joyful learners, recitals, and milestone celebrations.",
    courseTarget: "Online Semi-Classical Bollywood Dance Classes",
    bgGradient:
      "radial-gradient(circle at 75% 25%, rgba(122,42,36,0.82) 0%, #270e10 55%, #140a0b 100%)",
    accentText: "text-rose-200"
  },
  {
    id: "path-fitness",
    numeral: "04",
    tag: "Physician-Guided",
    title: "Dance Fitness & Yoga",
    subtitle: "60-Day Kinesiology, Breath & Stamina",
    description:
      "Anatomically safe movement designed by an MBBS physician: holistic pranayama, joint-protective warmups, posture strengthening, and guided daily mobility.",
    courseTarget: "60-Day Fitness Program",
    bgGradient:
      "radial-gradient(circle at 75% 25%, rgba(114,82,29,0.78) 0%, #23190b 55%, #120e09 100%)",
    accentText: "text-amber-200"
  }
];

const WAYS_TO_LEARN = [
  {
    eyebrow: "Individual Focus",
    title: "Private 1-to-1 Mentorship",
    desc: "Direct individualized attention from Dr. Malavika on posture, mudras, pitch alignment, and custom choreography built entirely around your personal schedule."
  },
  {
    eyebrow: "Shared Discipline",
    title: "Small Curated Cohorts",
    desc: "Intimate live Google Meet groups organised by skill stage and global time zone across North America, Europe, Middle East, and India."
  },
  {
    eyebrow: "Specialised Tracks",
    title: "Intensives & Workshops",
    desc: "One-day and three-day thematic immersions for institutions, competitions, Navarasa Abhinaya refinement, and stage showcases."
  }
];

/**
 * "Four Paths, One Art" expanding horizontal showcase (.dsp) + "Ways to learn" (.way)
 * inspired directly by DancingRagas – Online Classical Dance Academy (7).html.
 */
export default function FourPathsShowcase({ onSelectPath }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-16 sm:py-24 lg:py-28 px-4 sm:px-8 bg-[#FAF7F2] border-b border-[#eadfce] select-none">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Heading */}
        <AnimatedSection animation="fade-up" className="text-center max-w-2xl mx-auto space-y-3">
          <div className="eyebrow">Choose Your Path</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#161214] font-serif-luxury">
            Four Paths, <span className="italic gt-light">One Art</span>
          </h2>
          <p className="text-sm sm:text-base text-[#5b6478]">
            Hover or tap any discipline below to explore how classical tradition and anatomical clarity come together.<span className="orn flex">✦</span>
          </p>
        </AnimatedSection>

        {/* Interactive Expanding 4-Panel Discipline Showcase (.dsp) */}
        <div className="dsp">
          {FOUR_PATHS.map((path, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={path.id}
                role="button"
                tabIndex={0}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                style={{ background: path.bgGradient }}
                className={`dsp-panel p-6 sm:p-8 flex flex-col justify-between text-[#f3ede4] ${
                  isActive ? "active min-h-[270px] sm:min-h-[300px]" : "min-h-[150px] sm:min-h-[180px]"
                }`}
              >
                {/* Sacred subtle geometric ring ripple */}
                <div className="dsp-ripple" aria-hidden="true" />
                <div
                  className="dsp-ripple"
                  style={{ inset: "-18%", borderColor: "rgba(212,175,55,0.08)" }}
                  aria-hidden="true"
                />

                {/* Top Numeral + Tag */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="font-serif-luxury text-2xl sm:text-3xl text-[#dcc489]/80">
                    {path.numeral}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full bg-white/[0.06] border border-[#c9ab6c]/30 text-[10px] font-medium uppercase tracking-[0.2em] ${path.accentText}`}
                  >
                    {path.tag}
                  </span>
                </div>

                {/* Title, Expanded Narrative & CTA */}
                <div className="relative z-10 space-y-2.5 text-left mt-6">
                  <h3 className="text-2xl sm:text-3xl font-medium font-serif-luxury text-[#f3ede4] leading-tight">
                    {path.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#dcc489] font-normal">
                    {path.subtitle}
                  </p>

                  <div
                    className={`overflow-hidden transition-all duration-500 ease-out ${
                      isActive
                        ? "max-h-48 opacity-100 pt-1"
                        : "max-h-0 opacity-0 lg:max-h-0"
                    }`}
                  >
                    <p className="text-xs sm:text-sm text-[#f3ede4]/80 leading-relaxed max-w-md mb-4">
                      {path.description}
                    </p>
                    {onSelectPath && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          playGhungrooChime();
                          onSelectPath(path.courseTarget);
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#c9ab6c] hover:bg-[#d6ba7e] text-[#161214] text-xs font-medium tracking-wide transition-colors cursor-pointer tap-bounce"
                      >
                        <span>Enquire About This Path</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3-Column "Ways to Learn" (.way) */}
        <div className="pt-4 space-y-6">
          <div className="text-center">
            <span className="eyebrow">Tailored Formats · Global Access</span>
            <h3 className="text-2xl sm:text-3xl font-medium text-[#161214] font-serif-luxury mt-2">
              Ways to <span className="italic gt-light">Learn</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {WAYS_TO_LEARN.map((way, idx) => (
              <AnimatedSection
                key={way.title}
                animation="fade-up"
                delay={idx * 90}
                className="way p-6 sm:p-7 text-left space-y-2.5"
              >
                <div className="eyebrow">{way.eyebrow}</div>
                <h4 className="text-xl font-medium font-serif-luxury text-[#161214]">
                  {way.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#5b6478] leading-relaxed">
                  {way.desc}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
