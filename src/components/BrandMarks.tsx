import React from 'react';

/**
 * Refined, human-crafted Yellow Learning Brand Mark
 * Clean editorial geometric monogram (not a generic AI sparkle/robot icon).
 */
export const YellowLearningLogoMark: React.FC<{ className?: string }> = ({
  className = 'w-10 h-10',
}) => (
  <div
    className={`${className} rounded-xl bg-[#F5B800] flex items-center justify-center shadow-xs border border-amber-500/40 shrink-0`}
    aria-hidden="true"
  >
    <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Bold geometric Y + L architectural mark */}
      <path
        d="M8.5 10H13.4L17.5 17.6L21.6 10H26.5L19.8 21.8V30H15.2V21.8L8.5 10Z"
        fill="#0B1221"
      />
      <path d="M24.5 25.4H32V30H24.5V25.4Z" fill="#0B1221" />
    </svg>
  </div>
);

/**
 * Subtle organic hand-drawn brush underline for hero emphasis
 */
export const HandDrawnUnderline: React.FC = () => (
  <svg
    viewBox="0 0 280 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="absolute -bottom-1.5 left-0 w-full h-3 pointer-events-none"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M3 10.5C68 3.2 195 2.5 277 9.2"
      pathLength={100}
      stroke="#F5B800"
      strokeWidth="5.5"
      strokeLinecap="round"
      className="animate-draw-underline"
    />
  </svg>
);

/**
 * Authentic, color-accurate brand badges for real industry tools
 * Replaces generic 2-letter placeholder boxes.
 */
interface ToolStyle {
  bg: string;
  fg: string;
  border?: string;
  label: string;
  type?: 'adobe' | 'meta' | 'google' | 'ga4' | 'figma' | 'davinci' | 'n8n' | 'text';
}

const TOOL_STYLE_MAP: Record<string, ToolStyle> = {
  // Digital Marketing & Analytics
  'Meta Ads Manager': { bg: '#EBF3FF', fg: '#0866FF', label: 'Meta', type: 'meta' },
  'Google Ads': { bg: '#FFF7E0', fg: '#1A73E8', label: 'Ads', type: 'google' },
  'Google Analytics 4': { bg: '#FFF4E5', fg: '#E37400', label: 'GA4', type: 'ga4' },
  'Google Tag Manager': { bg: '#E8F0FE', fg: '#246FDB', label: 'GTM', type: 'text' },
  'Looker Studio': { bg: '#E8F0FE', fg: '#4285F4', label: 'LS', type: 'text' },
  Semrush: { bg: '#FFF0E8', fg: '#FF642D', label: 'SR', type: 'text' },
  Ahrefs: { bg: '#EEF4FF', fg: '#1A56DB', label: 'ah', type: 'text' },
  'WordPress + Elementor': { bg: '#EBF5FA', fg: '#21759B', label: 'W', type: 'text' },
  'Screaming Frog': { bg: '#EAF7EE', fg: '#15803D', label: 'SF', type: 'text' },
  'Shopify & Amazon Ads': { bg: '#ECFDF3', fg: '#5E8E3E', label: 'S', type: 'text' },
  'HubSpot CRM': { bg: '#FFF1EC', fg: '#FF7A59', label: 'HS', type: 'text' },
  'Google Search Console': { bg: '#F1F5F9', fg: '#0F766E', label: 'GSC', type: 'text' },

  // AI Tools & Automation
  'Claude (Projects)': { bg: '#FDF2EC', fg: '#C96442', label: 'Cl', type: 'text' },
  'ChatGPT Plus': { bg: '#E8F8F3', fg: '#10A37F', label: 'GPT', type: 'text' },
  'Google Gemini': { bg: '#EEF2FF', fg: '#4F46E5', label: 'Ge', type: 'text' },
  n8n: { bg: '#FFF0F3', fg: '#EA4B71', label: 'n8n', type: 'n8n' },
  'Make.com': { bg: '#F5EEFF', fg: '#6D28D9', label: 'Mk', type: 'text' },
  'Zapier AI': { bg: '#FFF1EB', fg: '#FF4F00', label: 'Zp', type: 'text' },
  NotebookLM: { bg: '#F1F5F9', fg: '#0F172A', label: 'NL', type: 'text' },
  'Perplexity Pro': { bg: '#ECFEFF', fg: '#0E7490', label: 'Px', type: 'text' },
  Midjourney: { bg: '#F1F5F9', fg: '#1E293B', label: 'MJ', type: 'text' },
  HeyGen: { bg: '#F3EEFF', fg: '#6366F1', label: 'HG', type: 'text' },
  ElevenLabs: { bg: '#F4F4F5', fg: '#18181B', label: 'II', type: 'text' },
  'Adobe Firefly': { bg: '#FFF0EC', fg: '#E11D48', label: 'Ff', type: 'adobe' },

  // Graphic Designing (Authentic Adobe CC tile colors)
  'Adobe Photoshop': { bg: '#001E36', fg: '#31A8FF', border: '#31A8FF', label: 'Ps', type: 'adobe' },
  'Adobe Illustrator': { bg: '#330000', fg: '#FF9A00', border: '#FF9A00', label: 'Ai', type: 'adobe' },
  'Adobe InDesign': { bg: '#49021F', fg: '#FF3366', border: '#FF3366', label: 'Id', type: 'adobe' },
  Figma: { bg: '#1E1E1E', fg: '#FFFFFF', label: 'Fg', type: 'figma' },
  CorelDRAW: { bg: '#ECFDF3', fg: '#16A34A', label: 'CD', type: 'text' },
  'Canva Pro': { bg: '#E6F9FA', fg: '#0097A7', label: 'Ca', type: 'text' },
  Behance: { bg: '#0057FF', fg: '#FFFFFF', label: 'Bē', type: 'text' },

  // Video Editing & Motion
  'Adobe Premiere Pro': { bg: '#00005B', fg: '#9999FF', border: '#9999FF', label: 'Pr', type: 'adobe' },
  'Adobe After Effects': { bg: '#00005B', fg: '#9999FF', border: '#9999FF', label: 'Ae', type: 'adobe' },
  'DaVinci Resolve': { bg: '#111827', fg: '#FFFFFF', label: 'DR', type: 'davinci' },
  'Adobe Audition': { bg: '#00005B', fg: '#9999FF', border: '#9999FF', label: 'Au', type: 'adobe' },
  'CapCut Pro': { bg: '#111827', fg: '#FFFFFF', label: 'CC', type: 'text' },
  'Frame.io': { bg: '#EEF2FF', fg: '#4F46E5', label: 'Fr', type: 'text' },
  Descript: { bg: '#EFF6FF', fg: '#2563EB', label: 'Ds', type: 'text' },
  'Envato & Artlist': { bg: '#FFFBEB', fg: '#B45309', label: 'EA', type: 'text' },
};

