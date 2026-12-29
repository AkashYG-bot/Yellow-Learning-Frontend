import React, { useState } from 'react';
import {
  ChevronDown,
  CheckCircle2,
  Download,
  Award,
  Layers,
  ArrowRight,
  Calendar,
  Users,
  ShieldCheck,
  Briefcase,
} from 'lucide-react';
import { AGENCY_PILLARS, CourseId } from '../data/instituteData';
import { useInstituteData } from '../context/InstituteDataContext';
import { ModalType } from './Navbar';
import { ToolBrandBadge, YellowLearningLogoMark } from './BrandMarks';
import { SectionWave } from './VectorIllustrations';
import { Reveal } from './MotionPrimitives';
import { LazyImage } from './SkeletonPrimitives';

interface AgencyModelAndCurriculumProps {
  selectedCourseId: CourseId;
  onSelectCourseId: (id: CourseId) => void;
  onOpenModal: (type: ModalType, preselectedCourse?: CourseId) => void;
}

export const AgencyModelAndCurriculum: React.FC<AgencyModelAndCurriculumProps> = ({
  selectedCourseId,
  onSelectCourseId,
  onOpenModal,
}) => {
  const { courses: COURSES, toolCategories: TOOL_CATEGORIES } = useInstituteData();
  const [openModuleIdx, setOpenModuleIdx] = useState<number>(0);
  const [activeToolTab, setActiveToolTab] = useState<string>('marketing');

  const activeCourse =
    COURSES.find((c) => c.id === selectedCourseId) ?? COURSES[0];
  const activeToolCategory =
    TOOL_CATEGORIES.find((cat) => cat.id === activeToolTab) ?? TOOL_CATEGORIES[0];

  const handleCourseTabChange = (id: CourseId) => {
    onSelectCourseId(id);
    setOpenModuleIdx(0);
  };

  return (
    <>
      <SectionWave fromBg="#FFFFFF" toBg="#000000" />

      {/* 1. Digital Scholar Signature Dark Section: Agency-Styled Practical Training */}
      <section className="py-14 lg:py-22 bg-[#000000] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Image + Overlay Stats */}
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 border border-amber-400/30 px-3.5 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                The Yellow Learning Difference
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight text-white">
                Agency-Styled Practical Learning&mdash;Not Classroom Theory.
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Employers don&apos;t hire certificates; they hire proof of work. Every Yellow
                Learning cohort simulates a live digital &amp; creative agency war-room so you
                graduate with real campaign reports, automation systems, brand kits, or
                commercial showreels.
              </p>

              <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
                <LazyImage
                  src="/images/war-room.jpg"
                  alt="Students pitching digital campaigns inside a Yellow Learning agency pod classroom"
                  wrapperClassName="w-full aspect-[16/10]"
                  className="w-full h-full object-cover"
                  dark
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/90 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">
                    Live Weekly Campaign &amp; Portfolio Pitch Days
                  </span>
                  <span className="text-[11px] font-bold bg-[#F5B800] text-[#000000] px-2.5 py-0.5 rounded-full">
                    Max 25 / Pod
                  </span>
                </div>
              </div>
            </div>

            {/* Right 4 Numbered Agency Pillars */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {AGENCY_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.step} delayMs={idx * 80}>
                  <div className="h-full rounded-2xl bg-black border border-neutral-800 hover:border-amber-400/50 hover:-translate-y-1 p-6 transition-all duration-300">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 font-display font-extrabold text-sm text-amber-400 mb-4">
                      {pillar.step}
                    </div>
                    <h3 className="font-display font-bold text-lg text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionWave fromBg="#000000" toBg="#FFFDF7" />

      {/* 2. Interactive Multi-Course Curriculum & Syllabus Explorer */}
      <section id="curriculum" className="py-16 lg:py-24 bg-[#FFFDF7] border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-100/70 px-3 py-1 rounded-full">
                <Layers className="w-3.5 h-3.5" />
                2026 Industry-Vetted Curriculum
              </span>
              <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-[#000000] tracking-tight">
                Module-by-Module Syllabus Explorer
              </h2>
              <p className="mt-2 text-slate-600 text-sm sm:text-base">
                Switch between our four independent courses below to inspect exact weekly
                modules, topics, and hands-on graduation deliverables.
              </p>
            </div>

            {/* Course Switcher Tabs */}
            <div className="flex flex-wrap lg:flex-nowrap gap-2 shrink-0">
              {COURSES.map((course) => {
                const isSelected = course.id === selectedCourseId;
                return (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => handleCourseTabChange(course.id)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#000000] text-[#FACC15] shadow-md'
                        : 'bg-white border border-slate-200 text-slate-700 hover:border-amber-400'
                    }`}
                  >
                    {course.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 8 cols: Expandable Module Accordion */}
            <div className="lg:col-span-8 space-y-3">
              {activeCourse.modules.map((mod, idx) => {
                const isOpen = openModuleIdx === idx;
                return (
                  <div
                    key={`${activeCourse.id}-${mod.number}`}
                    className={`rounded-2xl border transition-all overflow-hidden ${
                      isOpen
                        ? 'bg-white border-amber-400 shadow-md shadow-amber-500/5'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenModuleIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full text-left px-5 sm:px-6 py-4 flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-xl font-display font-extrabold text-sm flex items-center justify-center shrink-0 ${
                            isOpen
                              ? 'bg-[#F5B800] text-[#000000]'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {mod.number}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display font-bold text-sm sm:text-base text-[#000000]">
                            {mod.title}
                          </h3>
                          <span className="text-xs font-semibold text-slate-500">
                            Duration: {mod.duration}
                          </span>
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-amber-600' : ''
                        }`}
                      />
                    </button>

                    <div className="accordion-panel" data-open={isOpen ? 'true' : 'false'}>
                      <div className="accordion-inner">
                        <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-slate-100">
                          <ul className="space-y-2 mt-3">
                            {mod.topics.map((topic) => (
                              <li
                                key={topic}
                                className="flex items-start gap-2.5 text-sm text-slate-700"
                              >
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-4 rounded-xl bg-amber-50/90 border border-amber-200/80 px-4 py-2.5 flex items-center gap-2.5 text-xs sm:text-sm">
                            <Briefcase className="w-4 h-4 text-amber-700 shrink-0" />
                            <span>
                              <strong className="text-amber-950">Hands-On Deliverable:</strong>{' '}
                              <span className="text-slate-800">{mod.deliverable}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right 4 cols: Sticky Course Snapshot & Brochure Card */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="rounded-2xl bg-[#000000] text-white p-6 shadow-xl border border-neutral-800">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 border border-amber-400/30 px-2.5 py-0.5 rounded-full">
                  {activeCourse.badge}
                </span>
                <h3 className="font-display font-extrabold text-xl text-white mt-2.5">
                  {activeCourse.title}
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  {activeCourse.tagline}
                </p>

                <div className="mt-5 pt-4 border-t border-white/10 space-y-3 text-xs sm:text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-amber-400" />
                      Duration
                    </span>
                    <span className="font-bold text-white">{activeCourse.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 inline-flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-amber-400" />
                      Batch Size
                    </span>
                    <span className="font-bold text-white">{activeCourse.cohortSize}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-amber-400" />
                      Program Fee
                    </span>
                    <span className="font-extrabold text-amber-400 text-base">
                      {activeCourse.fee}
                    </span>
                  </div>
                </div>

                <div className="mt-2 text-right text-[11px] text-emerald-400 font-semibold">
                  {activeCourse.emi} (Incl. GST)
                </div>

                <div className="mt-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenModal('brochure', activeCourse.id)}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#F5B800] hover:bg-amber-400 text-[#000000] font-bold text-sm py-3 px-4 rounded-xl transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    Download Full Syllabus PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModal('apply', activeCourse.id)}
                    className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm py-2.5 px-4 rounded-xl transition-colors cursor-pointer"
                  >
                    Apply for {activeCourse.nextBatch} Batch
                    <ArrowRight className="w-4 h-4 text-amber-400" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Digital Scholar-style Categorized Tools Stack Wall */}
      <section id="tools" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
              Hands-On Production Stack
            </span>
            <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-[#000000]">
              50+ Industry Tools You Master Across Our Tracks
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Train directly on the exact ad managers, analytics dashboards, AI agent builders,
              and creative suites used by India&apos;s top agencies and D2C teams.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {TOOL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveToolTab(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeToolTab === cat.id
                    ? 'bg-[#F5B800] text-[#000000] shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <Reveal>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
              {activeToolCategory.tools.map((tool) => (
                <div
                  key={tool.name}
                  className="rounded-xl border border-slate-200 bg-white hover:border-amber-400 hover:-translate-y-0.5 hover:shadow-md p-3.5 transition-all duration-300 flex items-center gap-3"
                >
                  <ToolBrandBadge name={tool.name} />
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm text-black truncate">
                      {tool.name}
                    </div>
                    <div className="text-xs text-slate-500 truncate">{tool.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Digital Scholar-style Verified Certifications Showcase */}
      <section className="py-16 lg:py-20 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-100/80 px-3 py-1 rounded-full">
                <Award className="w-3.5 h-3.5" />
                Verified Industry Credentials
              </span>
              <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-[#000000]">
                Earn Shareable Certificates Backed by Live Portfolios
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                Every Yellow Learning graduate earns a verifiable program completion certificate
                with a unique credential ID alongside guided preparation for global platform
                certifications.
              </p>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  'Yellow Learning Master Cert',
                  'Google Ads & GA4 Prep',
                  'Meta Blueprint Prep',
                  'HubSpot Content & CRM',
                  'Semrush SEO Academy',
                  'Live Portfolio Verified Badge',
                ].map((cert) => (
                  <div
                    key={cert}
                    className="bg-white border border-slate-200 rounded-xl px-3.5 py-3 flex items-center gap-2 text-xs font-bold text-slate-800 shadow-2xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Realistic Visual Certificate Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#000000] p-2 shadow-2xl">
                <div className="rounded-xl bg-gradient-to-br from-[#FFFDF4] via-white to-amber-50/70 border-2 border-amber-400/70 p-6 sm:p-8 text-[#000000]">
                  <div className="flex items-center justify-between border-b border-amber-200 pb-4">
                    <div className="flex items-center gap-2.5">
                      <YellowLearningLogoMark className="w-9 h-9" />
                      <div>
                        <div className="font-display font-extrabold text-sm">YELLOW LEARNING</div>
                        <div className="text-[10px] font-semibold uppercase tracking-widest text-amber-700">
                          School of Digital &amp; AI
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
                      Verified Credential
                    </span>
                  </div>

                  <div className="my-6 text-center">
                    <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
                      Certificate of Excellence
                    </div>
                    <div className="mt-2 font-display font-extrabold text-2xl text-[#000000]">
                      Aarav Sharma
                    </div>
                    <p className="mt-2 text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                      Has successfully completed the agency-styled live cohort &amp; capstone
                      evaluation in{' '}
                      <strong className="text-[#000000]">{activeCourse.title}</strong> with
                      verified practical projects.
                    </p>
                  </div>

                  <div className="flex items-end justify-between pt-4 border-t border-slate-200 text-xs">
                    <div>
                      <div className="font-display font-bold text-black">Academic Director</div>
                      <div className="text-[11px] text-slate-500">Yellow Learning India</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-[11px] font-bold text-slate-700">
                        ID: YL-2026-DM-8492
                      </div>
                      <div className="text-[10px] text-slate-500">Shareable on LinkedIn</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
