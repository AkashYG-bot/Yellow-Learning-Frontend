import React, { useEffect, useState } from 'react';

const BIRD_TIPS = [
  'Welcome to Yellow Learning!',
  'New cohorts start 12 Jan 2027',
  '4 dedicated career tracks ready',
  'Free live demo every weekend',
  'Click me anytime to fly again!',
];

interface OrigamiBirdProps {
  onTipClick?: () => void;
}

/**
 * Interactive Golden Origami Bird Mascot
 * - Flies in smoothly along an arc on page load with a dashed loop-de-loop trail
 * - Settles into a soothing perched breathing animation
 * - Responds to hover (curious tilt + gentle flutter + friendly note)
 * - Performs a playful 360° loop-de-loop flight when clicked
 */
export const OrigamiBird: React.FC<OrigamiBirdProps> = ({ onTipClick }) => {
  const [phase, setPhase] = useState<'arriving' | 'resting' | 'looping'>('arriving');
  const [hovered, setHovered] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);

  // Transition cleanly from entry flight into calm resting perch
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPhase('resting');
    }, 2150);
    return () => window.clearTimeout(timer);
  }, []);

  const triggerPlayfulFlight = () => {
    if (phase === 'looping') return;
    setPhase('looping');
    setTipIndex((prev) => (prev + 1) % BIRD_TIPS.length);
    setShowBubble(true);

    window.setTimeout(() => {
      setPhase('resting');
    }, 1600);

    window.setTimeout(() => {
      setShowBubble(false);
    }, 4500);
  };

  const isFlapping = phase === 'arriving' || phase === 'looping' || hovered;

  return (
    <div
      className="relative inline-flex items-center select-none"
      onMouseEnter={() => {
        setHovered(true);
        setShowBubble(true);
      }}
      onMouseLeave={() => {
        setHovered(false);
        if (phase === 'resting') {
          window.setTimeout(() => setShowBubble(false), 600);
        }
      }}
    >
      {/* Interactive Speech Pill on Hover / Click */}
      <div
        className={`absolute -top-9 right-0 whitespace-nowrap transition-all duration-300 z-20 ${
          showBubble
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-1.5 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            if (onTipClick && tipIndex > 0) {
              onTipClick();
            } else {
              triggerPlayfulFlight();
            }
          }}
          className="bg-[#0B1221] text-white text-[11px] font-semibold px-3 py-1.5 rounded-full shadow-lg border border-amber-400/40 hover:border-amber-400 transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
          <span>{BIRD_TIPS[tipIndex]}</span>
        </button>
      </div>

      {/* Dashed Loop-de-Loop Flight Trail + Interactive Origami Bird */}
      <button
        type="button"
        onClick={triggerPlayfulFlight}
        aria-label="Interactive Yellow Learning origami bird — click to make it fly"
        title="Click to make me fly!"
        className="group relative flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-2xl p-1 cursor-pointer"
      >
        <svg
          viewBox="0 0 185 88"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[148px] sm:w-[172px] h-auto overflow-visible"
        >
          {/* Delicate charcoal dashed loop-de-loop trail matching reference */}
          <path
            d="M14 78C46 72 82 54 84 30C85 16 70 11 61 21C52 31 61 48 84 49C106 50 123 43 136 37"
            stroke="#475569"
            strokeWidth="1.95"
            strokeLinecap="round"
            className="bird-trail-draw"
          />

          {/* Origami Bird Container with Flight / Rest / Loop Choreography */}
          <g
            className={
              phase === 'arriving'
                ? 'bird-arrive'
                : phase === 'looping'
                  ? 'bird-looping'
                  : 'bird-resting'
            }
            style={{ transformOrigin: '148px 36px' }}
          >
            {/* Subtle hover tilt wrapper */}
            <g
              className="transition-transform duration-300 ease-out"
              style={{
                transformOrigin: '148px 36px',
                transform:
                  hovered && phase === 'resting'
                    ? 'translateY(-3px) rotate(-6deg) scale(1.06)'
                    : 'none',
              }}
            >
              {/* Back / Far Wing (articulated) */}
              <g className={isFlapping ? 'bird-wing-active' : 'bird-wing-rest'}>
                <polygon points="146,35 124,14 152,26" fill="#F59E0B" />
              </g>

              {/* Origami Tail Feathers */}
              <polygon points="139,37 125,44 136,44" fill="#EA580C" />
              <polygon points="136,44 127,48 141,45" fill="#D97706" />

              {/* Main Geometric Body Facets */}
              <polygon points="139,37 156,31 151,46" fill="#F5B800" />
              <polygon points="139,37 151,46 136,44" fill="#F97316" />

              {/* Head & Beak */}
              <polygon points="156,31 164,28 161,37" fill="#FACC15" />
              <polygon points="164,28 170,29 162,33" fill="#EA580C" />
              {/* Subtle expressive eye dot */}
              <circle cx="160.8" cy="31.2" r="1.15" fill="#0B1221" />

              {/* Front / Near Wing (bright golden-yellow faceted wing) */}
              <g className={isFlapping ? 'bird-wing-active' : 'bird-wing-rest'}>
                <polygon points="148,36 119,17 155,21" fill="#FACC15" />
                <polygon points="148,36 155,21 157,31" fill="#FEF08A" />
              </g>
            </g>
          </g>
        </svg>
      </button>
    </div>
  );
};
