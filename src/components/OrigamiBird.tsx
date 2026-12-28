import React, { useEffect, useRef, useState } from 'react';

const KITE_TIPS = [
  'Welcome to Yellow Learning!',
  'New cohorts start 12 Jan 2027',
  '4 dedicated career tracks ready',
  'Free live demo every weekend',
  'Click the kite to soar again!',
];

// Graceful sweeping breeze arrival curve ending smoothly at perch (206, 34)
const ARRIVAL_PATH =
  'M -18 72 C 30 76, 74 16, 124 24 C 158 30, 174 48, 206 34';

// True continuous 360° wind loop starting & ending smoothly at perch (206, 34)
const SOAR_LOOP_PATH =
  'M 206 34 C 240 30, 244 4, 202 4 C 166 4, 152 38, 182 58 C 200 70, 222 54, 206 34';

const PERCH_X = 206;
const PERCH_Y = 34;
const REST_TILT_DEG = 26; // Classic kite angle leaning upward into the breeze

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

function lerpAngleDeg(current: number, target: number, factor: number): number {
  const diff = ((target - current + 540) % 360) - 180;
  return current + diff * factor;
}

interface OrigamiBirdProps {
  onTipClick?: () => void;
}

/**
 * Silky 60fps Interactive Golden Kite
 * Driven by SVGPathElement.getPointAtLength() + breezy tail-flutter physics
 * inside requestAnimationFrame for completely fluid, zero-snap motion.
 */
