import React, { useEffect, useRef, useState } from 'react';

const BIRD_TIPS = [
  'Welcome to Yellow Learning!',
  'New cohorts start 12 Jan 2027',
  '4 dedicated career tracks ready',
  'Free live demo every weekend',
  'Click me anytime to soar again',
];

// Graceful sweeping arrival curve ending smoothly at perch (208, 44)
const ARRIVAL_PATH =
  'M -24 80 C 28 84, 72 20, 122 30 C 156 36, 174 58, 208 44';

// True continuous 360° graceful loop-de-loop starting & ending smoothly at perch (208, 44)
const SOAR_LOOP_PATH =
  'M 208 44 C 242 40, 246 8, 204 8 C 166 8, 152 46, 182 68 C 202 82, 224 66, 208 44';

const PERCH_X = 208;
const PERCH_Y = 44;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

function lerpAngleDeg(current: number, target: number, factor: number): number {
  let diff = ((target - current + 540) % 360) - 180;
  return current + diff * factor;
}

interface OrigamiBirdProps {
  onTipClick?: () => void;
}

/**
 * Silky 60fps Golden Swallow Mascot
 * Driven by true SVGPathElement.getPointAtLength() + damped wingbeat physics
 * inside requestAnimationFrame for completely fluid, zero-snap motion.
 */
