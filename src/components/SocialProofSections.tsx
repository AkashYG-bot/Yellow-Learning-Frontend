import React, { useState } from 'react';
import {
  TrendingUp,
  Briefcase,
  ArrowRight,
  Star,
  CheckCircle2,
  Building2,
  Wifi,
  Calendar,
  ChevronDown,
  Quote,
  Award,
} from 'lucide-react';
import { CourseId } from '../data/instituteData';
import { useInstituteData } from '../context/InstituteDataContext';
import { ModalType } from './Navbar';
import {
  CareerJourneyVector,
  GuidanceVector,
  SectionWave,
} from './VectorIllustrations';
import { AnimatedStat, Reveal } from './MotionPrimitives';

interface SocialProofSectionsProps {
  onOpenModal: (type: ModalType, preselectedCourse?: CourseId) => void;
}

export const SocialProofSections: React.FC<SocialProofSectionsProps> = ({
  onOpenModal,
}) => {
  const {
    mentors: MENTORS,
    placements: PLACEMENT_STORIES,
    batches: UPCOMING_BATCHES,
    faqs: FAQS,
  } = useInstituteData();
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <>
      {/* 1. Placements & Career Transitions (Digital Scholar Data + Proof) */}
      <section id="placements" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                <TrendingUp className="w-3.5 h-3.5" />
                Verified Placement Outcomes
              </span>
              <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-[#000000]">
                Real Career Transitions Across India&apos;s Top Agencies &amp; Brands
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                Dedicated placement cell, mock hiring panels, Behance &amp; showreel critiques,
                and direct recruiter pipelines across 400+ companies.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenModal('hire')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border-2 border-[#000000] text-[#000000] hover:bg-[#000000] hover:text-[#FACC15] font-bold text-sm transition-colors shrink-0 cursor-pointer"
            >
              <Briefcase className="w-4 h-4" />
              Recruiter? Hire From Yellow Learning
            </button>
          </div>

          {/* 4 Bold Placement KPI Cards with Smooth Animated Counters */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Reveal delayMs={0}>
              <div className="rounded-2xl bg-[#FFFDF4] border border-amber-200/90 p-5 text-center hover:shadow-md transition-shadow">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#000000]">
                  <AnimatedStat target={94} suffix="%" />
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                  Placement &amp; Career Support Rate
                </div>
              </div>
            </Reveal>
            <Reveal delayMs={70}>
              <div className="rounded-2xl bg-[#FFFDF4] border border-amber-200/90 p-5 text-center hover:shadow-md transition-shadow">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#000000]">
                  <AnimatedStat target={400} suffix="+" />
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                  Active Hiring Partners Pan-India
                </div>
              </div>
            </Reveal>
            <Reveal delayMs={140}>
              <div className="rounded-2xl bg-[#FFFDF4] border border-amber-200/90 p-5 text-center hover:shadow-md transition-shadow">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#000000]">
                  <AnimatedStat target={4.8} decimals={1} prefix="₹" suffix=" LPA" />
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                  Average Fresher Starting CTC
                </div>
              </div>
            </Reveal>
            <Reveal delayMs={210}>
              <div className="rounded-2xl bg-[#FFFDF4] border border-amber-200/90 p-5 text-center hover:shadow-md transition-shadow">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#000000]">
                  <AnimatedStat target={11.2} decimals={1} prefix="₹" suffix=" LPA" />
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                  Highest Alumni Package
                </div>
              </div>
            </Reveal>
          </div>

          {/* Calm Career Progression Vector Illustration */}
          <Reveal delayMs={120} className="mt-9">
            <CareerJourneyVector />
          </Reveal>

          {/* Student Before -> After Transition Cards */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {PLACEMENT_STORIES.map((story, idx) => (
              <Reveal key={story.name} delayMs={idx * 80} className="h-full">
              <div
                className="h-full rounded-2xl border border-slate-200 bg-white hover:border-amber-400 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-amber-100 text-amber-900 border border-amber-300/80 font-display font-bold text-sm flex items-center justify-center shrink-0">
                        {story.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base text-[#000000]">
                          {story.name}
                        </h3>
                        <span className="text-xs font-semibold text-amber-700">
                          {story.course} Graduate
                        </span>
                      </div>
                    </div>
                    <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 font-display font-extrabold text-xs px-3 py-1 rounded-full">
                      {story.ctc}
                    </span>
                  </div>

                  {/* Before -> After Transition Strip */}
                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 flex flex-col sm:flex-row sm:items-center gap-2 text-xs mb-4">
                    <span className="text-slate-500 font-medium">{story.before}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-600 shrink-0 hidden sm:block" />
                    <span className="font-bold text-[#000000]">{story.after}</span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed flex gap-2">
                    <Quote className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{story.quote}</span>
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1 text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </span>
                  <span className="font-semibold text-slate-600">Verified Alumni Outcome</span>
                </div>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SectionWave fromBg="#FFFFFF" toBg="#000000" />

      {/* 2. Meet Your Industry Mentors (Digital Scholar Leadership Grid) */}
      <section id="mentors" className="py-14 lg:py-22 bg-[#000000] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 border border-amber-400/30 px-3.5 py-1 rounded-full">
              <Award className="w-3.5 h-3.5" />
              Practitioner Faculty
            </span>
            <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-white">
              Learn Directly From Working Agency &amp; Growth Leaders
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-300">
              No career academicians reading slides. Our mentors actively manage crores in ad
              spend, build enterprise AI pipelines, and direct national creative campaigns.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MENTORS.map((mentor, idx) => (
              <Reveal key={mentor.name} delayMs={idx * 85} className="h-full">
              <div
                className="h-full rounded-2xl bg-black border border-neutral-800 hover:border-amber-400/60 hover:-translate-y-1 overflow-hidden transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-square w-full overflow-hidden bg-black">
                    <img
                      src={mentor.photo}
                      alt={`${mentor.name} — ${mentor.role} at Yellow Learning`}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 pb-3">
                    <h3 className="font-display font-bold text-lg text-white">{mentor.name}</h3>
                    <div className="text-xs font-bold text-amber-400 mt-0.5">{mentor.role}</div>
                    <div className="text-xs text-slate-400 mt-1.5 font-medium">
                      {mentor.experience}
                    </div>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-3 border-t border-neutral-800 text-xs text-slate-300 leading-relaxed">
                  <strong className="text-white block mb-1">Core Focus:</strong>
                  {mentor.specialty}
                </div>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SectionWave fromBg="#000000" toBg="#FFFDF7" />

      {/* 3. Learning Modes (Offline vs. Live Online) + Upcoming Batches */}
      <section className="pt-12 pb-10 lg:pt-16 lg:pb-12 bg-[#FFFDF7] border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-800 bg-amber-100/80 px-3.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              Flexible Learning Formats
            </span>
            <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-[#000000]">
              Offline Studio Campuses &amp; Pan-India Live Online Cohorts
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white border border-slate-200 p-7 shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-[#000000]">
                Offline Classroom &amp; Agency Studios
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Learn face-to-face inside collaborative agency pods with high-spec creative
                workstations, whiteboard war-rooms, and live peer networking.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {[
                  'In-person mentor critiques & weekly agency pitch days',
                  'High-spec Adobe Creative & Video Editing lab systems',
                  'Direct offline placement drives & founder fireside chats',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#000000] text-white border border-neutral-800 p-7 shadow-lg">
              <div className="w-11 h-11 rounded-xl bg-amber-400/15 text-amber-400 flex items-center justify-center mb-4">
                <Wifi className="w-5 h-5" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-white">
                Pan-India Live Interactive Online Cohorts
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Join live Zoom cohorts from anywhere in India with breakout agency pods, live
                screen-share audits, Discord community, and lifetime HD recordings.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-200">
                {[
                  '100% live interactive sessions (weekday evening & weekend)',
                  'Lifetime LMS portal access to recordings & updated SOPs',
                  'Same national placement cell & 400+ hiring partners',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Upcoming Batches Table */}
          <div className="mt-10 rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-black text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-2 font-display font-bold text-base">
                <Calendar className="w-4 h-4 text-amber-400" />
                Upcoming Cohort Schedule (Pan-India)
              </div>
              <span className="text-xs text-amber-300 font-semibold">
                Early-Bird Scholarship Open for January Cohorts
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {UPCOMING_BATCHES.map((batch) => (
                <div
                  key={batch.course}
                  className="px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 hover:bg-amber-50/40 transition-colors"
                >
                  <div>
                    <div className="font-display font-bold text-sm sm:text-base text-[#000000]">
                      {batch.course}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {batch.schedule} &bull; {batch.mode}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-bold text-slate-800 bg-slate-100 px-3 py-1 rounded-lg">
                      Starts: {batch.startDate}
                    </span>
                    <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-lg">
                      {batch.seatsLeft}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenModal('apply', batch.courseId)}
                      className="inline-flex items-center gap-1.5 bg-[#000000] hover:bg-amber-500 hover:text-[#000000] text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer"
                    >
                      Reserve Seat
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Digital Scholar-style FAQ Accordion with Editorial Vector & Smooth Transition */}
      <section id="faq" className="pt-10 pb-14 lg:pt-12 lg:pb-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-8">
            <GuidanceVector />
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
              Got Questions?
            </span>
            <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-[#000000]">
              Frequently Asked Questions
            </h2>
          </Reveal>

          <div className="space-y-3">
            {FAQS.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? 'border-amber-400 bg-amber-50/30 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-5 sm:px-6 py-4 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-[#000000]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-amber-600' : ''
                      }`}
                    />
                  </button>
                  <div className="accordion-panel" data-open={isOpen ? 'true' : 'false'}>
                    <div className="accordion-inner">
                      <div className="px-5 sm:px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                        {item.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
