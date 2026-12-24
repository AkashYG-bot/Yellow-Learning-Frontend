import React from 'react';
import { CourseId } from '../data/instituteData';

/**
 * Subtle, soothing architectural vector backdrop for the Hero section
 * (soft dotted canvas + warm organic editorial arcs — zero neon blur blobs)
 */
export const HeroAmbientVector: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 1440 620"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-75"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <pattern id="yl-dot-grid" width="28" height="28" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.15" fill="#E2E8F0" />
      </pattern>
    </defs>
    <rect width="1440" height="620" fill="url(#yl-dot-grid)" opacity="0.55" />

    {/* Soft warm editorial horizon curves */}
    <path
      d="M-60 510C220 430 480 560 760 470C1040 380 1240 440 1500 340"
      stroke="#FDE68A"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.7"
    />
    <path
      d="M-60 545C240 475 510 585 810 495C1100 410 1290 465 1500 385"
      stroke="#FEF3C7"
      strokeWidth="1.5"
      strokeDasharray="6 8"
      opacity="0.9"
    />

    {/* Subtle floating architectural ring top-right */}
    <g className="animate-float-gentle">
      <circle cx="1310" cy="115" r="78" stroke="#FDE68A" strokeWidth="1.5" opacity="0.7" />
      <circle cx="1310" cy="115" r="52" stroke="#F5B800" strokeWidth="1" strokeDasharray="4 6" opacity="0.5" />
    </g>

    {/* Subtle floating accent circle bottom-left */}
    <g className="animate-float-slow">
      <circle cx="88" cy="485" r="24" fill="#FEF3C7" opacity="0.85" />
      <circle cx="88" cy="485" r="9" fill="#F5B800" opacity="0.5" />
    </g>
  </svg>
);

/**
 * Smooth organic SVG wave transition between contrasting page sections
 */
export const SectionWave: React.FC<{
  fromBg?: string;
  toBg: string;
  flip?: boolean;
}> = ({ fromBg = 'transparent', toBg, flip = false }) => (
  <div
    aria-hidden="true"
    style={{ backgroundColor: fromBg }}
    className={`w-full overflow-hidden leading-none select-none ${flip ? 'rotate-180' : ''}`}
  >
    <svg
      viewBox="0 0 1440 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-7 sm:h-11 block"
      preserveAspectRatio="none"
    >
      <path
        d="M0 24C240 56 480 0 720 22C960 44 1200 4 1440 28V56H0V24Z"
        fill={toBg}
      />
    </svg>
  </div>
);

/**
 * Bespoke editorial flat-line vector artwork for each of the 4 separate courses.
 * Calm, refined, human-illustrated aesthetic with gentle living motion.
 */