export const OrigamiBird: React.FC<OrigamiBirdProps> = ({ onTipClick }) => {
  const arrivalPathRef = useRef<SVGPathElement>(null);
  const soarPathRef = useRef<SVGPathElement>(null);
  const trailPathRef = useRef<SVGPathElement>(null);
  const kiteGroupRef = useRef<SVGGElement>(null);
  const tailFinRef = useRef<SVGGElement>(null);
  const ribbonRef = useRef<SVGGElement>(null);

  const [tipIndex, setTipIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);

  const animState = useRef({
    mode: 'arriving' as 'arriving' | 'resting' | 'soaring',
    modeStartTime: 0,
    needsStartTime: true,
    x: -18,
    y: 72,
    angle: 18,
    breezePhase: 0,
    breezeAmp: 1,
    hovered: false,
    pointerDx: 0,
    pointerDy: 0,
  });

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const arrivalEl = arrivalPathRef.current;
    const soarEl = soarPathRef.current;
    const trailEl = trailPathRef.current;

    if (!arrivalEl || !soarEl || !trailEl) return;

    const arrivalLen = arrivalEl.getTotalLength();
    const soarLen = soarEl.getTotalLength();

    trailEl.style.strokeDasharray = `${arrivalLen}`;

    if (reducedMotion) {
      animState.current.mode = 'resting';
      animState.current.x = PERCH_X;
      animState.current.y = PERCH_Y;
      animState.current.angle = REST_TILT_DEG;
      trailEl.style.strokeDashoffset = '0';
      if (kiteGroupRef.current) {
        kiteGroupRef.current.setAttribute(
          'transform',
          `translate(${PERCH_X}, ${PERCH_Y}) rotate(${REST_TILT_DEG})`
        );
      }
      return;
    }

    let rafId = 0;
    let lastTime: number | null = null;

    const frame = (now: number) => {
      if (lastTime === null) {
        lastTime = now;
      }
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
      lastTime = now;
      const s = animState.current;
      if (s.needsStartTime) {
        s.modeStartTime = now;
        s.needsStartTime = false;
      }

      let targetX = PERCH_X;
      let targetY = PERCH_Y;
      let targetAngle = REST_TILT_DEG;
      let targetBreezeAmp = 0.45;
      let breezeFreq = 3.6;

      if (s.mode === 'arriving') {
        const duration = 2.4;
        const rawT = Math.min((now - s.modeStartTime) / (duration * 1000), 1);
        const eased = easeOutQuart(rawT);

        const dist = eased * arrivalLen;
        const pt = arrivalEl.getPointAtLength(dist);
        const ahead = arrivalEl.getPointAtLength(Math.min(dist + 4, arrivalLen));
        const dx = ahead.x - pt.x;
        const dy = ahead.y - pt.y;

        targetX = pt.x;
        targetY = pt.y;

        if (Math.hypot(dx, dy) > 0.05) {
          // Align kite nose gently along the flight tangent (+90° since kite nose points up)
          const tangentDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 68;
          const settleBlend = rawT > 0.72 ? (rawT - 0.72) / 0.28 : 0;
          targetAngle = tangentDeg * (1 - settleBlend) + REST_TILT_DEG * settleBlend;
        }

        targetBreezeAmp = rawT < 0.75 ? 1.15 : 0.45 + 0.7 * ((1 - rawT) / 0.25);
        breezeFreq = 7.5;

        trailEl.style.strokeDashoffset = `${Math.max(0, arrivalLen * (1 - eased))}`;

        if (rawT >= 1) {
          s.mode = 'resting';
          s.modeStartTime = now;
        }
      } else if (s.mode === 'soaring') {
        const duration = 1.9;
        const rawT = Math.min((now - s.modeStartTime) / (duration * 1000), 1);
        const eased = easeInOutCubic(rawT);

        const dist = eased * soarLen;
        const pt = soarEl.getPointAtLength(dist);
        const ahead = soarEl.getPointAtLength(Math.min(dist + 4, soarLen));
        const dx = ahead.x - pt.x;
        const dy = ahead.y - pt.y;

        targetX = pt.x;
        targetY = pt.y;

        if (Math.hypot(dx, dy) > 0.05) {
          const tangentDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 68;
          const settleBlend = rawT > 0.82 ? (rawT - 0.82) / 0.18 : 0;
          targetAngle = tangentDeg * (1 - settleBlend) + REST_TILT_DEG * settleBlend;
        }

        targetBreezeAmp = 1.3;
        breezeFreq = 9.2;

        if (rawT >= 1) {
          s.mode = 'resting';
          s.modeStartTime = now;
        }
      } else {
        // Gentle floating kite sway in the breeze + playful cursor tug on hover
        const idleSec = (now - s.modeStartTime) / 1000;
        const floatY = Math.sin(idleSec * 1.8) * 3.0;
        const floatX = Math.cos(idleSec * 1.15) * 2.2;
        const hoverLift = s.hovered ? -4.0 : 0;

        targetX = PERCH_X + floatX + (s.hovered ? s.pointerDx * 5.5 : 0);
        targetY = PERCH_Y + floatY + hoverLift + (s.hovered ? s.pointerDy * 3.5 : 0);
        targetAngle =
          REST_TILT_DEG +
          Math.sin(idleSec * 1.45) * 5.5 +
          (s.hovered ? s.pointerDx * 8 - 4 : 0);
        targetBreezeAmp = s.hovered ? 0.95 : 0.45;
        breezeFreq = s.hovered ? 6.8 : 3.4;
      }

      const posSmooth = 1 - Math.exp(-14 * dt);
      const rotSmooth = 1 - Math.exp(-10 * dt);
      const ampSmooth = 1 - Math.exp(-6 * dt);

      s.x += (targetX - s.x) * posSmooth;
      s.y += (targetY - s.y) * posSmooth;
      s.angle = lerpAngleDeg(s.angle, targetAngle, rotSmooth);
      s.breezeAmp += (targetBreezeAmp - s.breezeAmp) * ampSmooth;
      s.breezePhase += dt * breezeFreq;

      if (kiteGroupRef.current) {
        kiteGroupRef.current.setAttribute(
          'transform',
          `translate(${s.x.toFixed(2)}, ${s.y.toFixed(2)}) rotate(${s.angle.toFixed(2)})`
        );
      }

      // Gentle fluttering triangular tail fin + wavy ribbon bow
      const finSway = Math.sin(s.breezePhase) * 9 * s.breezeAmp;
      const ribbonSway = Math.sin(s.breezePhase - 0.7) * 14 * s.breezeAmp;

      if (tailFinRef.current) {
        tailFinRef.current.setAttribute('transform', `rotate(${finSway.toFixed(2)}, 0, 15)`);
      }
      if (ribbonRef.current) {
        ribbonRef.current.setAttribute('transform', `rotate(${ribbonSway.toFixed(2)}, 0, 23)`);
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const triggerSoarFlight = () => {
    const s = animState.current;
    if (s.mode === 'soaring') return;

    s.mode = 'soaring';
    s.needsStartTime = true;
    setTipIndex((prev) => (prev + 1) % KITE_TIPS.length);
    setShowBubble(true);

    window.setTimeout(() => {
      if (!animState.current.hovered) {
        setShowBubble(false);
      }
    }, 4200);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    animState.current.pointerDx = Math.max(-1, Math.min(1, nx));
    animState.current.pointerDy = Math.max(-1, Math.min(1, ny));
  };

  return (
    <div
      className="relative inline-flex items-center select-none"
      onMouseEnter={() => {
        animState.current.hovered = true;
        setShowBubble(true);
      }}
      onMouseLeave={() => {
        animState.current.hovered = false;
        animState.current.pointerDx = 0;
        animState.current.pointerDy = 0;
        window.setTimeout(() => {
          if (!animState.current.hovered && animState.current.mode === 'resting') {
            setShowBubble(false);
          }
        }, 450);
      }}
      onMouseMove={handleMouseMove}
    >
      {/* Gentle Floating Speech Pill */}
      <div
        className={`absolute -top-8 right-1 whitespace-nowrap transition-all duration-300 ease-out z-20 ${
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
              triggerSoarFlight();
            }
          }}
          className="bg-[#000000] text-white text-[11px] font-semibold px-3 py-1.5 rounded-full shadow-lg border border-amber-400/40 hover:border-amber-400 transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
          <span>{KITE_TIPS[tipIndex]}</span>
        </button>
      </div>

      {/* Interactive Kite Canvas */}
      <button
        type="button"
        onClick={triggerSoarFlight}
        aria-label="Interactive Yellow Learning Golden Kite — click to watch it soar"
        title="Click to fly the kite!"
        className="relative flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-2xl cursor-pointer"
      >
        <svg
          viewBox="0 0 252 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[185px] sm:w-[228px] h-auto overflow-visible"
        >
          <defs>
            <linearGradient id="yl-kite-left" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#F5B800" />
            </linearGradient>
            <linearGradient id="yl-kite-right" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
            <mask id="yl-trail-reveal-mask">
              <path
                ref={trailPathRef}
                d={ARRIVAL_PATH}
                stroke="#FFFFFF"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            </mask>
          </defs>

          {/* Invisible mathematical reference paths for 60fps getPointAtLength() */}
          <path ref={arrivalPathRef} d={ARRIVAL_PATH} fill="none" stroke="none" />
          <path ref={soarPathRef} d={SOAR_LOOP_PATH} fill="none" stroke="none" />

          {/* Crisp dotted breeze / kite-string trail revealed smoothly behind the kite */}
          <path
            d={ARRIVAL_PATH}
            stroke="#525252"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeDasharray="4.5 5.5"
            opacity="0.62"
            mask="url(#yl-trail-reveal-mask)"
          />

          {/* Classic Indian Diamond Kite + Triangular Paper Tail (centered at 0,0) */}
          <g ref={kiteGroupRef} transform={`translate(${PERCH_X}, ${PERCH_Y}) rotate(${REST_TILT_DEG})`}>
            {/* Triangular Tail Fin (Tukkal) */}
            <g ref={tailFinRef}>
              <polygon
                points="0,15 -7.5,24.5 7.5,24.5"
                fill="#000000"
                stroke="#000000"
                strokeWidth="1"
                strokeLinejoin="round"
              />
              <polygon points="0,16.5 -4.2,23 4.2,23" fill="#F5B800" />

              {/* Flowing Breezy Tail Ribbon with Tiny Bows */}
              <g ref={ribbonRef}>
                <path
                  d="M 0 24.5 C -3 29.5, 4 33, 0.5 39"
                  stroke="#000000"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Ribbon Bow 1 */}
                <polygon points="-4,30 0,31.2 -3.5,33" fill="#F5B800" />
                <polygon points="4,30 0,31.2 3.5,33" fill="#F5B800" />
                {/* Ribbon Bow 2 */}
                <polygon points="-2.5,35.5 0.5,36.8 -2,38.2" fill="#000000" />
                <polygon points="3.5,35.5 0.5,36.8 3,38.2" fill="#000000" />
              </g>
            </g>

            {/* Diamond Kite Body — Left & Right Facets */}
            <polygon points="0,-19 -15,-1 0,16" fill="url(#yl-kite-left)" />
            <polygon points="0,-19 15,-1 0,16" fill="url(#yl-kite-right)" />

            {/* Crisp Pure Black Outer Border */}
            <polygon
              points="0,-19 15,-1 0,16 -15,-1"
              fill="none"
              stroke="#000000"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />

            {/* Traditional Curved Cross-Spar & Center Spine */}
            <line x1="0" y1="-18.5" x2="0" y2="15.5" stroke="#000000" strokeWidth="1.2" opacity="0.85" />
            <path
              d="M -14.5 -1 Q 0 -7.5 14.5 -1"
              stroke="#000000"
              strokeWidth="1.2"
              fill="none"
              opacity="0.85"
            />

            {/* Center Spar Knot Dot */}
            <circle cx="0" cy="-4.2" r="1.9" fill="#000000" />
            <circle cx="0" cy="-4.2" r="0.8" fill="#FEF08A" />
          </g>
        </svg>
      </button>
    </div>
  );
};
