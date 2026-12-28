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
        <rect x="156" y="17" width="46" height="8" rx="4" fill="#000000" />

        {/* Calm rising ROAS bar chart */}
        <rect x="22" y="66" width="16" height="24" rx="4" fill="#FDE68A" />
        <rect x="45" y="54" width="16" height="36" rx="4" fill="#FCD34D" />
        <rect x="68" y="42" width="16" height="48" rx="4" fill="#F5B800" />
        <rect x="91" y="32" width="16" height="58" rx="4" fill="#000000" />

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
          <rect x="137" y="47" width="34" height="5" rx="2.5" fill="#000000" />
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
          <rect x="88" y="32" width="44" height="48" rx="12" fill="#000000" />
          <circle cx="110" cy="51" r="9" fill="#F5B800" className="animate-soft-pulse" />
          <circle cx="110" cy="51" r="4" fill="#000000" />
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
        <path d="M34 74C52 34 86 82 114 36" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="34" y1="74" x2="56" y2="34" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="114" y1="36" x2="88" y2="78" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="56" cy="34" r="3" fill="#F5B800" />
        <circle cx="88" cy="78" r="3" fill="#F5B800" />
        <rect x="31" y="71" width="6" height="6" rx="1.5" fill="#FFFFFF" stroke="#000000" strokeWidth="1.5" />
        <rect x="111" y="33" width="6" height="6" rx="1.5" fill="#FFFFFF" stroke="#000000" strokeWidth="1.5" />

        {/* Swatch Fan + Typography Card */}
        <g className="animate-float-gentle">
          <rect x="142" y="22" width="22" height="68" rx="6" fill="#000000" />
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
      <rect x="4" y="8" width="212" height="96" rx="14" fill="#000000" />

      {/* Preview Monitor */}
      <rect x="18" y="18" width="96" height="44" rx="7" fill="#1E293B" stroke="#334155" strokeWidth="1.1" />
      <circle cx="66" cy="40" r="11" fill="#F5B800" opacity="0.95" />
      <path d="M63 35.5L71.5 40L63 44.5V35.5Z" fill="#000000" />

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
 * Responsive HTML cards + animated SVG connectors so text never clips on any OS/font.
 */
export const CareerJourneyVector: React.FC = () => (
  <div className="w-full max-w-4xl mx-auto">
    <div className="flex flex-col md:flex-row items-stretch md:items-center justify-center gap-3 md:gap-0">
      {/* Step 01 */}
      <div className="flex-1 rounded-2xl bg-[#FFFBEB] border border-amber-200/90 px-4 py-3.5 flex items-center gap-3.5 shadow-2xs hover:-translate-y-0.5 transition-transform duration-300">
        <span className="w-10 h-10 rounded-full bg-[#000000] text-[#FACC15] font-display font-extrabold text-xs flex items-center justify-center shrink-0">
          01
        </span>
        <div className="min-w-0">
          <div className="font-display font-extrabold text-sm text-[#000000] leading-snug">
            Live Agency Lab
          </div>
          <div className="text-xs text-slate-600 mt-0.5">Real tools &amp; client briefs</div>
        </div>
      </div>

      {/* Animated Connector 1 -> 2 */}
      <div className="hidden md:flex items-center justify-center w-14 shrink-0" aria-hidden="true">
        <svg viewBox="0 0 56 16" fill="none" className="w-full h-4">
          <path
            d="M2 8H50"
            stroke="#F5B800"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="animate-dash-flow"
          />
          <path
            d="M46 4L52 8L46 12"
            stroke="#F5B800"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Step 02 */}
      <div className="flex-1 rounded-2xl bg-[#000000] text-white border border-neutral-800 px-4 py-4 flex items-center gap-3.5 shadow-md animate-float-slow">
        <span className="w-10 h-10 rounded-full bg-[#F5B800] text-[#000000] font-display font-extrabold text-xs flex items-center justify-center shrink-0">
          02
        </span>
        <div className="min-w-0">
          <div className="font-display font-extrabold text-sm text-white leading-snug">
            Proof of Work
          </div>
          <div className="text-xs text-slate-300 mt-0.5">Portfolio &amp; live ROI</div>
        </div>
      </div>

      {/* Animated Connector 2 -> 3 */}
      <div className="hidden md:flex items-center justify-center w-14 shrink-0" aria-hidden="true">
        <svg viewBox="0 0 56 16" fill="none" className="w-full h-4">
          <path
            d="M2 8H50"
            stroke="#F5B800"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="animate-dash-flow"
          />
          <path
            d="M46 4L52 8L46 12"
            stroke="#F5B800"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Step 03 */}
      <div className="flex-1 rounded-2xl bg-[#ECFDF5] border border-emerald-200/90 px-4 py-3.5 flex items-center gap-3.5 shadow-2xs hover:-translate-y-0.5 transition-transform duration-300">
        <span className="w-10 h-10 rounded-full bg-emerald-600 text-white font-display font-extrabold text-xs flex items-center justify-center shrink-0">
          03
        </span>
        <div className="min-w-0">
          <div className="font-display font-extrabold text-sm text-emerald-950 leading-snug">
            Agency / Brand Role
          </div>
          <div className="text-xs text-emerald-700 mt-0.5">400+ hiring partners</div>
        </div>
      </div>
    </div>
  </div>
);

