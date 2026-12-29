import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Navbar, ModalType } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import {
  CoursesSectionSkeleton,
  CurriculumSectionSkeleton,
  FooterSectionSkeleton,
  LazySection,
  SocialProofSectionSkeleton,
} from './components/SkeletonPrimitives';
import { CourseId } from './data/instituteData';
import { InstituteDataProvider } from './context/InstituteDataContext';

// Code-split below-the-fold sections into separate lazy Vite chunks for fast initial load
const loadCoursesSection = () =>
  import('./components/CoursesSection').then((m) => ({ default: m.CoursesSection }));
const loadCurriculumSection = () =>
  import('./components/AgencyModelAndCurriculum').then((m) => ({
    default: m.AgencyModelAndCurriculum,
  }));
const loadSocialProofSection = () =>
  import('./components/SocialProofSections').then((m) => ({
    default: m.SocialProofSections,
  }));
const loadFooterAndModals = () =>
  import('./components/FooterAndModals').then((m) => ({
    default: m.FooterAndModals,
  }));

const CoursesSection = lazy(loadCoursesSection);
const AgencyModelAndCurriculum = lazy(loadCurriculumSection);
const SocialProofSections = lazy(loadSocialProofSection);
const FooterAndModals = lazy(loadFooterAndModals);

export default function App() {
  const [selectedCourseId, setSelectedCourseId] = useState<CourseId>('digital-marketing');
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [modalCourse, setModalCourse] = useState<CourseId>('digital-marketing');
  const [forceMountAll, setForceMountAll] = useState(false);

  // Warm lazy chunks quietly during browser idle time after initial Hero paint
  useEffect(() => {
    const prefetch = () => {
      loadCoursesSection();
      loadCurriculumSection();
      loadSocialProofSection();
      loadFooterAndModals();
    };
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(prefetch, { timeout: 2500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(prefetch, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  // Force-mount lazy sections if user navigates via hash anchor (#placements, #curriculum, #mentors, #faq)
  useEffect(() => {
    const handleHashJump = () => {
      const hash = window.location.hash;
      if (hash && hash !== '#top') {
        setForceMountAll(true);
        const targetId = hash.slice(1);
        window.setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    };
    handleHashJump();
    window.addEventListener('hashchange', handleHashJump);
    return () => window.removeEventListener('hashchange', handleHashJump);
  }, []);

  const handleOpenModal = (type: ModalType, preselected?: CourseId) => {
    if (preselected) {
      setModalCourse(preselected);
    }
    setActiveModal(type);
  };

  const handleSelectCourseCurriculum = (courseId: CourseId) => {
    setSelectedCourseId(courseId);
    setForceMountAll(true);
    window.setTimeout(() => {
      const el = document.getElementById('curriculum');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  return (
    <InstituteDataProvider>
      <div className="min-h-screen flex flex-col bg-white text-black overflow-x-clip">
        {/* Eagerly loaded above-the-fold Header + Hero for instant FCP/LCP */}
        <Navbar
          onOpenModal={handleOpenModal}
          onSelectCourseCurriculum={handleSelectCourseCurriculum}
        />

        <main className="flex-1">
          <HeroSection onOpenModal={handleOpenModal} />

          <LazySection
            id="courses"
            forceMount={forceMountAll}
            fallback={<CoursesSectionSkeleton />}
          >
            <Suspense fallback={<CoursesSectionSkeleton />}>
              <CoursesSection
                onOpenModal={handleOpenModal}
                onExploreSyllabus={handleSelectCourseCurriculum}
              />
            </Suspense>
          </LazySection>

          <LazySection
            id="curriculum"
            forceMount={forceMountAll}
            fallback={<CurriculumSectionSkeleton />}
          >
            <Suspense fallback={<CurriculumSectionSkeleton />}>
              <AgencyModelAndCurriculum
                selectedCourseId={selectedCourseId}
                onSelectCourseId={setSelectedCourseId}
                onOpenModal={handleOpenModal}
              />
            </Suspense>
          </LazySection>

          <LazySection
            id="placements"
            forceMount={forceMountAll}
            fallback={<SocialProofSectionSkeleton />}
          >
            <Suspense fallback={<SocialProofSectionSkeleton />}>
              <SocialProofSections onOpenModal={handleOpenModal} />
            </Suspense>
          </LazySection>
        </main>

        {/* Footer & Modals mount immediately if any modal is opened, or lazily on scroll */}
        <LazySection
          forceMount={forceMountAll || activeModal !== null}
          fallback={<FooterSectionSkeleton />}
        >
          <Suspense fallback={<FooterSectionSkeleton />}>
            <FooterAndModals
              activeModal={activeModal}
              preselectedCourse={modalCourse}
              onOpenModal={handleOpenModal}
              onCloseModal={() => setActiveModal(null)}
              onSelectCourseCurriculum={handleSelectCourseCurriculum}
            />
          </Suspense>
        </LazySection>
      </div>
    </InstituteDataProvider>
  );
}
