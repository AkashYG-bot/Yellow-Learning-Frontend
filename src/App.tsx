import React, { useState } from 'react';
import { Navbar, ModalType } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CoursesSection } from './components/CoursesSection';
import { AgencyModelAndCurriculum } from './components/AgencyModelAndCurriculum';
import { SocialProofSections } from './components/SocialProofSections';
import { FooterAndModals } from './components/FooterAndModals';
import { CourseId } from './data/instituteData';
import { InstituteDataProvider } from './context/InstituteDataContext';

export default function App() {
  const [selectedCourseId, setSelectedCourseId] = useState<CourseId>('digital-marketing');
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [modalCourse, setModalCourse] = useState<CourseId>('digital-marketing');

  const handleOpenModal = (type: ModalType, preselected?: CourseId) => {
    if (preselected) {
      setModalCourse(preselected);
    }
    setActiveModal(type);
  };

  const handleSelectCourseCurriculum = (courseId: CourseId) => {
    setSelectedCourseId(courseId);
    const el = document.getElementById('curriculum');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <InstituteDataProvider>
      <div className="min-h-screen flex flex-col bg-white text-black overflow-x-clip">
        {/* Kraftshala-Inspired Sticky Header + Top Announcement Bar + Mega Menu */}
        <Navbar
          onOpenModal={handleOpenModal}
          onSelectCourseCurriculum={handleSelectCourseCurriculum}
        />

        {/* Digital Scholar-Inspired Full Institute Body Architecture */}
        <main className="flex-1">
          <HeroSection onOpenModal={handleOpenModal} />
          <CoursesSection
            onOpenModal={handleOpenModal}
            onExploreSyllabus={handleSelectCourseCurriculum}
          />
          <AgencyModelAndCurriculum
            selectedCourseId={selectedCourseId}
            onSelectCourseId={setSelectedCourseId}
            onOpenModal={handleOpenModal}
          />
          <SocialProofSections onOpenModal={handleOpenModal} />
        </main>

        <FooterAndModals
          activeModal={activeModal}
          preselectedCourse={modalCourse}
          onOpenModal={handleOpenModal}
          onCloseModal={() => setActiveModal(null)}
          onSelectCourseCurriculum={handleSelectCourseCurriculum}
        />
      </div>
    </InstituteDataProvider>
  );
}
