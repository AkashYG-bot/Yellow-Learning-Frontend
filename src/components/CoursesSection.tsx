import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  Laptop,
  Megaphone,
  Cpu,
  Palette,
  Film,
  Wrench,
  FolderKanban,
} from 'lucide-react';
import { CourseId } from '../data/instituteData';
import { useInstituteData } from '../context/InstituteDataContext';
import { ModalType } from './Navbar';
import { CourseVectorArt } from './VectorIllustrations';
import { Reveal } from './MotionPrimitives';

interface CoursesSectionProps {
  onOpenModal: (type: ModalType, preselectedCourse?: CourseId) => void;
  onExploreSyllabus: (courseId: CourseId) => void;
}

const iconByCourse: Record<CourseId, React.ReactNode> = {
  'digital-marketing': <Megaphone className="w-5 h-5" />,
  'ai-tools': <Cpu className="w-5 h-5" />,
  'graphic-designing': <Palette className="w-5 h-5" />,
  'video-editing': <Film className="w-5 h-5" />,
};

export const CoursesSection: React.FC<CoursesSectionProps> = ({
  onOpenModal,
  onExploreSyllabus,
}) => {
  const { courses: COURSES } = useInstituteData();
  const [activeFilter, setActiveFilter] = useState<'all' | CourseId>('all');

  const filteredCourses =
    activeFilter === 'all'
      ? COURSES
      : COURSES.filter((course) => course.id === activeFilter);

  return (
    <section id="courses" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-800 bg-amber-50 border border-amber-200 px-3.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            Specialized Career Tracks
          </span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-[#000000] tracking-tight">
            Choose Your Dedicated Career Course
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Every program at Yellow Learning is an independent, deep-dive certification track
            taught by active industry practitioners&mdash;available in both{' '}
            <strong className="text-black">Pan-India Live Online</strong> and{' '}
            <strong className="text-black">Offline Classroom</strong> modes.
          </p>
        </div>

        {/* Filter Pills (Digital Scholar Pattern) */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {[
            { id: 'all', label: 'All 4 Courses' },
            { id: 'digital-marketing', label: 'Digital Marketing' },
            { id: 'ai-tools', label: 'AI Tools' },
            { id: 'graphic-designing', label: 'Graphic Designing' },
            { id: 'video-editing', label: 'Video Editing' },
          ].map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id as 'all' | CourseId)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#000000] text-[#FACC15] shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-amber-50 hover:text-amber-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Course Cards Grid */}
        <div
          className={`mt-10 grid gap-6 ${
            filteredCourses.length === 1
              ? 'grid-cols-1 max-w-3xl mx-auto'
              : 'grid-cols-1 lg:grid-cols-2'
          }`}
        >
          {filteredCourses.map((course, idx) => (
            <Reveal key={course.id} delayMs={idx * 85} className="h-full">
            <article
              className={`h-full rounded-2xl border transition-all duration-300 ease-out hover:-translate-y-1 flex flex-col justify-between overflow-hidden ${
                course.isFlagship
                  ? 'border-amber-400 bg-gradient-to-b from-[#FFFDF4] to-white shadow-lg shadow-amber-500/10 ring-1 ring-amber-300/60'
                  : 'border-slate-200 bg-white hover:border-amber-300 hover:shadow-xl hover:shadow-slate-900/5'
              }`}
            >
              <div>
                {/* Card Header with Bespoke Editorial Vector Illustration */}
                <div className="p-6 sm:p-7 pb-5 border-b border-slate-100">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    <div className="sm:col-span-7 flex items-start gap-3">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                          course.isFlagship
                            ? 'bg-[#000000] text-[#FACC15]'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {iconByCourse[course.id]}
                      </div>
                      <div>
                        <span
                          className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            course.isFlagship
                              ? 'bg-[#000000] text-amber-400'
                              : 'bg-amber-100/80 text-amber-800'
                          }`}
                        >
                          {course.badge}
                        </span>
                        <h3 className="font-display font-extrabold text-xl text-[#000000] mt-1 leading-snug">
                          {course.title}
                        </h3>
                      </div>
                    </div>
                    <div className="sm:col-span-5 h-[106px] w-full">
                      <CourseVectorArt courseId={course.id} />
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Quick Spec Chips */}
                  <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div className="bg-slate-50 border border-slate-200/80 rounded-lg px-2.5 py-2">
                      <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-slate-500">
                        <Clock className="w-3 h-3 text-amber-600" />
                        Duration
                      </div>
                      <div className="text-xs font-bold text-black mt-0.5">
                        {course.duration.split(' (')[0]}
                      </div>
                    </div>
                    <div className="bg-slate-50 border border-slate-200/80 rounded-lg px-2.5 py-2">
                      <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-slate-500">
                        <Laptop className="w-3 h-3 text-amber-600" />
                        Format
                      </div>
                      <div className="text-xs font-bold text-black mt-0.5">
                        Online &amp; Offline
                      </div>
                    </div>
                    <div className="bg-slate-50 border border-slate-200/80 rounded-lg px-2.5 py-2">
                      <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-slate-500">
                        <Wrench className="w-3 h-3 text-amber-600" />
                        Stack
                      </div>
                      <div className="text-xs font-bold text-black mt-0.5">
                        {course.toolsCount}
                      </div>
                    </div>
                    <div className="bg-slate-50 border border-slate-200/80 rounded-lg px-2.5 py-2">
                      <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-slate-500">
                        <FolderKanban className="w-3 h-3 text-amber-600" />
                        Output
                      </div>
                      <div className="text-xs font-bold text-black mt-0.5">
                        {course.projectsCount}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Highlights + Career Roles */}
                <div className="p-6 sm:p-7 pt-5 space-y-4">
                  <ul className="space-y-2.5">
                    {course.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Career Outcomes
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {course.outcomes.map((role) => (
                        <span
                          key={role}
                          className="text-xs font-medium text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Pricing & Action Footer */}
              <div className="px-6 sm:px-7 py-5 bg-slate-50/90 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display font-extrabold text-2xl text-[#000000]">
                      {course.fee}
                    </span>
                    <span className="text-xs font-medium text-slate-500">(incl. GST)</span>
                  </div>
                  <div className="text-xs font-semibold text-emerald-700 mt-0.5">
                    {course.emi} &bull; Next Batch: {course.nextBatch}
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenModal('brochure', course.id)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:border-black text-slate-800 font-bold text-xs sm:text-sm whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    Brochure
                  </button>
                  <button
                    type="button"
                    onClick={() => onExploreSyllabus(course.id)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5B800] hover:bg-[#E5A800] text-[#000000] font-bold text-xs sm:text-sm whitespace-nowrap shadow-xs transition-colors cursor-pointer"
                  >
                    View Syllabus
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