/**
 * Editorial Learning Support Illustration for the FAQ section
 */
export const GuidanceVector: React.FC = () => (
  <svg
    viewBox="0 0 180 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-28 h-20 mx-auto mb-2"
    aria-hidden="true"
  >
    <circle cx="90" cy="64" r="46" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1.5" />
    {/* Soft chat bubbles */}
    <g className="animate-float-slow">
      <rect x="34" y="28" width="74" height="36" rx="12" fill="#000000" />
      <rect x="46" y="41" width="44" height="4.5" rx="2.25" fill="#FACC15" />
      <rect x="46" y="50" width="30" height="3.5" rx="1.75" fill="#94A3B8" />
    </g>
    <g className="animate-float-gentle">
      <rect x="74" y="56" width="74" height="36" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
      <circle cx="90" cy="74" r="6" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
      <rect x="102" y="69" width="34" height="4" rx="2" fill="#000000" />
      <rect x="102" y="77" width="24" height="3.5" rx="1.75" fill="#94A3B8" />
    </g>
  </svg>
);


/**
 * Hand-torn deckle paper edge divider for editorial pure-black cardstock bands.
 */
export const TornPaperEdge: React.FC<{
  position: 'top' | 'bottom';
  outerBg: string;
  paperBg?: string;
}> = ({ position, outerBg, paperBg = '#000000' }) => {
  const isTop = position === 'top';
  return (
    <div
      className="w-full overflow-hidden leading-none select-none pointer-events-none -my-px"
      style={{ backgroundColor: outerBg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 34"
        preserveAspectRatio="none"
        className={`w-full h-5 sm:h-7 block ${isTop ? '' : 'rotate-180'}`}
      >
        {/* Subtle torn paper deckle fiber edge */}
        <path
          d="M0,20 L24,14 L49,21 L76,12 L103,18 L131,9 L160,19 L188,13 L215,22 L244,11 L273,17 L304,8 L334,19 L365,12 L396,21 L428,10 L459,18 L491,11 L522,20 L554,9 L586,17 L618,12 L649,22 L682,10 L714,18 L747,8 L779,19 L811,11 L844,21 L876,10 L908,18 L941,9 L973,20 L1006,12 L1038,21 L1071,10 L1103,17 L1136,9 L1168,19 L1201,11 L1234,20 L1266,10 L1299,18 L1331,11 L1364,21 L1396,12 L1422,18 L1440,14 L1440,34 L0,34 Z"
          fill="#262626"
          opacity="0.28"
        />
        {/* Crisp hand-torn pure black paper contour */}
        <path
          d="M0,24 L18,18 L38,25 L62,15 L85,22 L112,13 L137,23 L165,16 L192,25 L220,14 L249,21 L278,12 L308,23 L338,16 L369,24 L399,14 L430,22 L462,15 L493,24 L525,13 L557,21 L588,16 L620,25 L652,14 L684,22 L716,12 L748,23 L781,15 L813,24 L846,14 L878,22 L911,13 L943,23 L976,16 L1008,25 L1041,14 L1073,21 L1106,13 L1138,23 L1171,15 L1204,24 L1236,14 L1269,22 L1301,15 L1334,25 L1366,16 L1399,22 L1424,17 L1440,21 L1440,34 L0,34 Z"
          fill={paperBg}
        />
      </svg>
    </div>
  );
};
