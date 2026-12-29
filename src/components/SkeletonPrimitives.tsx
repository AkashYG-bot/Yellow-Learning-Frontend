import React, { useEffect, useRef, useState } from 'react';

interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  wrapperClassName?: string;
  priority?: boolean;
  dark?: boolean;
}

/**
 * Progressive image with skeletal shimmer placeholder and smooth fade-in.
 * Uses native lazy loading + async decoding for below-the-fold media.
 */
export const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  priority = false,
  dark = false,
  ...rest
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${dark ? 'skeleton-shimmer-dark' : 'skeleton-shimmer'}`}
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`${className} transition-opacity duration-500 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...rest}
      />
    </div>
  );
};

interface LazySectionProps {
  id?: string;
  forceMount?: boolean;
  rootMargin?: string;
  fallback: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Defers mounting heavy code-split sections until near the viewport (or force-mounted
 * via navigation jump), displaying a layout-matched skeleton to eliminate CLS.
 */
export const LazySection: React.FC<LazySectionProps> = ({
  id,
  forceMount = false,
  rootMargin = '380px 0px',
  fallback,
  children,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [shouldMount, setShouldMount] = useState(forceMount);

  useEffect(() => {
    if (forceMount) {
      setShouldMount(true);
    }
  }, [forceMount]);

  useEffect(() => {
    if (shouldMount) return;
    const el = hostRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldMount, rootMargin]);

  return (
    <div ref={hostRef} id={!shouldMount ? id : undefined}>
      {shouldMount ? children : fallback}
    </div>
  );
};

/* ==================== LAYOUT-MATCHED SKELETON LOADERS ==================== */

export const CoursesSectionSkeleton: React.FC = () => (
  <section className="py-16 lg:py-24 bg-white" aria-busy="true" aria-label="Loading courses">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto text-center space-y-3">
        <div className="h-6 w-44 rounded-full skeleton-shimmer mx-auto" />
        <div className="h-10 w-3/4 rounded-xl skeleton-shimmer mx-auto" />
        <div className="h-4 w-5/6 rounded-lg skeleton-shimmer mx-auto" />
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-2.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-9 w-28 rounded-full skeleton-shimmer" />
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-200 bg-white overflow-hidden p-6 sm:p-7 space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                <div className="w-11 h-11 rounded-xl skeleton-shimmer shrink-0" />
                <div className="space-y-2 flex-1">
                  <div className="h-4 w-24 rounded-full skeleton-shimmer" />
                  <div className="h-6 w-4/5 rounded-lg skeleton-shimmer" />
                </div>
              </div>
              <div className="hidden sm:block w-36 h-24 rounded-xl skeleton-shimmer shrink-0" />
            </div>
            <div className="space-y-2">
              <div className="h-3.5 w-full rounded skeleton-shimmer" />
              <div className="h-3.5 w-5/6 rounded skeleton-shimmer" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((c) => (
                <div key={c} className="h-12 rounded-lg skeleton-shimmer" />
              ))}
            </div>
            <div className="space-y-2.5 pt-2">
              {[1, 2, 3].map((h) => (
                <div key={h} className="h-4 w-11/12 rounded skeleton-shimmer" />
              ))}
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="h-7 w-24 rounded-lg skeleton-shimmer" />
                <div className="h-3 w-40 rounded skeleton-shimmer" />
              </div>
              <div className="flex gap-2">
                <div className="h-10 w-24 rounded-xl skeleton-shimmer" />
                <div className="h-10 w-28 rounded-xl skeleton-shimmer" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const CurriculumSectionSkeleton: React.FC = () => (
  <div aria-busy="true" aria-label="Loading agency model and curriculum">
    <section className="py-14 lg:py-22 bg-[#000000]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-4">
          <div className="h-6 w-44 rounded-full skeleton-shimmer-dark" />
          <div className="h-10 w-full rounded-xl skeleton-shimmer-dark" />
          <div className="h-4 w-5/6 rounded skeleton-shimmer-dark" />
          <div className="aspect-[16/10] w-full rounded-2xl skeleton-shimmer-dark" />
        </div>
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-44 rounded-2xl border border-neutral-800 p-6 space-y-3"
            >
              <div className="w-10 h-10 rounded-xl skeleton-shimmer-dark" />
              <div className="h-5 w-2/3 rounded skeleton-shimmer-dark" />
              <div className="h-3.5 w-full rounded skeleton-shimmer-dark" />
              <div className="h-3.5 w-4/5 rounded skeleton-shimmer-dark" />
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 lg:py-24 bg-[#FFFDF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-20 rounded-2xl border border-slate-200 bg-white p-5 flex items-center gap-4">
              <div className="w-9 h-9 rounded-xl skeleton-shimmer shrink-0" />
              <div className="space-y-2 flex-1">
                <div className="h-4 w-2/3 rounded skeleton-shimmer" />
                <div className="h-3 w-24 rounded skeleton-shimmer" />
              </div>
            </div>
          ))}
        </div>
        <div className="lg:col-span-4">
          <div className="h-80 rounded-2xl bg-[#000000] p-6 space-y-4">
            <div className="h-5 w-28 rounded-full skeleton-shimmer-dark" />
            <div className="h-7 w-5/6 rounded-lg skeleton-shimmer-dark" />
            <div className="h-24 w-full rounded-xl skeleton-shimmer-dark" />
            <div className="h-11 w-full rounded-xl skeleton-shimmer-dark" />
          </div>
        </div>
      </div>
    </section>
  </div>
);

export const SocialProofSectionSkeleton: React.FC = () => (
  <div aria-busy="true" aria-label="Loading placements, mentors, and FAQs">
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 rounded-2xl border border-amber-100 bg-[#FFFDF4] p-5 space-y-2">
              <div className="h-7 w-24 rounded-lg skeleton-shimmer mx-auto" />
              <div className="h-3.5 w-32 rounded skeleton-shimmer mx-auto" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-52 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full skeleton-shimmer" />
                <div className="space-y-1.5 flex-1">
                  <div className="h-4 w-36 rounded skeleton-shimmer" />
                  <div className="h-3 w-24 rounded skeleton-shimmer" />
                </div>
              </div>
              <div className="h-10 w-full rounded-xl skeleton-shimmer" />
              <div className="h-4 w-5/6 rounded skeleton-shimmer" />
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-14 bg-[#000000]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-2xl border border-neutral-800 overflow-hidden">
            <div className="aspect-square w-full skeleton-shimmer-dark" />
            <div className="p-5 space-y-2">
              <div className="h-5 w-32 rounded skeleton-shimmer-dark" />
              <div className="h-3.5 w-40 rounded skeleton-shimmer-dark" />
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export const FooterSectionSkeleton: React.FC = () => (
  <div className="bg-white pt-6 pb-16" aria-busy="true" aria-label="Loading footer">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="h-44 rounded-3xl bg-[#000000] p-10 flex items-center justify-between gap-6">
        <div className="space-y-3 flex-1 max-w-xl">
          <div className="h-4 w-36 rounded-full skeleton-shimmer-dark" />
          <div className="h-9 w-full rounded-xl skeleton-shimmer-dark" />
          <div className="h-4 w-3/4 rounded skeleton-shimmer-dark" />
        </div>
        <div className="hidden lg:flex gap-3">
          <div className="h-12 w-32 rounded-xl skeleton-shimmer-dark" />
          <div className="h-12 w-36 rounded-xl skeleton-shimmer-dark" />
        </div>
      </div>
    </div>
  </div>
);