export const CourseVectorArt: React.FC<{ courseId: CourseId }> = ({ courseId }) => {
  if (courseId === 'digital-marketing') {
    return (
      <svg
        viewBox="0 0 220 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Soft warm card backdrop */}
        <rect x="4" y="8" width="212" height="96" rx="14" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1.2" />
        {/* Browser top dots */}
        <circle cx="19" cy="21" r="2.5" fill="#F59E0B" />
        <circle cx="28" cy="21" r="2.5" fill="#CBD5E1" />
        <circle cx="37" cy="21" r="2.5" fill="#CBD5E1" />
        <rect x="48" y="18" width="84" height="6" rx="3" fill="#FEF3C7" />
        <rect x="156" y="17" width="46" height="8" rx="4" fill="#0B1221" />

        {/* Calm rising ROAS bar chart */}
        <rect x="22" y="66" width="16" height="24" rx="4" fill="#FDE68A" />
        <rect x="45" y="54" width="16" height="36" rx="4" fill="#FCD34D" />
        <rect x="68" y="42" width="16" height="48" rx="4" fill="#F5B800" />
        <rect x="91" y="32" width="16" height="58" rx="4" fill="#0B1221" />

        {/* Flowing smooth trend line */}
        <path
          d="M26 62C46 58 60 44 76 38C92 32 104 28 118 24"
          stroke="#10B981"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="animate-dash-flow"
        />
        <circle cx="118" cy="24" r="4" fill="#10B981" className="animate-soft-pulse" />

        {/* Right mini campaign card */}
        <g className="animate-float-slow">
          <rect x="128" y="38" width="76" height="52" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />
          <rect x="137" y="47" width="34" height="5" rx="2.5" fill="#0B1221" />
          <rect x="137" y="57" width="52" height="4" rx="2" fill="#CBD5E1" />
          <rect x="137" y="66" width="42" height="4" rx="2" fill="#E2E8F0" />
          <rect x="137" y="75" width="36" height="8" rx="4" fill="#DCFCE7" />
          <circle cx="144" cy="79" r="2" fill="#16A34A" />
          <rect x="149" y="77.5" width="19" height="3" rx="1.5" fill="#15803D" />
        </g>
      </svg>
    );
  }

  if (courseId === 'ai-tools') {
    return (
      <svg
        viewBox="0 0 220 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect x="4" y="8" width="212" height="96" rx="14" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.2" />

        {/* Calm connected n8n-style workflow lines */}
        <path
          d="M54 56H92M128 56C144 56 144 36 160 36M128 56C144 56 144 76 160 76"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-dash-flow"
        />

        {/* Trigger Node */}
        <rect x="18" y="38" width="38" height="36" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
        <circle cx="37" cy="52" r="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
        <rect x="27" y="63" width="20" height="3.5" rx="1.75" fill="#94A3B8" />

        {/* Central Agent Node */}
        <g className="animate-float-slow">
          <rect x="88" y="32" width="44" height="48" rx="12" fill="#0B1221" />
          <circle cx="110" cy="51" r="9" fill="#F5B800" className="animate-soft-pulse" />
          <circle cx="110" cy="51" r="4" fill="#0B1221" />
          <rect x="98" y="66" width="24" height="4" rx="2" fill="#FDE68A" opacity="0.85" />
        </g>

        {/* Output Node 1 */}
        <rect x="158" y="21" width="44" height="30" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.3" />
        <circle cx="169" cy="36" r="4.5" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.4" />
        <rect x="178" y="33" width="17" height="3" rx="1.5" fill="#334155" />
        <rect x="178" y="39" width="12" height="2.5" rx="1.25" fill="#94A3B8" />

        {/* Output Node 2 */}
        <rect x="158" y="61" width="44" height="30" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.3" />
        <circle cx="169" cy="76" r="4.5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />
        <rect x="178" y="73" width="17" height="3" rx="1.5" fill="#334155" />
        <rect x="178" y="79" width="12" height="2.5" rx="1.25" fill="#94A3B8" />
      </svg>
    );
  }

  if (courseId === 'graphic-designing') {
    return (
      <svg
        viewBox="0 0 220 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect x="4" y="8" width="212" height="96" rx="14" fill="#FFFDF7" stroke="#FDE68A" strokeWidth="1.2" />

        {/* Artboard Canvas */}
        <rect x="20" y="20" width="108" height="72" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
        {/* Bezier curve with control handles */}
        <path d="M34 74C52 34 86 82 114 36" stroke="#0B1221" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="34" y1="74" x2="56" y2="34" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="114" y1="36" x2="88" y2="78" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="56" cy="34" r="3" fill="#F5B800" />
        <circle cx="88" cy="78" r="3" fill="#F5B800" />
        <rect x="31" y="71" width="6" height="6" rx="1.5" fill="#FFFFFF" stroke="#0B1221" strokeWidth="1.5" />
        <rect x="111" y="33" width="6" height="6" rx="1.5" fill="#FFFFFF" stroke="#0B1221" strokeWidth="1.5" />

        {/* Swatch Fan + Typography Card */}
        <g className="animate-float-gentle">
          <rect x="142" y="22" width="22" height="68" rx="6" fill="#0B1221" />
          <rect x="160" y="26" width="22" height="64" rx="6" fill="#F5B800" />
          <rect x="178" y="30" width="22" height="60" rx="6" fill="#FDE68A" stroke="#F59E0B" strokeWidth="1" />
          <text x="147" y="42" fill="#FACC15" fontSize="11" fontWeight="800" fontFamily="sans-serif">
            Aa
          </text>
        </g>
      </svg>
    );
  }

  // Video Editing & Motion Graphics
  return (
    <svg
      viewBox="0 0 220 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect x="4" y="8" width="212" height="96" rx="14" fill="#0F172A" />

      {/* Preview Monitor */}
      <rect x="18" y="18" width="96" height="44" rx="7" fill="#1E293B" stroke="#334155" strokeWidth="1.1" />
      <circle cx="66" cy="40" r="11" fill="#F5B800" opacity="0.95" />
      <path d="M63 35.5L71.5 40L63 44.5V35.5Z" fill="#0B1221" />

      {/* Color Grading Wheels (DaVinci inspired) */}
      <g className="animate-float-slow">
        <rect x="124" y="18" width="78" height="44" rx="7" fill="#1E293B" stroke="#334155" strokeWidth="1.1" />
        <circle cx="143" cy="40" r="9" stroke="#38BDF8" strokeWidth="2" />
        <circle cx="163" cy="40" r="9" stroke="#F5B800" strokeWidth="2" />
        <circle cx="183" cy="40" r="9" stroke="#FB7185" strokeWidth="2" />
      </g>

      {/* Multi-Track Video Timeline */}
      <rect x="18" y="69" width="184" height="26" rx="6" fill="#1E293B" />
      <rect x="24" y="73" width="54" height="7" rx="3" fill="#F5B800" />
      <rect x="82" y="73" width="66" height="7" rx="3" fill="#38BDF8" />
      <rect x="152" y="73" width="44" height="7" rx="3" fill="#A78BFA" />
      <rect x="24" y="84" width="92" height="6" rx="3" fill="#34D399" opacity="0.85" />
      <rect x="120" y="84" width="76" height="6" rx="3" fill="#64748B" />

      {/* Gently Gliding Playhead */}
      <g className="animate-playhead">
        <line x1="68" y1="67" x2="68" y2="97" stroke="#FFFFFF" strokeWidth="1.8" />
        <polygon points="63,66 73,66 68,72" fill="#FACC15" />
      </g>
    </svg>
  );
};

