import React, { useEffect, useState } from "react";
import { useAcademy } from "../context/AcademyContext";

/**
 * Starting Logo Zoom-In Preloader (#pre)
 * Smoothly zooms the DancingRagas emblem onto a deep velvet plum-obsidian stage (#110b0f)
 * on initial load, then dissolves seamlessly into the Hero section.
 */
export default function LogoPreloader() {
  const { siteContent } = useAcademy();
  const [phase, setPhase] = useState(() => {
    if (typeof window !== "undefined") {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return "done";
    }
    return "entering"; // "entering" -> "fading" -> "done"
  });

  useEffect(() => {
    if (phase === "done") return;

    const fadeTimer = setTimeout(() => {
      setPhase("fading");
    }, 1250);

    const doneTimer = setTimeout(() => {
      setPhase("done");
    }, 2050);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === "done") return null;

  const logoSrc = siteContent?.brand?.logoUrl || "/images/logo_transparent.png";

  return (
    <div
      id="pre"
      onClick={() => setPhase("done")}
      style={{ pointerEvents: phase === "fading" ? "none" : "auto" }}
      aria-hidden="true"
    >
      <div className="relative flex flex-col items-center justify-center px-6 text-center select-none">
        {/* Ambient radial golden spotlight behind medallion */}
        <div
          className="pre-halo-ring absolute -inset-12 sm:-inset-16 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(212,175,55,0.22) 0%, rgba(185,154,94,0.08) 45%, transparent 72%)"
          }}
        />

        {/* Zooming-in Sacred Crest Container */}
        <div className="pre-logo-stage relative flex items-center justify-center">
          {/* Outer delicate rotating filigree ring */}
          <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full border border-[#d4af37]/30 flex items-center justify-center p-2.5 shadow-[0_0_55px_-12px_rgba(212,175,55,0.35)]">
            {/* Inner Warm Alabaster Medallion so silhouette & gold lotus remain crisp */}
            <div className="w-full h-full rounded-full bg-gradient-to-b from-[#FAF7F2] via-[#F7F1E5] to-[#EFE5D1] border border-[#c9ab6c]/70 p-4 sm:p-5 flex items-center justify-center shadow-inner overflow-hidden">
              <img
                src={logoSrc}
                alt="DancingRagas"
                className="w-full h-full object-contain drop-shadow-[0_4px_10px_rgba(22,18,20,0.12)]"
              />
            </div>
          </div>
        </div>

        {/* Ornamental divider + subtle academy caption */}
        <div className="pre-caption-stage mt-5 space-y-2">
          <div className="orn !mt-0 !text-[11px]">✦</div>
          <p className="eyebrow-gold !text-[10px] sm:!text-[11px] opacity-90">
            DancingRagas &bull; Dr. Malavika M. Sunil
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Right-Edge Gold Scroll Progress Bar (#pg)
 */
export function ScrollProgressRail() {
  const [heightPct, setHeightPct] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || document.body.scrollTop || 0;
      const scrollHeight = doc.scrollHeight - doc.clientHeight;
      const pct = scrollHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100)) : 0;
      setHeightPct(pct);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <>
      <div className="scroll-rail" aria-hidden="true" />
      <div id="pg" style={{ height: `${heightPct}%` }} aria-hidden="true" />
    </>
  );
}
