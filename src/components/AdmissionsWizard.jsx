import React, { useState, useMemo } from "react";
import WhatsAppIcon from "./WhatsAppIcon";
import { playGhungrooChime } from "../utils/talamAudio";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Globe,
  Send
} from "lucide-react";

const COURSE_OPTIONS = [
  "Online Bharatanatyam Diploma Course",
  "Online Bharatanatyam Non-Diploma Classes",
  "Online Carnatic Music Classes",
  "Online Semi-Classical Bollywood Dance Classes",
  "60-Day Fitness Program"
];

const SERVICE_OPTIONS = [
  "Event-Based Stage Show Choreography",
  "Wedding Choreography",
  "One-Day Dance Workshops",
  "Three-Day Dance Workshops",
  "Competition-Based Choreography",
  "Corporate Event Stage Shows"
];

const EXPERIENCE_LEVELS = [
  {
    value: "Complete Beginner (No prior experience)",
    label: "Complete Beginner (Starting from zero)"
  },
  {
    value: "Some Prior Lessons (Basic Adavus / Sarali Varisais)",
    label: "Some Prior Lessons (Basic foundation)"
  },
  {
    value: "Intermediate Dancer / Singer",
    label: "Intermediate (Seeking refinement & repertoire)"
  },
  {
    value: "Advanced / Arangetram / Stage Performer",
    label: "Advanced / Arangetram / Stage Performer"
  }
];

const TIME_SLOTS = [
  "09:00 AM",
  "11:00 AM",
  "04:00 PM",
  "06:00 PM",
  "07:30 PM",
  "09:00 PM"
];

const TIMEZONE_OPTIONS = [
  "India Standard Time (IST / UTC+5:30)",
  "UAE / Gulf Time (GST / UTC+4)",
  "UK / London (GMT/BST)",
  "Europe / Tbilisi (CET / GET)",
  "US Eastern (EST/EDT)",
  "US Pacific (PST/PDT)",
  "Singapore / SGT (UTC+8)"
];

function formatDateChip(dateObj) {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return {
    iso: dateObj.toISOString().split("T")[0],
    dayName: days[dateObj.getDay()],
    dayNum: String(dateObj.getDate()).padStart(2, "0"),
    monthName: months[dateObj.getMonth()],
    fullLabel: `${days[dateObj.getDay()]}, ${dateObj.getDate()} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`
  };
}

function buildIcsFileContent({ name, discipline, selectedDateIso, selectedSlot, timezone }) {
  // Parse 12h slot cleanly into local start Date for .ics DTSTART/DTEND
  const baseDate = selectedDateIso ? new Date(`${selectedDateIso}T00:00:00`) : new Date();
  let hours = 18;
  let minutes = 0;
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(selectedSlot || "");
  if (match) {
    hours = parseInt(match[1], 10);
    minutes = parseInt(match[2], 10);
    const meridiem = match[3].toUpperCase();
    if (meridiem === "PM" && hours !== 12) hours += 12;
    if (meridiem === "AM" && hours === 12) hours = 0;
  }
  baseDate.setHours(hours, minutes, 0, 0);
  const endDate = new Date(baseDate.getTime() + 45 * 60000);

  const toIcsUtc = (d) =>
    d
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}Z$/, "Z");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//DancingRagas//Admissions Consultation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:dancingragas-${Date.now()}@dancingragas.com`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    `DTSTART:${toIcsUtc(baseDate)}`,
    `DTEND:${toIcsUtc(endDate)}`,
    `SUMMARY:DancingRagas Private Consultation & Audition (${discipline})`,
    `DESCRIPTION:Private 45-minute video assessment with Dr. Malavika M. Sunil.\\nStudent: ${name || "Applicant"}\\nProgram: ${discipline}\\nSlot: ${selectedSlot} (${timezone})\\nLive Room: Google Meet link confirmed via WhatsApp/Email.`,
    "LOCATION:Live Online Studio (Google Meet)",
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");
}

/**
 * 3-Step Interactive Admissions Consultation & Audition Wizard
 * Step 1: Student Details & Discipline
 * Step 2: 14-Day Horizontal Date Picker + Timezone + Time Slot Pills + Consent
 * Step 3: Confirmation Receipt + WhatsApp Direct + .ics Calendar Export
 * Saves all submissions directly into Tutor/Admin Leads CRM via addEnquiry().
 */
