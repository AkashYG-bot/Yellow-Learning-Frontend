import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  Megaphone,
  Cpu,
  Palette,
  Film,
  Sparkles,
  BookOpen,
  Briefcase,
  PlayCircle,
  Award,
  PhoneCall,
  User,
} from 'lucide-react';
import { COURSES, CourseId } from '../data/instituteData';

export type ModalType = 'apply' | 'brochure' | 'demo' | 'hire' | 'login' | null;

interface NavbarProps {
  onOpenModal: (type: ModalType, preselectedCourse?: CourseId) => void;
  onSelectCourseCurriculum: (courseId: CourseId) => void;
}

const courseIconMap: Record<CourseId, React.ReactNode> = {
  'digital-marketing': <Megaphone className="w-5 h-5 text-amber-600" />,
  'ai-tools': <Cpu className="w-5 h-5 text-amber-600" />,
  'graphic-designing': <Palette className="w-5 h-5 text-amber-600" />,
  'video-editing': <Film className="w-5 h-5 text-amber-600" />,
};

export const Navbar: React.FC<NavbarProps> = ({
  onOpenModal,
  onSelectCourseCurriculum,
}) => {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  const programsRef = useRef<HTMLDivElement>(null);
  const resourcesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (programsRef.current && !programsRef.current.contains(e.target as Node)) {
        setProgramsOpen(false);
      }
      if (resourcesRef.current && !resourcesRef.current.contains(e.target as Node)) {
        setResourcesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleCourseClick = (courseId: CourseId) => {
    setProgramsOpen(false);
    setMobileMenuOpen(false);
    onSelectCourseCurriculum(courseId);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Kraftshala-style High-Contrast Top Announcement Strip */}
      {showAnnouncement && (
        <div className="bg-[#0B1221] text-white border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 mx-auto sm:mx-0">
              <span className="inline-flex items-center gap-1 bg-amber-400 text-slate-950 font-bold text-[11px] uppercase tracking-wider px-2 py-0.5 rounded-full">
                <Sparkles className="w-3 h-3" />
                Admissions Open
              </span>
              <span className="text-slate-200 font-medium">
                New Pan-India Online &amp; Classroom Cohorts starting{' '}
                <strong className="text-white">12 Jan 2027</strong> &mdash; Limited seats per agency pod.
              </span>
              <button
                type="button"
                onClick={() => onOpenModal('apply', 'digital-marketing')}
                className="inline-flex items-center gap-1 font-semibold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer underline underline-offset-4"
              >
                Apply Now
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss announcement"
              className="text-slate-400 hover:text-white p-1 rounded transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Kraftshala-style Clean Sticky Main Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className={`w-full transition-all duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200/80'
            : 'bg-white border-b border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <a
            href="#top"
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-lg"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FACC15] via-[#F5B800] to-[#D97706] flex items-center justify-center shadow-sm group-hover:scale-[1.03] transition-transform">
              <svg
                viewBox="0 0 36 36"
                className="w-6 h-6 text-[#0B1221]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M7 9L14.5 19.5V27H19.5V19.5L27 9H21.8L17 15.8L12.2 9H7Z"
                  fill="currentColor"
                />
                <rect x="22" y="23" width="7" height="4" rx="1.5" fill="currentColor" />
              </svg>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-extrabold text-lg sm:text-[19px] tracking-tight text-[#0B1221]">
                Yellow<span className="text-amber-500">Learning</span>
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 mt-0.5">
                School of Digital &amp; AI
              </span>
            </div>
          </a>

          {/* Center: Kraftshala-style Navigation Links & Mega Menu */}
          <div className="hidden lg:flex items-center gap-1">
            {/* Programs Mega-Menu Trigger */}
            <div
              ref={programsRef}
              className="relative"
              onMouseEnter={() => {
                setProgramsOpen(true);
                setResourcesOpen(false);
              }}
              onMouseLeave={() => setProgramsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setProgramsOpen((prev) => !prev)}
                aria-expanded={programsOpen}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  programsOpen
                    ? 'bg-amber-50 text-amber-700'
                    : 'text-slate-700 hover:text-[#0B1221] hover:bg-slate-50'
                }`}
              >
                Programs
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    programsOpen ? 'rotate-180 text-amber-600' : 'text-slate-400'
                  }`}
                />
              </button>

              {/* Kraftshala-style Multi-Column Mega Menu */}
              {programsOpen && (
                <div className="absolute left-0 top-full pt-2 w-[720px] z-50">
                  <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 overflow-hidden grid grid-cols-12">
                    {/* Left 8 cols: 4 Separate Courses */}
                    <div className="col-span-8 p-5">
                      <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Career-Ready Separate Tracks
                        </span>
                        <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                          Online &amp; Classroom
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {COURSES.map((course) => (
                          <button
                            key={course.id}
                            type="button"
                            onClick={() => handleCourseClick(course.id)}
                            className="w-full text-left flex items-start gap-3.5 p-3 rounded-xl hover:bg-amber-50/70 border border-transparent hover:border-amber-200 transition-all group cursor-pointer"
                          >
                            <div className="w-10 h-10 rounded-lg bg-amber-100/80 group-hover:bg-amber-200/80 flex items-center justify-center shrink-0 transition-colors">
                              {courseIconMap[course.id]}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-display font-bold text-sm text-slate-900 group-hover:text-amber-800">
                                  {course.title}
                                </span>
                                <span
                                  className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full ${
                                    course.isFlagship
                                      ? 'bg-[#0B1221] text-amber-400'
                                      : 'bg-slate-100 text-slate-600'
                                  }`}
                                >
                                  {course.badge}
                                </span>
                              </div>
                              <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                                {course.duration} &bull; {course.toolsCount} &bull; {course.fee}
                              </p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-amber-600 group-hover:translate-x-0.5 transition-all self-center shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Right 4 cols: Kraftshala-style Counseling Highlight Card */}
                    <div className="col-span-4 bg-[#0B1221] text-white p-5 flex flex-col justify-between">
                      <div>
                        <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 border border-amber-400/30 px-2.5 py-1 rounded-full mb-3">
                          Free Career Guidance
                        </span>
                        <h4 className="font-display font-bold text-base leading-snug text-white">
                          Not sure which track matches your goals?
                        </h4>
                        <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                          Speak 1-on-1 with a senior Yellow Learning mentor to map your career path, syllabus, and EMI options.
                        </p>
                      </div>
                      <div className="space-y-2.5 pt-4 border-t border-white/10 mt-4">
                        <button
                          type="button"
                          onClick={() => {
                            setProgramsOpen(false);
                            onOpenModal('apply', 'digital-marketing');
                          }}
                          className="w-full inline-flex items-center justify-center gap-1.5 bg-[#F5B800] hover:bg-amber-400 text-[#0B1221] font-bold text-xs py-2.5 px-3 rounded-lg transition-colors cursor-pointer"
                        >
                          <PhoneCall className="w-3.5 h-3.5" />
                          Book Free 1:1 Call
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setProgramsOpen(false);
                            onOpenModal('demo', 'digital-marketing');
                          }}
                          className="w-full inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/15 text-white font-semibold text-xs py-2 px-3 rounded-lg transition-colors cursor-pointer"
                        >
                          <PlayCircle className="w-3.5 h-3.5 text-amber-400" />
                          Join Free Live Demo
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <a
              href="#placements"
              className="px-3.5 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#0B1221] hover:bg-slate-50 transition-colors"
            >
              Placements
            </a>

            <a
              href="#curriculum"
              className="px-3.5 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#0B1221] hover:bg-slate-50 transition-colors"
            >
              Curriculum
            </a>

            <a
              href="#mentors"
              className="px-3.5 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#0B1221] hover:bg-slate-50 transition-colors"
            >
              Mentors
            </a>

            {/* Free Resources Dropdown (Kraftshala style) */}
            <div
              ref={resourcesRef}
              className="relative"
              onMouseEnter={() => {
                setResourcesOpen(true);
                setProgramsOpen(false);
              }}
              onMouseLeave={() => setResourcesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setResourcesOpen((prev) => !prev)}
                aria-expanded={resourcesOpen}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  resourcesOpen
                    ? 'bg-amber-50 text-amber-700'
                    : 'text-slate-700 hover:text-[#0B1221] hover:bg-slate-50'
                }`}
              >
                Free Resources
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    resourcesOpen ? 'rotate-180 text-amber-600' : 'text-slate-400'
                  }`}
                />
              </button>

              {resourcesOpen && (
                <div className="absolute left-0 top-full pt-2 w-72 z-50">
                  <div className="bg-white rounded-xl shadow-xl border border-slate-200 p-2 space-y-1">
                    <button
                      type="button"
                      onClick={() => {
                        setResourcesOpen(false);
                        onOpenModal('demo', 'digital-marketing');
                      }}
                      className="w-full text-left flex items-center gap-3 p-2.5 rounded-lg hover:bg-amber-50 transition-colors cursor-pointer"
                    >
                      <PlayCircle className="w-4 h-4 text-amber-600 shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-slate-900">Free Live Masterclass</div>
                        <div className="text-xs text-slate-500">Weekend interactive demo session</div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setResourcesOpen(false);
                        onOpenModal('brochure', 'digital-marketing');
                      }}
                      className="w-full text-left flex items-center gap-3 p-2.5 rounded-lg hover:bg-amber-50 transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4 text-amber-600 shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-slate-900">2026 Syllabus Brochures</div>
                        <div className="text-xs text-slate-500">Download full module breakdowns</div>
                      </div>
                    </button>
                    <a
                      href="#tools"
                      onClick={() => setResourcesOpen(false)}
                      className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-amber-50 transition-colors"
                    >
                      <Award className="w-4 h-4 text-amber-600 shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-slate-900">Industry Tool Stack</div>
                        <div className="text-xs text-slate-500">50+ tools across all 4 tracks</div>
                      </div>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpenModal('hire')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#0B1221] hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <Briefcase className="w-3.5 h-3.5 text-amber-600" />
              Hire From Us
            </button>
          </div>

          {/* Right: Kraftshala-style Auth + High-Contrast Primary CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('login')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#0B1221] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <User className="w-4 h-4 text-slate-500" />
              Login
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('apply', 'digital-marketing')}
              className="inline-flex items-center gap-2 bg-[#F5B800] hover:bg-[#E5A800] text-[#0B1221] font-bold text-sm px-5 py-2.5 rounded-full shadow-sm hover:shadow transition-all cursor-pointer"
            >
              Apply Now
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Hamburger Trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenModal('apply', 'digital-marketing')}
              className="bg-[#F5B800] text-[#0B1221] font-bold text-xs px-3.5 py-2 rounded-full cursor-pointer"
            >
              Apply Now
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 shadow-xl max-h-[82vh] overflow-y-auto">
            <div className="px-4 py-4 space-y-3">
              {/* Collapsible Programs */}
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileProgramsOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 font-semibold text-sm text-slate-900 cursor-pointer"
                >
                  <span>Programs (4 Separate Tracks)</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileProgramsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileProgramsOpen && (
                  <div className="divide-y divide-slate-100 bg-white">
                    {COURSES.map((course) => (
                      <button
                        key={course.id}
                        type="button"
                        onClick={() => handleCourseClick(course.id)}
                        className="w-full text-left px-4 py-3 flex items-center gap-3 hover:bg-amber-50 cursor-pointer"
                      >
                        <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
                          {courseIconMap[course.id]}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-slate-900">{course.shortTitle}</div>
                          <div className="text-xs text-slate-500">
                            {course.duration} &bull; {course.fee}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href="#placements"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 rounded-lg bg-slate-50 text-sm font-semibold text-slate-800"
                >
                  Placements
                </a>
                <a
                  href="#curriculum"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 rounded-lg bg-slate-50 text-sm font-semibold text-slate-800"
                >
                  Curriculum
                </a>
                <a
                  href="#mentors"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 rounded-lg bg-slate-50 text-sm font-semibold text-slate-800"
                >
                  Mentors
                </a>
                <a
                  href="#faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 rounded-lg bg-slate-50 text-sm font-semibold text-slate-800"
                >
                  FAQs
                </a>
              </div>

              <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenModal('hire');
                  }}
                  className="w-full py-2.5 px-4 rounded-xl border border-slate-300 text-sm font-semibold text-slate-800 cursor-pointer"
                >
                  Hire From Us (Recruiters)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenModal('login');
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-900 text-white text-sm font-semibold cursor-pointer"
                >
                  Student Portal Login
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
