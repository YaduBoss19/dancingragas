import React from "react";
import AnimatedSection from "./AnimatedSection";
import AnimatedCounter from "./AnimatedCounter";

const RECOGNITION_METRICS = [
  {
    key: "dance",
    isNumeric: true,
    target: 21,
    suffix: "+ Yrs",
    label: "Bharatanatyam Sadhana",
    sub: "Nellay Nrithya Lineage"
  },
  {
    key: "vocal",
    isNumeric: true,
    target: 16,
    suffix: "+ Yrs",
    label: "Carnatic Vocal",
    sub: "Hereditary Shruti Tradition"
  },
  {
    key: "ccrt",
    isNumeric: false,
    textValue: "CCRT",
    label: "National Scholar",
    sub: "Ministry of Culture, Govt. of India"
  },
  {
    key: "mbbs",
    isNumeric: false,
    textValue: "MBBS",
    label: "Physician-Artist",
    sub: "Anatomy-Informed Alignment"
  },
  {
    key: "stages",
    isNumeric: true,
    target: 600,
    suffix: "+",
    label: "Stage Performances",
    sub: "National & International"
  },
  {
    key: "cinema",
    isNumeric: true,
    target: 5,
    suffix: "",
    label: "Malayalam Cinema",
    sub: "Landmark Child Actress Credits"
  }
];

/**
 * 6-Column Recognition Metric Strip (.rec) inspired by (7).html.
 * Combines museum-grade thin hairlines with viewport count-up animations.
 */
export default function RecognitionStrip() {
  return (
    <section
      aria-label="Academy Recognition & Heritage Metrics"
      className="bg-[#FAF7F2] border-b border-[#eadfce] py-8 sm:py-10 px-4 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 rounded-2xl sm:rounded-3xl bg-white/80 border border-[#eadfce] divide-y sm:divide-y-0 sm:divide-x divide-[#eadfce] shadow-[0_18px_45px_-34px_rgba(42,15,28,0.28)] overflow-hidden">
          {RECOGNITION_METRICS.map((item, idx) => (
            <AnimatedSection
              key={item.key}
              animation="fade-up"
              delay={idx * 75}
              className="p-4 sm:p-5 text-center flex flex-col justify-center hover:bg-[#FAF7F2]/80 transition-colors"
            >
              <div className="font-serif-luxury text-2xl sm:text-3xl font-medium text-[#161214] tracking-tight leading-none mb-1.5">
                {item.isNumeric ? (
                  <AnimatedCounter
                    target={item.target}
                    suffix={item.suffix}
                    duration={1500}
                    className="gt-light"
                  />
                ) : (
                  <span className="gt-light">{item.textValue}</span>
                )}
              </div>
              <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#161214]">
                {item.label}
              </div>
              <div className="text-[10px] text-[#5b6478] mt-0.5 leading-snug">
                {item.sub}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