export const OrigamiBird: React.FC<OrigamiBirdProps> = ({ onTipClick }) => {
  const arrivalPathRef = useRef<SVGPathElement>(null);
  const soarPathRef = useRef<SVGPathElement>(null);
  const trailPathRef = useRef<SVGPathElement>(null);
  const birdGroupRef = useRef<SVGGElement>(null);
  const frontWingRef = useRef<SVGGElement>(null);
  const backWingRef = useRef<SVGGElement>(null);
  const tailRef = useRef<SVGGElement>(null);

  const [tipIndex, setTipIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);

  // Mutable animation state (keeps 60-120fps loop completely outside React re-renders)
  const animState = useRef({
    mode: 'arriving' as 'arriving' | 'resting' | 'soaring',
    modeStartTime: 0,
    x: -24,
    y: 80,
    angle: -14,
    wingPhase: 0,
    wingAmp: 1,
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

    // Initialize crisp dashed trail mask
    trailEl.style.strokeDasharray = `${arrivalLen}`;

    if (reducedMotion) {
      animState.current.mode = 'resting';
      animState.current.x = PERCH_X;
      animState.current.y = PERCH_Y;
      animState.current.angle = 0;
      animState.current.wingAmp = 0;
      trailEl.style.strokeDashoffset = '0';
      if (birdGroupRef.current) {
        birdGroupRef.current.setAttribute(
          'transform',
          `translate(${PERCH_X}, ${PERCH_Y}) rotate(0)`
        );
      }
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    animState.current.modeStartTime = lastTime;

    const frame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const s = animState.current;

      let targetX = PERCH_X;
      let targetY = PERCH_Y;
      let targetAngle = 0;
      let targetWingAmp = 0;
      let wingFreq = 9.5;

      if (s.mode === 'arriving') {
        const duration = 2.5; // Silky, calm sweeping entry glide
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
          const rawDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
          // Blend gently to level 0° during the final 22% landing glide
          const landBlend = rawT > 0.78 ? (rawT - 0.78) / 0.22 : 0;
          targetAngle = rawDeg * (1 - landBlend);
        }

        // Smooth wingbeats tapering gently into a serene coasting landing
        targetWingAmp = rawT < 0.7 ? 1.0 : Math.max(0, (1 - rawT) / 0.3);
        wingFreq = 9.8;

        // Paint the dotted trail right behind the bird's tail
        trailEl.style.strokeDashoffset = `${Math.max(0, arrivalLen * (1 - eased))}`;

        if (rawT >= 1) {
          s.mode = 'resting';
          s.modeStartTime = now;
        }
      } else if (s.mode === 'soaring') {
        const duration = 1.95;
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
          const rawDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
          const landBlend = rawT > 0.84 ? (rawT - 0.84) / 0.16 : 0;
          targetAngle = rawDeg * (1 - landBlend);
        }

        // Fluid takeoff -> gliding apex -> gentle settle
        targetWingAmp =
          rawT < 0.14
            ? rawT / 0.14
            : rawT > 0.76
              ? Math.max(0, (1 - rawT) / 0.24)
              : 1.0;
        wingFreq = 11.4;

        if (rawT >= 1) {
          s.mode = 'resting';
          s.modeStartTime = now;
        }
      } else {
        // Serene perched idle state: gentle breathing bob + subtle cursor curiosity
        const idleSec = (now - s.modeStartTime) / 1000;
        const breathY = Math.sin(idleSec * 1.65) * 2.2;
        const hoverLift = s.hovered ? -3.2 : 0;

        targetX = PERCH_X + (s.hovered ? s.pointerDx * 4 : 0);
        targetY = PERCH_Y + breathY + hoverLift + (s.hovered ? s.pointerDy * 2.5 : 0);
        targetAngle = Math.sin(idleSec * 1.05) * 2 + (s.hovered ? -5 + s.pointerDy * 4 : 0);
        targetWingAmp = s.hovered ? 0.34 : 0.04;
        wingFreq = s.hovered ? 8.2 : 2.0;
      }

      // Frame-rate independent exponential smoothing for pure liquid 60-120fps motion
      const posSmooth = 1 - Math.exp(-16 * dt);
      const rotSmooth = 1 - Math.exp(-12 * dt);
      const ampSmooth = 1 - Math.exp(-7 * dt);

      s.x += (targetX - s.x) * posSmooth;
      s.y += (targetY - s.y) * posSmooth;
      s.angle = lerpAngleDeg(s.angle, targetAngle, rotSmooth);
      s.wingAmp += (targetWingAmp - s.wingAmp) * ampSmooth;
      s.wingPhase += dt * wingFreq;

      // Apply transforms directly to SVG nodes (zero React re-render overhead)
      if (birdGroupRef.current) {
        birdGroupRef.current.setAttribute(
          'transform',
          `translate(${s.x.toFixed(2)}, ${s.y.toFixed(2)}) rotate(${s.angle.toFixed(2)})`
        );
      }

      // Natural two-wing phase-offset sine beat + resting wing fold
      const restFold = (1 - Math.min(1, s.wingAmp * 1.4)) * 18;
      const frontAngle = Math.sin(s.wingPhase) * 34 * s.wingAmp + restFold;
      const backAngle = Math.sin(s.wingPhase - 0.55) * 28 * s.wingAmp + restFold * 0.7;
      const tailSway = Math.sin(s.wingPhase * 0.5) * (3 + 4 * s.wingAmp);

      if (frontWingRef.current) {
        frontWingRef.current.setAttribute('transform', `rotate(${frontAngle.toFixed(2)}, -2, 0)`);
      }
      if (backWingRef.current) {
        backWingRef.current.setAttribute('transform', `rotate(${backAngle.toFixed(2)}, 2, -2)`);
      }
      if (tailRef.current) {
        tailRef.current.setAttribute('transform', `rotate(${tailSway.toFixed(2)}, -10, 3)`);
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
    s.modeStartTime = performance.now();
    setTipIndex((prev) => (prev + 1) % BIRD_TIPS.length);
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
          className="bg-[#0B1221] text-white text-[11px] font-semibold px-3 py-1.5 rounded-full shadow-lg border border-amber-400/40 hover:border-amber-400 transition-colors cursor-pointer flex items-center gap-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
          <span>{BIRD_TIPS[tipIndex]}</span>
        </button>
      </div>

      {/* Interactive Bird Canvas */}
      <button
        type="button"
        onClick={triggerSoarFlight}
        aria-label="Interactive Yellow Learning Golden Swallow — click to watch it soar"
        title="Click to watch me fly!"
        className="relative flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-2xl cursor-pointer"
      >
        <svg
          viewBox="0 0 252 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[185px] sm:w-[228px] h-auto overflow-visible"
        >
          <defs>
            {/* Warm painterly golden swallow gradients */}
            <linearGradient id="yl-bird-body" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="52%" stopColor="#F5B800" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
            <linearGradient id="yl-bird-wing-front" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="48%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
            <linearGradient id="yl-bird-wing-back" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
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

          {/* Crisp dotted flight trail revealed smoothly pixel-by-pixel behind the bird */}
          <path
            d={ARRIVAL_PATH}
            stroke="#64748B"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeDasharray="4.5 5.5"
            opacity="0.68"
            mask="url(#yl-trail-reveal-mask)"
          />

          {/* Graceful Organic Golden Swallow (centered locally at 0,0 for smooth banking) */}
          <g ref={birdGroupRef} transform={`translate(${PERCH_X}, ${PERCH_Y})`}>
            {/* Far / Back Curved Wing */}
            <g ref={backWingRef}>
              <path
                d="M 1 -2 C -4 -17, -19 -24, -27 -18 C -20 -11, -12 -5, -4 -1 Z"
                fill="url(#yl-bird-wing-back)"
              />
            </g>

            {/* Forked Swallow Tail */}
            <g ref={tailRef}>
              <path
                d="M -9 2 C -17 4, -24 9, -27 12 C -21 10, -15 8, -11 6 C -16 10, -20 14, -22 17 C -16 14, -10 9, -6 5 Z"
                fill="#D97706"
              />
            </g>

            {/* Sleek Curved Swallow Body */}
            <path
              d="M -12 3 C -8 -5, 4 -8, 13 -5 C 17 -4, 20 -1, 20 2 C 18 6, 12 8, 4 9 C -4 9, -9 7, -12 3 Z"
              fill="url(#yl-bird-body)"
            />

            {/* Soft Warm Cream Chest Highlight */}
            <path
              d="M 2 7.5 C 8 8, 15 6.5, 18 2.5 C 14 4.2, 8 4.8, 1 4.5 Z"
              fill="#FFFBEB"
              opacity="0.85"
            />

            {/* Refined Pointed Beak */}
            <path d="M 19 -1.5 L 26 -0.2 L 19.5 2.4 Z" fill="#0B1221" />

            {/* Expressive Eye + Tiny Catchlight */}
            <circle cx="15.2" cy="-1.6" r="1.65" fill="#0B1221" />
            <circle cx="15.8" cy="-2.1" r="0.55" fill="#FFFFFF" />

            {/* Near / Front Swept Curved Wing */}
            <g ref={frontWingRef}>
              <path
                d="M 4 0 C -3 -16, -20 -25, -31 -19 C -24 -9, -15 -2, -6 2 C -2 3.5, 2 2.5, 4 0 Z"
                fill="url(#yl-bird-wing-front)"
              />
              {/* Soft subtle feather contour accent */}
              <path
                d="M -2 -3 C -10 -12, -19 -16, -26 -16"
                stroke="#FFFBEB"
                strokeWidth="1"
                strokeLinecap="round"
                opacity="0.65"
              />
            </g>
          </g>
        </svg>
      </button>
    </div>
  );
};