export default function AdmissionsWizard({
  selectedDiscipline,
  onDisciplineChange,
  academyInfo,
  addEnquiry,
  showToast
}) {
  const [upcomingDates] = useState(() => {
    const list = [];
    const today = new Date();
    for (let i = 1; i <= 14; i += 1) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      list.push(formatDateChip(d));
    }
    return list;
  });

  const detectedTz = useMemo(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      return tz ? `Local (${tz})` : TIMEZONE_OPTIONS[0];
    } catch {
      return TIMEZONE_OPTIONS[0];
    }
  }, []);

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [consentChecked, setConsentChecked] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    level: EXPERIENCE_LEVELS[0].value,
    notes: "",
    selectedDateIso: upcomingDates[1]?.iso || upcomingDates[0]?.iso,
    selectedSlot: "06:00 PM",
    timezone: detectedTz
  });

  const activeDiscipline = selectedDiscipline || COURSE_OPTIONS[0];

  const activeDateObj =
    upcomingDates.find((d) => d.iso === formData.selectedDateIso) || upcomingDates[0];

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    if (name === "discipline") {
      onDisciplineChange?.(value);
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGoToStep2 = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      showToast?.("Please fill in your name, email address, and WhatsApp/phone number.", "error");
      return;
    }
    playGhungrooChime();
    setStep(2);
  };

  const handleFinalSubmit = () => {
    if (!consentChecked) {
      showToast?.("Please confirm the consultation scheduling acknowledgement to proceed.", "error");
      return;
    }
    playGhungrooChime();
    setIsSubmitting(true);

    const scheduleLabel = `${activeDateObj?.fullLabel || formData.selectedDateIso} at ${formData.selectedSlot} (${formData.timezone})`;

    setTimeout(() => {
      addEnquiry({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        studentName: formData.name.trim(),
        type: "Audition & Consultation",
        course: activeDiscipline,
        discipline: activeDiscipline,
        skillLevel: formData.level,
        preferredTime: scheduleLabel,
        branch: "Online Video Audition & Consultation",
        courseInterest: activeDiscipline,
        notes: `Requested Date & Slot: ${scheduleLabel} | Level: ${formData.level} | Goals: ${formData.notes || "None specified"}`,
        status: "New Lead",
        date: formData.selectedDateIso || new Date().toISOString().split("T")[0]
      });

      setIsSubmitting(false);
      setStep(3);
      playGhungrooChime();
      showToast?.(
        "Consultation request received! Dr. Malavika will confirm your Google Meet slot shortly.",
        "success"
      );
    }, 450);
  };

  const openWhatsAppConfirmation = () => {
    playGhungrooChime();
    const cleanNum = (academyInfo?.whatsappNumber || "919074585672").replace(/[^0-9]/g, "");
    const scheduleText = `${activeDateObj?.fullLabel || formData.selectedDateIso} at ${formData.selectedSlot} (${formData.timezone})`;
    const msg =
      `Hello Dr. Malavika! I have submitted an Admissions Consultation request on DancingRagas.\n\n` +
      `• Student: ${formData.name}\n` +
      `• Program: ${activeDiscipline}\n` +
      `• Level: ${formData.level}\n` +
      `• Requested Slot: ${scheduleText}`;
    window.open(`https://wa.me/${cleanNum}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const handleDownloadIcs = () => {
    playGhungrooChime();
    const icsData = buildIcsFileContent({
      name: formData.name,
      discipline: activeDiscipline,
      selectedDateIso: formData.selectedDateIso,
      selectedSlot: formData.selectedSlot,
      timezone: formData.timezone
    });
    const blob = new Blob([icsData], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "DancingRagas-Consultation.ics");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const resetWizard = () => {
    playGhungrooChime();
    setStep(1);
    setFormData((prev) => ({
      ...prev,
      notes: ""
    }));
  };

  return (
    <div className="dkcard rounded-[1.8rem] p-5 sm:p-9 lg:p-10 shadow-2xl text-left relative overflow-hidden space-y-7">
      {/* ── 3-Step Visual Progress Header (.stp) ── */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 pb-5 border-b border-[#c9ab6c]/20">
        {[
          { num: 1, code: "01", title: "Student Details" },
          { num: 2, code: "02", title: "Date & Time" },
          { num: 3, code: "03", title: "Confirmation" }
        ].map((item) => {
          const isActive = step === item.num;
          const isDone = step > item.num;
          return (
            <button
              key={item.num}
              type="button"
              disabled={item.num === 3 || (item.num === 2 && (!formData.name || !formData.email || !formData.phone))}
              onClick={() => {
                if (item.num < step) setStep(item.num);
              }}
              className={`stp flex items-center gap-2 sm:gap-3 px-3 py-2.5 rounded-2xl border text-left transition-all ${
                isActive
                  ? "bg-[#c9ab6c]/15 border-[#dcc489] text-[#f3dc92]"
                  : isDone
                  ? "bg-emerald-950/35 border-emerald-500/40 text-emerald-300 cursor-pointer"
                  : "bg-white/[0.02] border-white/10 text-slate-400 cursor-default"
              }`}
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center font-serif-luxury text-xs font-semibold shrink-0 ${
                  isActive
                    ? "bg-[#c9ab6c] text-[#161214]"
                    : isDone
                    ? "bg-emerald-500 text-[#110b0f]"
                    : "bg-white/10 text-slate-300"
                }`}
              >
                {isDone ? "✓" : item.code}
              </span>
              <span className="text-[11px] sm:text-xs font-medium tracking-wide truncate">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── STEP 1: STUDENT DETAILS ── */}
      {step === 1 && (
        <form onSubmit={handleGoToStep2} className="space-y-5 animate-in fade-in duration-300">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-[#dcc489] uppercase tracking-[0.14em] block">
                Student&apos;s Full Name *
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleFieldChange}
                placeholder="e.g. Ananya Nair"
                className="w-full px-4 py-3 rounded-xl bg-[#110b0f]/90 border border-[#c9ab6c]/25 text-[#f3ede4] text-sm focus:outline-none focus:border-[#c9ab6c] transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-[#dcc489] uppercase tracking-[0.14em] block">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleFieldChange}
                placeholder="e.g. ananya@example.com"
                className="w-full px-4 py-3 rounded-xl bg-[#110b0f]/90 border border-[#c9ab6c]/25 text-[#f3ede4] text-sm focus:outline-none focus:border-[#c9ab6c] transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-[#dcc489] uppercase tracking-[0.14em] block">
                Phone / WhatsApp (with country code) *
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleFieldChange}
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-3 rounded-xl bg-[#110b0f]/90 border border-[#c9ab6c]/25 text-[#f3ede4] text-sm focus:outline-none focus:border-[#c9ab6c] transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-[#dcc489] uppercase tracking-[0.14em] block">
                Discipline of Interest *
              </label>
              <select
                name="discipline"
                value={activeDiscipline}
                onChange={handleFieldChange}
                className="w-full px-4 py-3 rounded-xl bg-[#110b0f]/90 border border-[#c9ab6c]/25 text-[#f3ede4] text-sm focus:outline-none focus:border-[#c9ab6c] transition-colors"
              >
                <optgroup label="Courses We Offer (5)">
                  {COURSE_OPTIONS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Other Services We Offer (6)">
                  {SERVICE_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-[#dcc489] uppercase tracking-[0.14em] block">
                Current Experience Level
              </label>
              <select
                name="level"
                value={formData.level}
                onChange={handleFieldChange}
                className="w-full px-4 py-3 rounded-xl bg-[#110b0f]/90 border border-[#c9ab6c]/25 text-[#f3ede4] text-sm focus:outline-none focus:border-[#c9ab6c] transition-colors"
              >
                {EXPERIENCE_LEVELS.map((lvl) => (
                  <option key={lvl.value} value={lvl.value}>
                    {lvl.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-[#dcc489] uppercase tracking-[0.14em] block">
                Creative Goals (Optional)
              </label>
              <input
                type="text"
                name="notes"
                value={formData.notes}
                onChange={handleFieldChange}
                placeholder="e.g. Adult beginner, sangeet, posture-safe Bharatanatyam"
                className="w-full px-4 py-3 rounded-xl bg-[#110b0f]/90 border border-[#c9ab6c]/25 text-[#f3ede4] text-sm focus:outline-none focus:border-[#c9ab6c] transition-colors"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="btn-calm-gold w-full py-3.5 sm:py-4 rounded-full text-sm sm:text-base shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 tap-bounce"
            >
              <span>Continue to Date &amp; Time</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {/* ── STEP 2: DATE STRIP, TIMEZONE & TIME SLOT PILLS (.sl) ── */}
      {step === 2 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Interactive 14-Day Horizontal Date Strip */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label className="text-[11px] font-semibold text-[#dcc489] uppercase tracking-[0.14em] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>Select Consultation Date</span>
              </label>
              <span className="text-[11px] text-[#f3ede4]/70">{activeDateObj?.fullLabel}</span>
            </div>

            <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
              {upcomingDates.map((d) => {
                const isSelected = d.iso === formData.selectedDateIso;
                return (
                  <button
                    key={d.iso}
                    type="button"
                    onClick={() => {
                      playGhungrooChime();
                      setFormData((prev) => ({ ...prev, selectedDateIso: d.iso }));
                    }}
                    className={`sl shrink-0 w-16 py-2.5 rounded-2xl border text-center cursor-pointer flex flex-col items-center gap-0.5 ${
                      isSelected
                        ? "on"
                        : "bg-[#110b0f]/80 border-[#c9ab6c]/20 text-[#f3ede4]/80 hover:border-[#c9ab6c]/55"
                    }`}
                  >
                    <span className="text-[9px] uppercase tracking-wider opacity-75">
                      {d.dayName}
                    </span>
                    <span className="text-lg font-serif-luxury font-semibold leading-none">
                      {d.dayNum}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider opacity-75">
                      {d.monthName}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Timezone & Selectable Session Time Slots */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            <div className="md:col-span-5 space-y-2">
              <label className="text-[11px] font-semibold text-[#dcc489] uppercase tracking-[0.14em] flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                <span>Your Timezone</span>
              </label>
              <select
                name="timezone"
                value={formData.timezone}
                onChange={handleFieldChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#110b0f]/90 border border-[#c9ab6c]/25 text-[#f3ede4] text-xs sm:text-sm focus:outline-none focus:border-[#c9ab6c]"
              >
                <option value={detectedTz}>{detectedTz}</option>
                {TIMEZONE_OPTIONS.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-7 space-y-2">
              <label className="text-[11px] font-semibold text-[#dcc489] uppercase tracking-[0.14em] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Preferred Time Slot (45-min Google Meet)</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {TIME_SLOTS.map((slot) => {
                  const isActive = formData.selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        playGhungrooChime();
                        setFormData((prev) => ({ ...prev, selectedSlot: slot }));
                      }}
                      className={`sl py-2.5 px-2 rounded-xl border text-xs font-medium cursor-pointer ${
                        isActive
                          ? "on"
                          : "bg-[#110b0f]/80 border-[#c9ab6c]/20 text-[#f3ede4]/85 hover:border-[#c9ab6c]/55"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Consent Checkbox */}
          <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/[0.03] border border-[#c9ab6c]/20 cursor-pointer text-xs text-[#f3ede4]/85">
            <input
              type="checkbox"
              checked={consentChecked}
              onChange={(e) => setConsentChecked(e.target.checked)}
              className="mt-0.5 accent-[#c9ab6c] w-4 h-4 rounded shrink-0"
            />
            <span>
              I understand live auditions &amp; consultations are hosted personally by Dr. Malavika M. Sunil via Google Meet and agree to receive confirmation details by email/WhatsApp.
            </span>
          </label>

          {/* Navigation Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-6 py-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-[#f3ede4] text-xs sm:text-sm font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Edit Details</span>
            </button>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleFinalSubmit}
              className="btn-calm-gold flex-1 py-3.5 sm:py-4 rounded-full text-sm sm:text-base shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 tap-bounce disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? "Booking Consultation..." : "Confirm Consultation Request"}</span>
            </button>
          </div>
        </div>
      )}

      {/* ── STEP 3: CONFIRMATION SUMMARY + WHATSAPP + .ICS CALENDAR EXPORT ── */}
      {step === 3 && (
        <div className="text-center py-4 sm:py-6 space-y-5 animate-in fade-in duration-300">
          <div className="w-16 h-16 rounded-full bg-[#c9ab6c]/20 border border-[#c9ab6c]/50 text-[#dcc489] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl sm:text-3xl font-medium font-serif-luxury text-[#f3ede4]">
              Consultation Request Received
            </h3>
            <p className="text-xs sm:text-sm text-[#f3ede4]/80 max-w-lg mx-auto leading-relaxed">
              Thank you, <strong className="text-[#dcc489]">{formData.name}</strong>. Your audition &amp; consultation request for{" "}
              <strong className="text-[#f3ede4]">{activeDiscipline}</strong> has been logged for Dr. Malavika&apos;s review.
            </p>
          </div>

          {/* Summary Plaque */}
          <div className="max-w-lg mx-auto p-4 rounded-2xl bg-[#110b0f]/80 border border-[#c9ab6c]/25 text-left grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#c9ab6c]/80 block">
                Requested Date
              </span>
              <span className="font-medium text-[#f3ede4]">{activeDateObj?.fullLabel}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#c9ab6c]/80 block">
                Time &amp; Zone
              </span>
              <span className="font-medium text-[#f3ede4]">
                {formData.selectedSlot} &middot; {formData.timezone}
              </span>
            </div>
          </div>

          {/* Actions: WhatsApp + Download .ics + New Booking */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 flex-wrap">
            <button
              type="button"
              onClick={openWhatsAppConfirmation}
              className="silk-zari-btn px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs flex items-center gap-2 cursor-pointer tap-bounce shadow-lg"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Confirm Instantly via WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadIcs}
              className="px-5 py-3 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-[#c9ab6c]/45 text-[#dcc489] font-medium text-xs flex items-center gap-2 cursor-pointer transition-colors"
            >
              <CalendarPlus className="w-4 h-4" />
              <span>Add to Calendar (.ics)</span>
            </button>

            <button
              type="button"
              onClick={resetWizard}
              className="px-5 py-3 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 font-medium text-xs cursor-pointer transition-colors"
            >
              Book Another Session
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