/**
 * Calm editorial Career Journey Illustration (Skill Lab -> Portfolio -> Offer)
 */
export const CareerJourneyVector: React.FC = () => (
  <svg
    viewBox="0 0 640 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full max-w-2xl mx-auto h-auto"
    aria-hidden="true"
  >
    {/* Connecting calm dotted path */}
    <path
      d="M95 48H275M365 48H545"
      stroke="#F5B800"
      strokeWidth="2.2"
      strokeLinecap="round"
      className="animate-dash-flow"
    />

    {/* Node 1: Live Agency Lab */}
    <rect x="12" y="16" width="150" height="64" rx="14" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1.5" />
    <circle cx="42" cy="48" r="14" fill="#0B1221" />
    <text x="36.5" y="52.5" fill="#FACC15" fontSize="11" fontWeight="800" fontFamily="sans-serif">
      01
    </text>
    <text x="64" y="44" fill="#0B1221" fontSize="11" fontWeight="800" fontFamily="sans-serif">
      Live Agency Lab
    </text>
    <text x="64" y="59" fill="#64748B" fontSize="9.5" fontFamily="sans-serif">
      Real tools &amp; briefs
    </text>

    {/* Node 2: Proof of Work */}
    <g className="animate-float-slow">
      <rect x="242" y="14" width="156" height="68" rx="14" fill="#0B1221" />
      <circle cx="272" cy="48" r="14" fill="#F5B800" />
      <text x="266.5" y="52.5" fill="#0B1221" fontSize="11" fontWeight="800" fontFamily="sans-serif">
        02
      </text>
      <text x="294" y="44" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">
        Proof of Work
      </text>
      <text x="294" y="59" fill="#CBD5E1" fontSize="9.5" fontFamily="sans-serif">
        Portfolio &amp; live ROI
      </text>
    </g>

    {/* Node 3: Hiring & Retainers */}
    <rect x="476" y="16" width="152" height="64" rx="14" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.5" />
    <circle cx="506" cy="48" r="14" fill="#059669" />
    <text x="500.5" y="52.5" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">
      03
    </text>
    <text x="528" y="44" fill="#064E3B" fontSize="11" fontWeight="800" fontFamily="sans-serif">
      Agency / Brand Role
    </text>
    <text x="528" y="59" fill="#047857" fontSize="9.5" fontFamily="sans-serif">
      400+ hiring partners
    </text>
  </svg>
);

/**
 * Editorial Learning Support Illustration for the FAQ section
 */
export const GuidanceVector: React.FC = () => (
  <svg
    viewBox="0 0 180 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-36 h-24 mx-auto mb-3"
    aria-hidden="true"
  >
    <circle cx="90" cy="64" r="46" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1.5" />
    {/* Soft chat bubbles */}
    <g className="animate-float-slow">
      <rect x="34" y="28" width="74" height="36" rx="12" fill="#0B1221" />
      <rect x="46" y="41" width="44" height="4.5" rx="2.25" fill="#FACC15" />
      <rect x="46" y="50" width="30" height="3.5" rx="1.75" fill="#94A3B8" />
    </g>
    <g className="animate-float-gentle">
      <rect x="74" y="56" width="74" height="36" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
      <circle cx="90" cy="74" r="6" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
      <rect x="102" y="69" width="34" height="4" rx="2" fill="#0B1221" />
      <rect x="102" y="77" width="24" height="3.5" rx="1.75" fill="#94A3B8" />
    </g>
  </svg>
);
