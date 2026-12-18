import React, { useState, useRef } from "react";
import { useAcademy } from "../context/AcademyContext";
import AnimatedSection from "../components/AnimatedSection";
import CinematicReelsShowcase from "../components/CinematicReelsShowcase";
import GoldParticlesCanvas from "../components/GoldParticlesCanvas";
import CuratorMasterProfile from "../components/CuratorMasterProfile";
import InteractiveServiceCards from "../components/InteractiveServiceCards";
import SacredMandalaScroll from "../components/SacredMandalaScroll";
import StageSpotlightOverlay from "../components/StageSpotlightOverlay";
import AnnouncementsTicker from "../components/AnnouncementsTicker";
import HeroSlideshow from "../components/HeroSlideshow";
import RecognitionStrip from "../components/RecognitionStrip";
import FourPathsShowcase from "../components/FourPathsShowcase";
import AcademyNewsAndEvents from "../components/AcademyNewsAndEvents";
import { playGhungrooChime } from "../utils/talamAudio";
import { EditableText, EditableMedia } from "../components/LiveVisualEditor";
import { FAQS, TESTIMONIALS } from "../data/initialData";
import AdmissionsWizard from "../components/AdmissionsWizard";
import InstagramIcon from "../components/InstagramIcon";
import {
  ArrowRight,
  Star,
  Send,
  ChevronDown,
  UserCheck,
  Compass
} from "lucide-react";