export const ToolBrandBadge: React.FC<{ name: string }> = ({ name }) => {
  const style = TOOL_STYLE_MAP[name] ?? {
    bg: '#F1F5F9',
    fg: '#0F172A',
    label: name.slice(0, 2).toUpperCase(),
    type: 'text',
  };

  if (style.type === 'adobe') {
    return (
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center font-display font-extrabold text-sm tracking-tight shrink-0 shadow-2xs"
        style={{
          backgroundColor: style.bg,
          color: style.fg,
          border: style.border ? `1.5px solid ${style.border}` : 'none',
        }}
        aria-hidden="true"
      >
        {style.label}
      </div>
    );
  }

  if (style.type === 'meta') {
    return (
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
        style={{ backgroundColor: style.bg }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 28 18" className="w-6 h-4" fill="none">
          <path
            d="M3.5 13C2 10.5 2.5 5 6.5 4C10 3 12.2 6.8 14 9.5C15.8 6.8 18 3 21.5 4C25.5 5 26 10.5 24.5 13C23 15.2 19.5 15.2 17 12.2L14 8.7L11 12.2C8.5 15.2 5 15.2 3.5 13Z"
            stroke="#0866FF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  if (style.type === 'google') {
    return (
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
        style={{ backgroundColor: style.bg }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path d="M4.5 18.5L11.5 5.5" stroke="#FBBC04" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M19.5 18.5L12.5 5.5" stroke="#4285F4" strokeWidth="3.8" strokeLinecap="round" />
          <circle cx="5.2" cy="18.5" r="2.2" fill="#34A853" />
        </svg>
      </div>
    );
  }

  if (style.type === 'ga4') {
    return (
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
        style={{ backgroundColor: style.bg }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <rect x="4" y="14" width="4" height="6" rx="2" fill="#F9AB00" />
          <rect x="10" y="9" width="4" height="11" rx="2" fill="#E37400" />
          <rect x="16" y="4" width="4" height="16" rx="2" fill="#E37400" />
        </svg>
      </div>
    );
  }

  if (style.type === 'figma') {
    return (
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
        style={{ backgroundColor: style.bg }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 20 28" className="w-4 h-6" fill="none">
          <circle cx="13.5" cy="14" r="3.5" fill="#1ABCFE" />
          <path d="M3 7C3 5.07 4.57 3.5 6.5 3.5H10V10.5H6.5C4.57 10.5 3 8.93 3 7Z" fill="#F24E1E" />
          <path d="M10 3.5H13.5C15.43 3.5 17 5.07 17 7C17 8.93 15.43 10.5 13.5 10.5H10V3.5Z" fill="#FF7262" />
          <path d="M3 14C3 12.07 4.57 10.5 6.5 10.5H10V17.5H6.5C4.57 17.5 3 15.93 3 14Z" fill="#A259FF" />
          <path d="M3 21C3 19.07 4.57 17.5 6.5 17.5H10V21C10 22.93 8.43 24.5 6.5 24.5C4.57 24.5 3 22.93 3 21Z" fill="#0ACF83" />
        </svg>
      </div>
    );
  }

  if (style.type === 'davinci') {
    return (
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
        style={{ backgroundColor: style.bg }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <circle cx="12" cy="7.5" r="3.6" fill="#3B82F6" />
          <circle cx="7.8" cy="15.2" r="3.6" fill="#EF4444" />
          <circle cx="16.2" cy="15.2" r="3.6" fill="#22C55E" />
        </svg>
      </div>
    );
  }

  if (style.type === 'n8n') {
    return (
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
        style={{ backgroundColor: style.bg }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 28 16" className="w-6 h-4" fill="none">
          <circle cx="5" cy="8" r="3" stroke="#EA4B71" strokeWidth="2.2" />
          <circle cx="14" cy="4.5" r="2.6" stroke="#EA4B71" strokeWidth="2.2" />
          <circle cx="23" cy="11" r="3" stroke="#EA4B71" strokeWidth="2.2" />
          <path d="M8 7.5L11.5 5.5M16.5 5.5L20.3 9.5" stroke="#EA4B71" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className="w-10 h-10 rounded-lg flex items-center justify-center font-display font-extrabold text-xs tracking-tight shrink-0 border border-black/5"
      style={{ backgroundColor: style.bg, color: style.fg }}
      aria-hidden="true"
    >
      {style.label}
    </div>
  );
};

/**
 * Distinct typographic wordmarks for Indian hiring partners (feels editorial, not uniform boxes)
 */
const PARTNER_STYLES: Record<string, string> = {
  Nykaa: 'italic font-serif tracking-wide text-pink-700',
  Zomato: 'lowercase italic font-black tracking-tight text-red-600',
  GroupM: 'font-extrabold tracking-tight text-slate-900',
  Schbang: 'font-black tracking-tight text-slate-900',
  Dentsu: 'lowercase font-extrabold tracking-wider text-slate-800',
  Swiggy: 'font-extrabold tracking-tight text-orange-600',
  Performics: 'font-bold tracking-wide uppercase text-xs text-slate-800',
  Publicis: 'font-serif font-bold tracking-wide text-slate-900',
  Razorpay: 'italic font-extrabold tracking-tight text-blue-700',
  Mamaearth: 'lowercase font-bold tracking-tight text-emerald-700',
  boAt: 'font-black tracking-tight text-red-700',
  WatConsult: 'font-extrabold tracking-tight text-indigo-800',
  'Social Beat': 'font-bold tracking-tight text-rose-700',
  Flipkart: 'italic font-extrabold tracking-tight text-blue-600',
  Lenskart: 'lowercase font-extrabold tracking-tight text-teal-800',
  'Pocket Aces': 'font-black uppercase text-xs tracking-wider text-slate-900',
};

export const PartnerWordmark: React.FC<{ name: string }> = ({ name }) => (
  <div className="px-5 py-2.5 bg-white border border-slate-200/90 rounded-xl shadow-2xs hover:border-slate-300 transition-colors whitespace-nowrap flex items-center justify-center min-w-[122px]">
    <span className={`text-sm ${PARTNER_STYLES[name] ?? 'font-bold text-slate-800'}`}>
      {name}
    </span>
  </div>
);
