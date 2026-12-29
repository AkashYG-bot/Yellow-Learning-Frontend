import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  PlayCircle,
  Star,
  Calendar,
  MapPin,
  ShieldCheck,
  Download,
} from 'lucide-react';
import { CourseId } from '../data/instituteData';
import { useInstituteData } from '../context/InstituteDataContext';
import { submitPublicLead } from '../lib/api';
import { ModalType } from './Navbar';
import { HandDrawnUnderline, PartnerWordmark } from './BrandMarks';
import { HeroAmbientVector, TornPaperEdge } from './VectorIllustrations';
import { AnimatedStat } from './MotionPrimitives';
import { OrigamiBird } from './OrigamiBird';
import { LazyImage } from './SkeletonPrimitives';

interface HeroSectionProps {
  onOpenModal: (type: ModalType, preselectedCourse?: CourseId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenModal }) => {
  const {
    trustStats: TRUST_STATS,
    hiringPartners: HIRING_PARTNERS,
    mediaMentions: MEDIA_MENTIONS,
    announcement,
  } = useInstituteData();
  const [quickPhone, setQuickPhone] = useState('');
  const [quickCourse, setQuickCourse] = useState<CourseId>('digital-marketing');
  const [quickSubmitted, setQuickSubmitted] = useState(false);
  const [quickSubmitting, setQuickSubmitting] = useState(false);
  const [quickError, setQuickError] = useState('');

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (quickPhone.trim().length < 8) {
      setQuickError('Please enter a valid 10-digit phone number.');
      return;
    }
    setQuickError('');
    setQuickSubmitting(true);
    try {
      await submitPublicLead({
        name: 'Quick Callback Lead',
        phone: quickPhone.trim(),
        courseSlug: quickCourse,
        mode: 'Live Online Cohort',
        source: 'hero_quick_form',
      });
      setQuickSubmitted(true);
    } catch (err) {
      setQuickError(err instanceof Error ? err.message : 'Unable to send request right now.');
    } finally {
      setQuickSubmitting(false);
    }
  };

  return (
    <div id="top">
      {/* Digital Scholar-style High-Conversion Split Hero */}
      <section className="relative overflow-hidden bg-[#FFFDF6] pt-10 pb-14 lg:pt-14 lg:pb-16">
        <HeroAmbientVector />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7">
              {/* Digital Scholar-style Rating Pill + Interactive Flying Origami Bird Perch */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="inline-flex flex-wrap items-center gap-2 bg-amber-50 border border-amber-200/90 rounded-full px-3.5 py-1.5">
                  <span className="inline-flex items-center gap-1 text-amber-600 font-bold text-xs">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    4.8 / 5 Google Rating
                  </span>
                  <span className="text-slate-300">|</span>
                  <span className="text-xs font-semibold text-slate-700 inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-600" />
                    Pan-India Live Online &amp; Offline Campuses
                  </span>
                </div>

                {/* Golden Origami Bird flies in & rests here; hover/click to interact */}
                <OrigamiBird onTipClick={() => onOpenModal('demo', 'digital-marketing')} />
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[46px] text-[#000000] leading-[1.14] tracking-tight">
                India&apos;s Agency-Style Institute for{' '}
                <span className="relative inline-block pb-1">
                  <span className="relative z-10">Digital Marketing</span>
                  <HandDrawnUnderline />
                </span>
                , AI Tools, Design &amp; Video.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Stop learning from outdated slides. Join{' '}
                <strong className="text-black">Yellow Learning&apos;s</strong> specialized,
                separate career courses built around real agency workflows, live client campaigns,
                modern AI automation, and verifiable portfolios.
              </p>

              {/* Proof Bullet Grid */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
                {[
                  '4 Dedicated Standalone Career Tracks',
                  'Live Ad-Spend & Production Labs',
                  '100% Live Mentor-Led Agency Pods',
                  '400+ Hiring Partners & Freelance Prep',
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* Dual Primary CTAs (Digital Scholar Pattern) */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenModal('apply', 'digital-marketing')}
                  className="inline-flex items-center justify-center gap-2 bg-[#000000] hover:bg-neutral-900 text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-lg shadow-black/15 transition-all cursor-pointer"
                >
                  Join Next Cohort
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('demo', 'digital-marketing')}
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-amber-50 text-[#000000] border-2 border-slate-200 hover:border-amber-400 font-bold text-sm sm:text-base px-5 py-3.5 rounded-xl transition-all cursor-pointer"
                >
                  <PlayCircle className="w-5 h-5 text-amber-600" />
                  Watch Free Live Class
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('brochure', 'digital-marketing')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-amber-700 px-2 py-2 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Syllabus PDF
                </button>
              </div>

              {/* Next Batch Micro-Strip */}
              <div className="mt-6 inline-flex flex-wrap items-center gap-4 text-xs text-slate-600 bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-2.5">
                <span className="inline-flex items-center gap-1.5 font-semibold text-black">
                  <Calendar className="w-4 h-4 text-amber-600" />
                  Next Digital Marketing Cohort: {announcement.cohortDate}
                </span>
                <span className="hidden sm:inline text-slate-300">&bull;</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                  <ShieldCheck className="w-4 h-4" />
                  0% No-Cost EMI Available
                </span>
              </div>
            </div>

            {/* Right Visual Showcase + Inline Callback Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-[#000000]">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <LazyImage
                    src="/images/hero-studio.jpg"
                    alt="Yellow Learning learners collaborating with a mentor inside a modern agency-style studio"
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover"
                    priority
                    dark
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/25 to-transparent" />

                  {/* Play Preview Button Overlay */}
                  <button
                    type="button"
                    onClick={() => onOpenModal('demo', 'digital-marketing')}
                    aria-label="Play Yellow Learning campus and live cohort preview"
                    className="absolute top-4 right-4 inline-flex items-center gap-2 bg-white/95 hover:bg-amber-400 text-[#000000] font-bold text-xs px-3.5 py-2 rounded-full shadow-lg transition-colors cursor-pointer"
                  >
                    <PlayCircle className="w-4 h-4 text-amber-600" />
                    Inside Yellow Learning
                  </button>

                  {/* Bottom Photo Caption Badge */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-white">
                    <div>
                      <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-amber-400">
                        Agency-Pod Model
                      </span>
                      <p className="text-xs sm:text-sm font-semibold text-white">
                        Live Campaigns, AI Workflows &amp; Studio Reviews
                      </p>
                    </div>
                  </div>
                </div>

                {/* Inline Instant Callback / Brochure Strip (Digital Scholar CRO Pattern) */}
                <div className="p-5 bg-[#000000] text-white">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="font-display font-bold text-sm text-white">
                      Get Free Course Brochure &amp; Fee Breakdown
                    </h2>
                    <span className="text-[11px] font-semibold text-amber-400">2-Min Callback</span>
                  </div>

                  {quickSubmitted ? (
                    <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/40 p-3.5 text-xs text-emerald-200 flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      <div>
                        <strong className="text-white block">Request Received!</strong>
                        Our academic counselor will share the brochure &amp; call you shortly.
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleQuickSubmit} className="space-y-2.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label htmlFor="quick-course" className="sr-only">
                            Select Course
                          </label>
                          <select
                            id="quick-course"
                            value={quickCourse}
                            onChange={(e) => setQuickCourse(e.target.value as CourseId)}
                            className="w-full rounded-lg bg-black border border-neutral-700 text-white text-xs font-medium px-3 py-2.5 focus:outline-none focus:border-amber-400"
                          >
                            <option value="digital-marketing">Digital Marketing</option>
                            <option value="ai-tools">AI Tools &amp; Automation</option>
                            <option value="graphic-designing">Graphic Designing</option>
                            <option value="video-editing">Video Editing</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor="quick-phone" className="sr-only">
                            Phone Number
                          </label>
                          <input
                            id="quick-phone"
                            type="tel"
                            required
                            placeholder="+91 Phone Number"
                            value={quickPhone}
                            onChange={(e) => setQuickPhone(e.target.value)}
                            className="w-full rounded-lg bg-black border border-neutral-700 text-white placeholder:text-slate-400 text-xs px-3 py-2.5 focus:outline-none focus:border-amber-400"
                          />
                        </div>
                      </div>
                      {quickError && (
                        <p className="text-[11px] text-rose-300 font-medium">{quickError}</p>
                      )}
                      <button
                        type="submit"
                        disabled={quickSubmitting}
                        className="w-full inline-flex items-center justify-center gap-2 bg-[#F5B800] hover:bg-amber-400 disabled:opacity-60 text-[#000000] font-bold text-xs sm:text-sm py-2.5 px-4 rounded-lg transition-colors cursor-pointer"
                      >
                        {quickSubmitting ? 'Sending Request...' : 'Send Brochure on WhatsApp & Email'}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Scholar-style Pure Black Torn-Paper Authority Stats Ticker */}
      <div className="relative">
        <TornPaperEdge position="top" outerBg="#FFFDF6" paperBg="#000000" />
        <section className="bg-[#000000] py-8 sm:py-9 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
              <div className="px-2">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#FACC15]">
                  <AnimatedStat target={25000} suffix="+" durationMs={1900} delayMs={0} />
                </div>
                <div className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
                  {TRUST_STATS[0].label}
                </div>
              </div>
              <div className="px-2">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#FACC15]">
                  <AnimatedStat target={4.8} decimals={1} suffix=" / 5" durationMs={1700} delayMs={120} />
                </div>
                <div className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
                  {TRUST_STATS[1].label}
                </div>
              </div>
              <div className="px-2">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#FACC15]">
                  <AnimatedStat target={400} suffix="+" durationMs={1800} delayMs={240} />
                </div>
                <div className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
                  {TRUST_STATS[2].label}
                </div>
              </div>
              <div className="px-2">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#FACC15]">
                  <AnimatedStat target={4.8} decimals={1} prefix="₹" suffix="L" durationMs={1700} delayMs={360} />
                  {' – '}
                  <AnimatedStat target={11.2} decimals={1} prefix="₹" suffix="L" durationMs={2000} delayMs={420} />
                </div>
                <div className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
                  {TRUST_STATS[3].label}
                </div>
              </div>
              <div className="px-2 col-span-2 md:col-span-1">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#FACC15]">
                  <AnimatedStat target={100} suffix="%" durationMs={1700} delayMs={480} />
                </div>
                <div className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
                  {TRUST_STATS[4].label}
                </div>
              </div>
            </div>
          </div>
        </section>
        <TornPaperEdge position="bottom" outerBg="#F8FAFC" paperBg="#000000" />
      </div>

      {/* Digital Scholar-style Hiring Partners & Media Marquee */}
      <section className="bg-slate-50 border-b border-slate-200/80 py-8 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
            Where Our Learners &amp; Alumni Build Careers
          </p>
          <div className="flex items-center flex-wrap gap-3 text-xs text-slate-500">
            <span className="font-semibold text-slate-700">In the Press:</span>
            {MEDIA_MENTIONS.map((press) => (
              <span
                key={press}
                className="font-display font-bold text-slate-600 bg-white border border-slate-200 px-2.5 py-0.5 rounded-md"
              >
                {press}
              </span>
            ))}
          </div>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="animate-marquee flex items-center gap-3.5">
            {[...HIRING_PARTNERS, ...HIRING_PARTNERS].map((brand, idx) => (
              <PartnerWordmark key={`${brand}-${idx}`} name={brand} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