export default function Home() {
  const {
    setLightboxItem,
    academyInfo,
    addEnquiry,
    showToast,
    faqs,
    testimonials
  } = useAcademy();

  const activeTestimonials = testimonials || TESTIMONIALS;
  const activeFaqs = faqs || FAQS;

  const col1Stories = (activeTestimonials || []).filter((_, idx) => idx % 2 === 0);
  const col2Stories = (activeTestimonials || []).filter((_, idx) => idx % 2 !== 0);
  const col1Loop = [...col1Stories, ...col1Stories];
  const col2Loop = col2Stories.length > 0 ? [...col2Stories, ...col2Stories] : [...col1Stories, ...col1Stories];
  const mobileStoriesLoop = [...(activeTestimonials || []), ...(activeTestimonials || [])];

  // Preselected Discipline synced with FourPaths / Courses / Events -> 3-Step Admissions Wizard
  const [selectedBookingDiscipline, setSelectedBookingDiscipline] = useState(
    "Online Bharatanatyam Diploma Course"
  );

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);

  // Hero Spotlight & Smooth Parallax Refs
  const heroSectionRef = useRef(null);
  const haloLayerRef = useRef(null);
  const sparksLayerRef = useRef(null);
  const parallaxRafRef = useRef(null);

  const handleHeroMouseMove = (e) => {
    const heroEl = heroSectionRef.current;
    if (!heroEl) return;
    const rect = heroEl.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    const dx = (xPct - 50) / 50;
    const dy = (yPct - 50) / 50;

    if (parallaxRafRef.current) cancelAnimationFrame(parallaxRafRef.current);
    parallaxRafRef.current = requestAnimationFrame(() => {
      heroEl.style.setProperty("--mx", `${xPct.toFixed(2)}%`);
      heroEl.style.setProperty("--my", `${yPct.toFixed(2)}%`);
      if (haloLayerRef.current) {
        haloLayerRef.current.style.transform = `translate3d(${(-dx * 22).toFixed(1)}px, ${(-dy * 18).toFixed(1)}px, 0)`;
      }
      if (sparksLayerRef.current) {
        sparksLayerRef.current.style.transform = `translate3d(${(-dx * 10).toFixed(1)}px, ${(-dy * 8).toFixed(1)}px, 0)`;
      }
    });
  };


  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const selectServiceForBooking = (serviceTitle) => {
    setSelectedBookingDiscipline(serviceTitle);
    scrollToSection("book-trial");
  };

  return (
    <div className="bg-[#FAF7F2] text-[#161214] selection:bg-[#C9AB6C]/30 selection:text-[#161214] overflow-x-hidden">
      {/* ─────────────────────────────────────────────────────────────
          1. CINEMATIC HERO SECTION: Full-Bleed Performance Video Background
      ───────────────────────────────────────────────────────────── */}
      <section ref={heroSectionRef} onMouseMove={handleHeroMouseMove} className="hero-spotlight relative min-h-[100dvh] lg:min-h-[88vh] flex flex-col justify-center pt-8 xs:pt-10 sm:pt-14 lg:pt-16 pb-5 xs:pb-6 sm:pb-8 px-3.5 sm:px-6 lg:px-8 border-b border-[#c9ab6c]/25 overflow-hidden bg-[#110b0f] text-[#f3ede4]">
        {/* Full-Bleed Ambient Performance Video Background */}
        <EditableMedia
          section="hero"
          field="videoUrl"
          defaultSrc="/videos/performance.mp4"
          poster="/images/hero/hero_slide_01.jpg"
          type="video"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none scale-105 transition-opacity duration-1000"
        />

        {/* Multi-Stop Luxury Dual-Tone Gradient Vignette Overlay (Ensures crystal-clear text contrast on mobile & desktop) */}
        <div className="absolute inset-0 bg-[#110b0f]/60 sm:bg-transparent pointer-events-none z-10" />
        <div className="hidden lg:block absolute left-6 xl:left-14 top-1/2 -translate-y-1/2 font-serif-luxury text-[8rem] xl:text-[11rem] font-normal tracking-[0.2em] text-[#c9ab6c]/[0.05] select-none pointer-events-none z-10">RAGAS</div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#110b0f]/95 via-[#141214]/75 to-[#110b0f]/45 sm:bg-[radial-gradient(ellipse_at_75%_22%,rgba(92,26,52,0.58),rgba(20,18,20,0.88)_55%,#110b0f_100%)] pointer-events-none z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.15)_0%,rgba(21,21,21,0.8)_85%)] pointer-events-none z-10" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#FAF7F2] via-[#110b0f]/70 to-transparent pointer-events-none z-10" />

        {/* Stage Gold Particles Background Canvas & Parallax Sacred Temple Yantra */}
        <div ref={sparksLayerRef} className="absolute inset-0 pointer-events-none z-10 transition-transform duration-300 ease-out will-change-transform"><GoldParticlesCanvas count={42} className="opacity-75 z-10" /></div>
        <div className="absolute -right-24 -top-20 pointer-events-none z-10">
          <div ref={haloLayerRef} className="transition-transform duration-300 ease-out will-change-transform"><SacredMandalaScroll className="opacity-[0.09]" size={640} /></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-20 w-full space-y-4 xs:space-y-5 sm:space-y-8 lg:space-y-10 my-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-14 items-center">
            {/* Left Headline & Pitch */}
            <AnimatedSection animation="fade-up" className="lg:col-span-7 text-left space-y-3 xs:space-y-4 sm:space-y-5">
              <div className="in1 eyebrow-gold !text-[10px] sm:!text-[11px] flex items-center gap-2" style={{ animationDelay: "0.45s" }}><span className="w-1.5 h-1.5 rounded-full bg-[#c9ab6c]" /><span>DancingRagas &bull; Online &amp; Studio Academy</span></div>
              <h1 className="in1 text-2xl xs:text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-medium tracking-tight text-[#f3ede4] leading-[1.08] font-serif-luxury drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]" style={{ animationDelay: "0.6s" }}>
                <EditableText section="hero" field="titleLine1" defaultValue="Your Passion." /> <br />
                <EditableText section="hero" field="titleLine2" defaultValue="Your Pace." /> <br />
                <span className="italic gt">
                  <EditableText section="hero" field="titleAccent" defaultValue="Your Personal Coach." />
                </span>
              </h1>

              <EditableText
                as="p"
                section="hero"
                field="subtitle"
                defaultValue="A personal space for dance, music, and creative expression. Master Bharatanatyam, Carnatic music, or bespoke choreography, through online and studio classes or personalized mentorship mentored personally by Dr. Malavika M. Sunil."
                multiline={true}
                className="in1 [animation-delay:0.75s] text-xs xs:text-sm sm:text-base lg:text-lg text-[#f3ede4]/85 leading-relaxed max-w-xl font-light drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)] block"
              />

              {/* Two Required Prominent CTAs: Explore Classes & Meet the Artist */}
              <div className="in1 [animation-delay:0.9s] flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
                <button
                  onClick={() => {
                    playGhungrooChime();
                    scrollToSection("services-section");
                  }}
                  className="btn-calm-gold px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer tap-bounce"
                >
                  <Compass className="w-4 h-4 text-[#151515]" />
                  <span>Explore Classes</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    playGhungrooChime();
                    scrollToSection("artistic-journey");
                  }}
                  className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] text-[#f3ede4] border border-[#c9ab6c]/55 font-normal tracking-wide text-xs sm:text-sm backdrop-blur-md transition-all flex items-center justify-center gap-2 cursor-pointer tap-bounce"
                >
                  <UserCheck className="w-4 h-4 text-[#B99A63]" />
                  <span>Meet the Artist</span>
                </button>
              </div>

            </AnimatedSection>

            {/* Right Visual Frame: Interactive Hero Photo Slideshow */}
            <AnimatedSection animation="fade-up" delay={150} className="lg:col-span-5 relative">
              <div className="in1 [animation-delay:0.7s]"><HeroSlideshow /></div>
            </AnimatedSection>
          </div>

          {/* 4 Value Pillars Banner: Spans full width gracefully across both mobile and desktop */}
          <div className="pt-4 xs:pt-6 sm:pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-2 xs:gap-3 sm:gap-4">
            {[
              { title: "Global Classes", desc: "Live, interactive lessons worldwide.", tag: "Global" },
              { title: "Personal Coaching", desc: "Syllabus tailored to your anatomy.", tag: "Doctor-Led" },
              { title: "Flexible Timing", desc: "Request times around your routine.", tag: "Self-Paced" },
              { title: "Dance & Music", desc: "Bharatanatyam, Carnatic & Yoga.", tag: "Living Lineage" }
            ].map((item, idx) => (
              <div
                key={idx}
                className="in1 p-2.5 xs:p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] backdrop-blur-md border border-[#d4af37]/20 hover:border-[#c9ab6c]/55 transition-all duration-300 hover:-translate-y-0.5 group text-left" style={{ animationDelay: `${0.88 + idx * 0.09}s` }}
              >
                <div className="eyebrow-gold !text-[9px] xs:!text-[10px] mb-1">
                  {item.tag}
                </div>
                <div className="text-[11px] xs:text-xs sm:text-sm font-medium uppercase tracking-wider text-[#f3ede4] group-hover:text-[#dcc489] transition-colors leading-tight">
                  {item.title}
                </div>
                <p className="text-[10px] xs:text-[11px] sm:text-xs text-[#f3ede4]/70 mt-1 leading-snug font-light">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          INSTITUTIONAL ANNOUNCEMENTS TICKER (SH College Inspired)
      ───────────────────────────────────────────────────────────── */}
      <AnnouncementsTicker onAnnouncementClick={scrollToSection} />
      <RecognitionStrip />

      {/* ─────────────────────────────────────────────────────────────
          2. THE CURATOR'S MASTER-PROFILE: Meet the Artist & 21-Year Journey
      ───────────────────────────────────────────────────────────── */}
      <CuratorMasterProfile />

      {/* ─────────────────────────────────────────────────────────────
          4. INTERACTIVE 8 SERVICE CARDS: Dedicated Identities & WhatsApp Actions
      ───────────────────────────────────────────────────────────── */}
      <FourPathsShowcase onSelectPath={selectServiceForBooking} />
      <InteractiveServiceCards onSelectServiceForBooking={selectServiceForBooking} />

      

      {/* ─────────────────────────────────────────────────────────────
          4B. UPCOMING EVENTS & MASTERCLASSES
      ───────────────────────────────────────────────────────────── */}
      <AcademyNewsAndEvents onBookSlot={selectServiceForBooking} />

      {/* ─────────────────────────────────────────────────────────────
          5. THE LEARNING EXPERIENCE: The Process Explained
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 sm:py-28 lg:py-32 px-4 sm:px-8 border-b border-[#eadfce] bg-[#FAF7F2] relative overflow-hidden">
        <SacredMandalaScroll className="absolute -left-24 top-1/2 -translate-y-1/2 opacity-[0.045]" size={460} />
        <div className="max-w-7xl mx-auto space-y-8 sm:space-y-12">
          <AnimatedSection animation="fade-up" className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#161214] font-serif-luxury">
              <span className="eyebrow block mb-2">Pedagogy &amp; Guided Flow</span>The Learning <span className="italic gt-light">Experience</span>
            </h2>
            <p className="text-sm sm:text-base text-[#5b6478]">
              How our guided mentorship works — from your first trial consultation to stage mastery.<span className="orn flex">✦</span>
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 text-left">
            {[
              {
                step: "01",
                title: "Choose Discipline",
                desc: "Select Bharatanatyam, Carnatic vocal music, Bollywood, or yoga conditioning based on your passion."
              },
              {
                step: "02",
                title: "Discuss Your Goals",
                desc: "A brief private assessment to understand your physical posture, vocal pitch, and musical dreams."
              },
              {
                step: "03",
                title: "Book Flexible Time",
                desc: "Schedule sessions that suit your personal timezone in North America, Europe, Middle East, or Asia."
              },
              {
                step: "04",
                title: "Live Guided Lesson",
                desc: "Direct guidance with Dr. Malavika. Immediate correction of mudras, tala rhythm, and shruti."
              },
              {
                step: "05",
                title: "Personal Feedback",
                desc: "Receive customized video practice clips and constructive notes after every session for steady progress."
              }
            ].map((step, idx) => (
              <AnimatedSection
                key={step.step}
                delay={idx * 90}
                className="card-editorial p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="num-grad mb-3">
                    {step.step}
                  </div>
                  <h4 className="text-base font-medium text-[#161214] font-serif-luxury mb-1.5">{step.title}</h4>
                  <p className="text-xs text-[#5b6478] leading-relaxed font-normal">{step.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. THE PERFORMANCE ARCHIVE: YouTube-Style Video Gallery & Achievements
      ───────────────────────────────────────────────────────────── */}
      <CinematicReelsShowcase
        onExploreClick={() => scrollToSection("services-section")}
        onMeetArtistClick={() => scrollToSection("artistic-journey")}
        onPhotoClick={(item) => setLightboxItem(item)}
      />

      {/* ─────────────────────────────────────────────────────────────
          8. STUDENT TESTIMONIALS: Genuine Student Feedback
      ───────────────────────────────────────────────────────────── */}
      <section id="testimonials" className="py-20 sm:py-28 lg:py-32 px-4 sm:px-8 border-b border-[#eadfce] bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto space-y-8 sm:space-y-12">
          <AnimatedSection animation="fade-up" className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#161214] font-serif-luxury">
              <span className="eyebrow block mb-2">Voices &amp; Transformations</span>Student &amp; Parent <span className="italic gt-light">Stories</span>
            </h2>
            <p className="text-sm sm:text-base text-[#5b6478]">
              What it feels like to learn directly from a dedicated private mentor.<span className="orn flex">✦</span>
            </p>
          </AnimatedSection>

          {/* Vertical Scrolling Stories Showcase */}
          <div className="stories-vertical-container relative max-w-6xl mx-auto h-[560px] sm:h-[620px] overflow-hidden rounded-[1.8rem] border border-[#eadfce] bg-white/50 shadow-[0_22px_50px_-38px_rgba(42,15,28,0.28)] backdrop-blur-xs">
            {/* Top & Bottom Ambient Fade Gradients */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#FAF7F2] via-[#FAF7F2]/80 to-transparent z-20 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2]/90 to-transparent z-20 pointer-events-none" />

            {/* Desktop View: Dual Vertical Scrolling Columns */}
            <div className="hidden md:grid md:grid-cols-2 gap-6 sm:gap-8 px-6 h-full">
              {/* Column 1: Smooth Upward Scroll */}
              <div className="overflow-hidden h-full">
                <div className="animate-vertical-scroll space-y-6 pt-4 pb-12">
                  {col1Loop.map((t, idx) => (
                    <div
                      key={`c1-${t.id}-${idx}`}
                      className="card-editorial p-7 sm:p-8 flex flex-col justify-between text-left relative overflow-hidden"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-1 text-[#B99A63]">
                            {[...Array(t.stars || 5)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-[#B99A63]" />
                            ))}
                          </div>
                          {t.tag && (
                            <span className="px-3 py-1 rounded-full bg-[#B99A63]/15 text-[#B99A63] border border-[#B99A63]/30 text-[10px] font-bold tracking-wider uppercase">
                              {t.tag}
                            </span>
                          )}
                        </div>

                        <p className="text-sm sm:text-base text-slate-800 italic leading-relaxed mb-6 font-serif-luxury whitespace-pre-line">
                          "{t.quote}"
                        </p>
                      </div>

                      <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className={`w-14 h-14 rounded-full object-cover ${t.avatarPosition || "object-top"} border-2 border-[#B99A63]/50 shadow-md shrink-0`}
                          loading="lazy"
                        />
                        <div>
                          <h4 className="text-sm sm:text-base font-bold text-[#151515] font-serif-luxury">{t.name}</h4>
                          <p className="text-xs text-[#B99A63] font-medium flex items-center gap-1.5 flex-wrap">
                            <span>{t.role || (t.relation ? t.relation.split('•')[0].trim() : "Disciple")}</span>
                            {(t.location || (t.relation && t.relation.includes('•'))) && (
                              <>
                                <span className="text-stone-400 font-normal">&bull;</span>
                                <span className="text-stone-600 font-normal">{t.location || t.relation.split('•')[1].trim()}</span>
                              </>
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 2: Slightly Offset Upward Scroll */}
              <div className="overflow-hidden h-full">
                <div className="animate-vertical-scroll-delayed space-y-6 pt-4 pb-12">
                  {col2Loop.map((t, idx) => (
                    <div
                      key={`c2-${t.id}-${idx}`}
                      className="card-editorial p-7 sm:p-8 flex flex-col justify-between text-left relative overflow-hidden"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-1 text-[#B99A63]">
                            {[...Array(t.stars || 5)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-[#B99A63]" />
                            ))}
                          </div>
                          {t.tag && (
                            <span className="px-3 py-1 rounded-full bg-[#B99A63]/15 text-[#B99A63] border border-[#B99A63]/30 text-[10px] font-bold tracking-wider uppercase">
                              {t.tag}
                            </span>
                          )}
                        </div>

                        <p className="text-sm sm:text-base text-slate-800 italic leading-relaxed mb-6 font-serif-luxury whitespace-pre-line">
                          "{t.quote}"
                        </p>
                      </div>

                      <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className={`w-14 h-14 rounded-full object-cover ${t.avatarPosition || "object-top"} border-2 border-[#B99A63]/50 shadow-md shrink-0`}
                          loading="lazy"
                        />
                        <div>
                          <h4 className="text-sm sm:text-base font-bold text-[#151515] font-serif-luxury">{t.name}</h4>
                          <p className="text-xs text-[#B99A63] font-medium flex items-center gap-1.5 flex-wrap">
                            <span>{t.role || (t.relation ? t.relation.split('•')[0].trim() : "Disciple")}</span>
                            {(t.location || (t.relation && t.relation.includes('•'))) && (
                              <>
                                <span className="text-stone-400 font-normal">&bull;</span>
                                <span className="text-stone-600 font-normal">{t.location || t.relation.split('•')[1].trim()}</span>
                              </>
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile View: Single Seamless Vertical Scrolling Track */}
            <div className="md:hidden overflow-hidden h-full px-4">
              <div className="animate-vertical-scroll space-y-5 pt-4 pb-12">
                {mobileStoriesLoop.map((t, idx) => (
                  <div
                    key={`m-${t.id}-${idx}`}
                    className="card-editorial p-6 flex flex-col justify-between text-left relative overflow-hidden"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-1 text-[#B99A63]">
                          {[...Array(t.stars || 5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-[#B99A63]" />
                          ))}
                        </div>
                        {t.tag && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#B99A63]/15 text-[#B99A63] border border-[#B99A63]/30 text-[9px] font-bold tracking-wider uppercase">
                            {t.tag}
                          </span>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm text-slate-800 italic leading-relaxed mb-4 font-serif-luxury whitespace-pre-line">
                        "{t.quote}"
                      </p>
                    </div>

                    <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className={`w-12 h-12 rounded-full object-cover ${t.avatarPosition || "object-top"} border-2 border-[#B99A63]/50 shadow-md shrink-0`}
                        loading="lazy"
                      />
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-[#151515] font-serif-luxury">{t.name}</h4>
                        <p className="text-[11px] text-[#B99A63] font-medium flex items-center gap-1 flex-wrap">
                          <span>{t.role || (t.relation ? t.relation.split('•')[0].trim() : "Disciple")}</span>
                          {(t.location || (t.relation && t.relation.includes('•'))) && (
                            <>
                              <span className="text-stone-400 font-normal">&bull;</span>
                              <span className="text-stone-600 font-normal">{t.location || t.relation.split('•')[1].trim()}</span>
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Hint Indicator */}
          <div className="text-center pt-1 text-xs text-stone-500 flex items-center justify-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Auto-scrolling stories &bull; Hover or touch any card to pause</span>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          9. BOOK A TRIAL SESSION (PRIMARY CONVERSION SECTION)
      ───────────────────────────────────────────────────────────── */}
      <StageSpotlightOverlay>
        <section id="book-trial" className="py-20 sm:py-28 lg:py-32 px-4 sm:px-8 border-b border-[#c9ab6c]/20 bg-[#110b0f] text-[#f3ede4] relative overflow-hidden">
        {/* Sacred Temple Yantra Mandala Background */}
        <SacredMandalaScroll className="absolute -right-24 -top-24 opacity-[0.06] -z-10" size={540} />

        <div className="absolute top-0 right-0 w-96 h-96 bg-[#3B0B14]/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#B99A63]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-6 sm:space-y-10 relative z-10">
          <AnimatedSection animation="fade-up" className="text-center space-y-3">
            <div className="eyebrow-gold mb-2">Admissions &amp; Private Consultation</div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#f3ede4] font-serif-luxury">
              Admissions Consultation &amp; <span className="italic gt">Audition</span>
            </h2>

            <p className="text-sm sm:text-base text-[#f3ede4]/80 max-w-xl mx-auto font-light">
              Meet Dr. Malavika M. Sunil for a private 45-minute video consultation and movement/vocal assessment. Share your goals, ask questions, and discover your personalized learning pathway.<span className="orn flex">✦</span>
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-[11px] font-semibold tracking-wider uppercase text-[#B99A63]">
              <span className="px-3.5 py-1.5 rounded-full bg-[#B99A63]/10 border border-[#B99A63]/30 backdrop-blur-xs flex items-center gap-1.5">
                <span className="text-[#D4AF37]">✦</span> By Private Consultation &amp; Mentorship
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 flex items-center gap-1.5">
                <span className="text-[#D4AF37]">✦</span> Flexible Global Cohorts (USA, UK, UAE &amp; India)
              </span>
            </div>
          </AnimatedSection>

          {/* 3-Step Interactive Booking Wizard */}
          <AdmissionsWizard
            selectedDiscipline={selectedBookingDiscipline}
            onDisciplineChange={setSelectedBookingDiscipline}
            academyInfo={academyInfo}
            addEnquiry={addEnquiry}
            showToast={showToast}
          />
        </div>
      </section>
      </StageSpotlightOverlay>

      {/* ─────────────────────────────────────────────────────────────
          10. FAQS & REASSURANCE
      ───────────────────────────────────────────────────────────── */}
      <section id="faqs" className="py-20 sm:py-28 lg:py-32 px-4 sm:px-8 border-b border-[#eadfce] bg-[#FAF7F2]">
        <div className="max-w-4xl mx-auto space-y-12">
          <AnimatedSection animation="fade-up" className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#161214] font-serif-luxury">
              <span className="eyebrow block mb-2">Questions &amp; Clarity</span>Frequently Asked <span className="italic gt-light">Questions</span>
            </h2>
            <p className="text-sm sm:text-base text-[#5b6478]">
              Clear answers about online setup, flexible timezones, adult beginner pacing, and cancellations.<span className="orn flex">✦</span>
            </p>
          </AnimatedSection>

          <div className="space-y-4 text-left">
            {(showAllFaqs ? activeFaqs : activeFaqs.slice(0, 5)).map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              const faqNum = faq.number || String(idx + 1).padStart(2, "0");
              return (
                <AnimatedSection
                  key={idx}
                  delay={Math.min(idx * 25, 300)}
                  className="card-editorial overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <span className="flex items-center gap-3.5 text-base sm:text-lg font-medium text-[#161214] font-serif-luxury">
                      <span className="text-[#B99A63] font-mono text-sm sm:text-base font-semibold shrink-0">
                        {faqNum}
                      </span>
                      <span>{faq.question}</span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#B99A63] shrink-0 transition-transform duration-300 ${
                        isOpen ? "transform rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pl-11 sm:pl-14">
                      {faq.answer}
                    </div>
                  )}
                </AnimatedSection>
              );
            })}
          </div>
          {activeFaqs.length > 5 && (
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setShowAllFaqs((prev) => !prev)}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white hover:bg-[#FAF5EC] border-2 border-[#B99A63]/40 text-[#151515] font-serif-luxury font-bold text-xs sm:text-sm shadow-sm hover:shadow transition-all cursor-pointer tap-bounce"
              >
                <span>
                  {showAllFaqs
                    ? "Show Top 5 Questions Only"
                    : `Click Here for More Questions (${activeFaqs.length - 5} More)`}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#B99A63] transition-transform duration-300 ${
                    showAllFaqs ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          )}


          {/* Ending note card in quotes */}
          <AnimatedSection animation="fade-up" className="pt-2">
            <div className="card-editorial bg-gradient-to-r from-[#FAF7F2] via-white to-[#FAF7F2] p-6 sm:p-8 text-center">
              <p className="text-sm sm:text-base italic font-serif-luxury text-[#151515] leading-relaxed max-w-2xl mx-auto">
                &ldquo;Still have questions? Contact DancingRagas through our website or official social media page for enquiries about registrations, fees and batch availability.&rdquo;
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById("book-trial");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="btn-calm-gold inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm transition-all shadow-xs cursor-pointer tap-bounce"
                >
                  <Send className="w-4 h-4 text-[#161214]" />
                  <span>Send Admissions Enquiry</span>
                </button>
                <a
                  href={academyInfo?.instagramUrl || "https://www.instagram.com/dancingragasbymalavika/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white text-xs sm:text-sm font-semibold hover:opacity-90 transition-all shadow-xs"
                >
                  <InstagramIcon className="w-4 h-4 rounded-xs shrink-0" />
                  <span>Enquire on Instagram</span>
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
