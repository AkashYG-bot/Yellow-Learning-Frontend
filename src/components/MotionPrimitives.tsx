import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Calm, soothing scroll-triggered fade-up wrapper using IntersectionObserver.
 * Respects prefers-reduced-motion via CSS.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delayMs = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible ? 'true' : 'false'}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`reveal-base ${className}`}
    >
      {children}
    </div>
  );
};

interface AnimatedStatProps {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  durationMs?: number;
  delayMs?: number;
}

/**
 * Smooth ease-out counter starting from 0 and counting up when scrolled into view.
 */
export const AnimatedStat: React.FC<AnimatedStatProps> = ({
  target,
  prefix = '',
  suffix = '',
  decimals = 0,
  durationMs = 1900,
  delayMs = 0,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const formatVal = (val: number) =>
    `${prefix}${val.toLocaleString('en-IN', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${suffix}`;

  const [display, setDisplay] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return formatVal(target);
    }
    return formatVal(0);
  });
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setDisplay(formatVal(target));
      return;
    }

    let rafId = 0;
    let delayTimer = 0;
    let completed = false;

    const startCountUp = () => {
      delayTimer = window.setTimeout(() => {
        let start: number | null = null;

        const tick = (now: number) => {
          if (start === null) start = now;
          const elapsed = Math.max(0, now - start);
          const progress = Math.min(elapsed / durationMs, 1);
          // Silky ease-out quartic curve so the climb is unmistakably visible and smooth
          const eased = 1 - Math.pow(1 - progress, 4);
          const current = target * eased;

          setDisplay(formatVal(progress < 1 ? current : target));

          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            completed = true;
          }
        };

        rafId = requestAnimationFrame(tick);
      }, delayMs);
    };

    const triggerOnce = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;
      startCountUp();
    };

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      triggerOnce();
      return () => {
        window.clearTimeout(delayTimer);
        cancelAnimationFrame(rafId);
        if (!completed) {
          hasAnimated.current = false;
        }
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.unobserve(el);
          triggerOnce();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(delayTimer);
      cancelAnimationFrame(rafId);
      if (!completed) {
        hasAnimated.current = false;
      }
    };
  }, [target, prefix, suffix, decimals, durationMs, delayMs]);

  return (
    <span ref={ref} className="inline-block tabular-nums">
      {display}
    </span>
  );
};

/**
 * Ultra-fine warm amber scroll progress hairline pinned to the navbar bottom.
 */
export const ScrollProgressBar: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(Math.max((scrollTop / docHeight) * 100, 0), 100));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="h-[2.5px] w-full bg-transparent overflow-hidden pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-[#FACC15] via-[#F5B800] to-[#D97706] transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};
