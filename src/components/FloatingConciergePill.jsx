import React, { useState, useEffect } from "react";
import WhatsAppIcon from "./WhatsAppIcon";
import { useAcademy } from "../context/AcademyContext";
import { playGhungrooChime } from "../utils/talamAudio";
import { CalendarCheck } from "lucide-react";

/**
 * Luxury WhatsApp Floating Concierge + Auto-Hiding Consultation Pill
 * - Bottom-right WhatsApp stays compact circular logo by default & reveals label ONLY on hover ("Instant Reply" removed)
 * - Bottom-left calm consultation pill (.fab-consult) auto-hides when scrolled onto Admissions (#book-trial) or Footer (#contact-section)
 * - Hidden inside Student and Admin Portals
 */
export default function FloatingConciergePill() {
  const { academyInfo, currentPage, navigateTo } = useAcademy();
  const [isHovered, setIsHovered] = useState(false);
  const [hideConsultPill, setHideConsultPill] = useState(false);

  useEffect(() => {
    if (currentPage !== "home") {
      return;
    }

    const targets = ["book-trial", "contact-section"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (targets.length === 0) return;

    const visibleSet = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleSet.add(entry.target.id);
          else visibleSet.delete(entry.target.id);
        });
        setHideConsultPill(visibleSet.size > 0);
      },
      { threshold: 0.08 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentPage]);

  const isPillHidden =
    currentPage === "trial" ||
    currentPage === "contact" ||
    (currentPage === "home" && hideConsultPill);

  // Do not show on admin or student portal
  if (currentPage === "admin" || currentPage === "student-portal") {
    return null;
  }

  const handleOpenWhatsApp = () => {
    try {
      playGhungrooChime();
    } catch {
      // Audio fallback
    }
    const cleanNumber = (academyInfo?.whatsappNumber || "919074585672").replace(/[^0-9]/g, "");
    const msg = encodeURIComponent(
      academyInfo?.whatsappDefaultMsg ||
        "Hello Dr. Malavika! I would like to enquire about classical dance & music admissions."
    );
    window.open(`https://wa.me/${cleanNumber}?text=${msg}`, "_blank");
  };

  const handleBookConsultation = () => {
    try {
      playGhungrooChime();
    } catch {
      // Audio fallback
    }
    if (currentPage === "home") {
      const el = document.getElementById("book-trial");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    navigateTo("trial");
  };

  return (
    <>
      {/* Bottom-Left Subtle Floating Consultation Pill (.fab-consult) — auto-hides over Admissions & Footer */}
      <button
        type="button"
        onClick={handleBookConsultation}
        className={`fab-consult hidden sm:inline-flex fixed bottom-6 left-6 z-40 items-center gap-2 px-4 py-2.5 rounded-full bg-[#161214]/90 hover:bg-[#2a0f1c] text-[#f3ede4] border border-[#c9ab6c]/45 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)] backdrop-blur-md text-[11px] font-medium tracking-[0.12em] uppercase cursor-pointer tap-bounce ${
          isPillHidden ? "hide" : ""
        }`}
        title="Book Admissions Consultation & Audition"
      >
        <CalendarCheck className="w-3.5 h-3.5 text-[#dcc489]" />
        <span>Book a Consultation</span>
      </button>

      {/* Bottom-Right WhatsApp Compact Hover Pill */}
      <div
        className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 select-none animate-in fade-in duration-300"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <button
          type="button"
          onClick={handleOpenWhatsApp}
          className="group relative flex items-center bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full shadow-2xl hover:shadow-[0_10px_25px_rgba(37,211,102,0.4)] transition-all duration-300 ease-out cursor-pointer tap-bounce p-3 border-2 border-white/30"
          title="Chat with Dr. Malavika on WhatsApp"
          aria-label="Chat on WhatsApp"
        >
          {/* Ambient Pulsing Glow behind logo */}
          <span className="absolute -inset-1 rounded-full bg-[#25D366]/40 blur-md opacity-75 group-hover:opacity-100 transition-opacity pointer-events-none" />

          {/* WhatsApp Icon with Online Badge */}
          <div className="relative shrink-0 flex items-center justify-center">
            <WhatsAppIcon className="w-6 h-6 text-white" />
            {/* Active Online Pulse Dot */}
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white border border-[#25D366]" />
            </span>
          </div>

          {/* Expanding Label: Visible ONLY when cursor hovers */}
          <div
            className={`overflow-hidden transition-all duration-300 ease-out flex items-center whitespace-nowrap ${
              isHovered ? "max-w-xs pl-2.5 pr-1.5 opacity-100" : "max-w-0 pl-0 pr-0 opacity-0"
            }`}
          >
            <span className="font-bold text-xs tracking-wide font-sans">
              WhatsApp Dr. Malavika
            </span>
          </div>
        </button>
      </div>
    </>
  );
}
