import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Mail,
  MapPin,
  PhoneCall,
  PlayCircle,
  X,
  MessageCircle,
  Lock,
  Building2,
  Award,
  Loader2,
} from 'lucide-react';
import { CourseId } from '../data/instituteData';
import { useInstituteData } from '../context/InstituteDataContext';
import {
  requestStudentOtp,
  submitPublicLead,
  submitRecruiterInquiry,
  verifyStudentOtp,
  type StudentSessionProfile,
} from '../lib/api';
import { ModalType } from './Navbar';
import { YellowLearningLogoMark } from './BrandMarks';

interface FooterAndModalsProps {
  activeModal: ModalType;
  preselectedCourse: CourseId;
  onOpenModal: (type: ModalType, courseId?: CourseId) => void;
  onCloseModal: () => void;
  onSelectCourseCurriculum: (courseId: CourseId) => void;
}

export const FooterAndModals: React.FC<FooterAndModalsProps> = ({
  activeModal,
  preselectedCourse,
  onOpenModal,
  onCloseModal,
  onSelectCourseCurriculum,
}) => {
  const { courses: COURSES, contact } = useInstituteData();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState<CourseId>(preselectedCourse);
  const [mode, setMode] = useState('Live Online Cohort');
  const [company, setCompany] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  // Student LMS 2-Step OTP Login State
  const [otpStep, setOtpStep] = useState<'email' | 'verify' | 'authenticated'>('email');
  const [otpCode, setOtpCode] = useState('');
  const [otpHint, setOtpHint] = useState('');
  const [studentProfile, setStudentProfile] = useState<StudentSessionProfile | null>(null);

  useEffect(() => {
    setCourse(preselectedCourse);
    setSubmitted(false);
    setSubmitting(false);
    setFormError('');
    setOtpStep('email');
    setOtpCode('');
    setOtpHint('');
    setStudentProfile(null);
  }, [preselectedCourse, activeModal]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeModal) {
        onCloseModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, onCloseModal]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);

    try {
      if (activeModal === 'login') {
        if (otpStep === 'email') {
          const res = await requestStudentOtp(email.trim());
          setOtpHint(
            res.devPreviewOtp
              ? `${res.message} (Testing OTP: ${res.devPreviewOtp})`
              : res.message
          );
          setOtpStep('verify');
        } else if (otpStep === 'verify') {
          const profile = await verifyStudentOtp(email.trim(), otpCode.trim());
          setStudentProfile(profile);
          setOtpStep('authenticated');
        }
        return;
      }

      if (activeModal === 'hire') {
        await submitRecruiterInquiry({
          name: name.trim(),
          phone: phone.trim(),
          workEmail: email.trim(),
          companyName: company.trim(),
          hiringTracks: ['Digital Marketing', 'AI Tools', 'Graphic Designing', 'Video Editing'],
        });
        setSubmitted(true);
        return;
      }

      const sourceMap = {
        apply: 'apply_counseling',
        brochure: 'brochure_download',
        demo: 'free_demo',
      } as const;

      await submitPublicLead({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        courseSlug: course,
        mode,
        source: activeModal && activeModal in sourceMap ? sourceMap[activeModal as keyof typeof sourceMap] : 'apply_counseling',
      });
      setSubmitted(true);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Final High-Conversion CTA Banner (Clean White Backdrop + Pure Black Card) */}
      <section className="pt-4 pb-14 lg:pt-6 lg:pb-18 bg-white text-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#000000] text-white p-8 sm:p-12 shadow-2xl border border-neutral-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                Ready to Build Proof of Work?
              </span>
              <h2 className="mt-2 font-display font-extrabold text-2xl sm:text-4xl text-white leading-tight">
                Start Your Career in Digital Marketing, AI Tools, Graphic Design or Video Editing.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300">
                Book a free 15-minute career counseling session or attend our weekend live demo
                class before you enroll.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenModal('apply', 'digital-marketing')}
                className="inline-flex items-center gap-2 bg-[#F5B800] hover:bg-amber-400 text-[#000000] font-extrabold text-sm px-6 py-3.5 rounded-xl transition-colors cursor-pointer"
              >
                Apply Now
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('demo', 'digital-marketing')}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-bold text-sm px-6 py-3.5 rounded-xl transition-colors cursor-pointer"
              >
                <PlayCircle className="w-4 h-4 text-amber-400" />
                Free Live Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Column Institute Footer (Digital Scholar Pattern) */}
      <footer className="bg-[#000000] text-slate-300 pt-14 pb-24 lg:pb-16 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <YellowLearningLogoMark className="w-9 h-9" />
                <div>
                  <div className="font-display font-extrabold text-lg text-white leading-none">
                    Yellow<span className="text-amber-400">Learning</span>
                  </div>
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mt-0.5">
                    School of Digital &amp; AI
                  </div>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                India&apos;s agency-style career institute offering specialized, standalone
                programs in Digital Marketing, AI Tools &amp; Automation, Graphic Designing, and
                Video Editing.
              </p>
              <div className="space-y-2 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Admissions Helpline: {contact.helplinePhone} (Mon–Sat, 10 AM – 8 PM)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{contact.admissionsEmail}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{contact.campusesLabel}</span>
                </div>
              </div>
            </div>

            {/* Separate Courses Links */}
            <div className="lg:col-span-3">
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-4">
                Separate Career Courses
              </h3>
              <ul className="space-y-2.5 text-sm">
                {COURSES.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => onSelectCourseCurriculum(c.id)}
                      className="text-slate-400 hover:text-amber-400 transition-colors cursor-pointer text-left"
                    >
                      {c.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Institute Links */}
            <div className="lg:col-span-2">
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-4">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#placements" className="text-slate-400 hover:text-amber-400">
                    Placement Records
                  </a>
                </li>
                <li>
                  <a href="#curriculum" className="text-slate-400 hover:text-amber-400">
                    Syllabus Explorer
                  </a>
                </li>
                <li>
                  <a href="#mentors" className="text-slate-400 hover:text-amber-400">
                    Industry Mentors
                  </a>
                </li>
                <li>
                  <a href="#tools" className="text-slate-400 hover:text-amber-400">
                    Tools &amp; Tech Stack
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-slate-400 hover:text-amber-400">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            {/* Action Column */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-4">
                Quick Actions
              </h3>
              <button
                type="button"
                onClick={() => onOpenModal('brochure', 'digital-marketing')}
                className="w-full inline-flex items-center justify-center gap-2 bg-black hover:bg-neutral-900 text-white font-semibold text-xs py-2.5 px-4 rounded-xl border border-neutral-700 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-amber-400" />
                Download 2026 Brochure
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('hire')}
                className="w-full inline-flex items-center justify-center gap-2 bg-black hover:bg-neutral-900 text-white font-semibold text-xs py-2.5 px-4 rounded-xl border border-neutral-700 transition-colors cursor-pointer"
              >
                <Building2 className="w-4 h-4 text-amber-400" />
                Hire Yellow Learning Grads
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('login')}
                className="w-full inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/5 text-slate-300 font-semibold text-xs py-2.5 px-4 rounded-xl border border-neutral-800 transition-colors cursor-pointer"
              >
                <Lock className="w-4 h-4 text-slate-400" />
                Student LMS Login
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} Yellow Learning Education Pvt. Ltd. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <a href="#top" className="hover:text-slate-300">
                Privacy Policy
              </a>
              <a href="#top" className="hover:text-slate-300">
                Terms &amp; Refund Policy
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Counselor Button (Bottom-Right) */}
      <button
        type="button"
        onClick={() => onOpenModal('apply', 'digital-marketing')}
        aria-label="Talk to a Yellow Learning Career Counselor"
        className="fixed bottom-16 lg:bottom-6 right-5 z-40 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm px-4 py-3 rounded-full shadow-xl transition-all cursor-pointer"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">Talk to Counselor</span>
      </button>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#000000] border-t border-neutral-800 px-3 py-2.5 grid grid-cols-2 gap-2.5 shadow-2xl">
        <button
          type="button"
          onClick={() => onOpenModal('brochure', 'digital-marketing')}
          className="inline-flex items-center justify-center gap-1.5 bg-black text-white font-bold text-xs py-2.5 rounded-lg cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-amber-400" />
          Brochure
        </button>
        <button
          type="button"
          onClick={() => onOpenModal('apply', 'digital-marketing')}
          className="inline-flex items-center justify-center gap-1.5 bg-[#F5B800] text-[#000000] font-extrabold text-xs py-2.5 rounded-lg cursor-pointer"
        >
          Apply Now
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Interactive Modal System */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseModal();
          }}
        >
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden animate-modal-in">
            {/* Modal Header */}
            <div className="bg-[#000000] text-white px-6 py-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                  Yellow Learning
                </span>
                <h3 className="font-display font-extrabold text-lg text-white leading-snug">
                  {activeModal === 'apply' && 'Apply / Book Free Counseling'}
                  {activeModal === 'brochure' && 'Download Detailed Course Brochure'}
                  {activeModal === 'demo' && 'Register for Free Live Masterclass'}
                  {activeModal === 'hire' && 'Hire Yellow Learning Graduates'}
                  {activeModal === 'login' && 'Student LMS Portal Login'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onCloseModal}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {submitted ? (
                <div className="text-center py-6 space-y-3">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-display font-extrabold text-xl text-[#000000]">
                    {activeModal === 'login' ? 'OTP Sent to Registered Email' : 'Thank You! You’re All Set.'}
                  </h4>
                  <p className="text-sm text-slate-600 max-w-xs mx-auto">
                    {activeModal === 'brochure'
                      ? 'Your 2026 syllabus PDF & fee structure brochure is ready and has been dispatched to your inbox.'
                      : activeModal === 'hire'
                        ? 'Our Placement Director will reach out within 24 hours with curated candidate portfolios.'
                        : activeModal === 'login'
                          ? 'Please check your inbox for your one-time Yellow Learning LMS access link.'
                          : 'Our academic counselor will contact you shortly with upcoming cohort details and scholarship options.'}
                  </p>
                  <button
                    type="button"
                    onClick={onCloseModal}
                    className="mt-2 inline-flex items-center justify-center bg-[#000000] text-white font-bold text-sm px-6 py-2.5 rounded-xl cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : activeModal === 'login' && otpStep === 'authenticated' && studentProfile ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-display font-bold text-sm text-[#000000]">
                        Welcome back, {studentProfile.name}
                      </div>
                      <div className="text-xs text-slate-600">{studentProfile.email}</div>
                    </div>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Enrolled Track</span>
                      <span className="font-bold text-[#000000] text-right">
                        {studentProfile.courseTitle}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Cohort Batch</span>
                      <span className="font-semibold text-slate-800">{studentProfile.batchLabel}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Learning Mode</span>
                      <span className="font-semibold text-slate-800">{studentProfile.mode}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Fee Status</span>
                      <span className="font-bold uppercase text-emerald-700">
                        {studentProfile.paymentStatus.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2 pt-2 border-t border-slate-200">
                      <span className="text-slate-500 inline-flex items-center gap-1">
                        <Award className="w-3.5 h-3.5 text-amber-600" />
                        Certificate ID
                      </span>
                      <span className="font-mono font-bold text-[#000000]">
                        {studentProfile.certificateId}{' '}
                        {studentProfile.certificateIssued ? '(Issued)' : '(In Progress)'}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onCloseModal}
                    className="w-full bg-[#000000] text-white font-bold text-sm py-2.5 rounded-xl cursor-pointer"
                  >
                    Close Student Summary
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {formError && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium">
                      {formError}
                    </div>
                  )}

                  {activeModal === 'login' ? (
                    <>
                      <div>
                        <label htmlFor="m-login-email" className="block text-xs font-bold text-slate-700 mb-1">
                          Registered Student Email
                        </label>
                        <input
                          id="m-login-email"
                          type="email"
                          required
                          disabled={otpStep === 'verify'}
                          placeholder="aarav.sharma@yellowlearning.in"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 disabled:bg-slate-100 px-3.5 py-2.5 text-sm focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      {otpStep === 'verify' && (
                        <>
                          {otpHint && (
                            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
                              {otpHint}
                            </div>
                          )}
                          <div>
                            <label htmlFor="m-login-otp" className="block text-xs font-bold text-slate-700 mb-1">
                              6-Digit One-Time Code
                            </label>
                            <input
                              id="m-login-otp"
                              type="text"
                              required
                              maxLength={6}
                              placeholder="Enter 6-digit OTP"
                              value={otpCode}
                              onChange={(e) => setOtpCode(e.target.value)}
                              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono tracking-widest focus:outline-none focus:border-amber-500"
                            />
                          </div>
                        </>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full inline-flex items-center justify-center gap-2 bg-[#F5B800] hover:bg-amber-400 disabled:opacity-60 text-[#000000] font-extrabold text-sm py-3 rounded-xl transition-colors cursor-pointer"
                      >
                        {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                        {otpStep === 'email' ? 'Send 6-Digit Login OTP' : 'Verify OTP & Open Dashboard'}
                      </button>
                    </>
                  ) : (
                    <>
                      <div>
                        <label htmlFor="m-name" className="block text-xs font-bold text-slate-700 mb-1">
                          Full Name
                        </label>
                        <input
                          id="m-name"
                          type="text"
                          required
                          placeholder="Enter your full name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="m-phone" className="block text-xs font-bold text-slate-700 mb-1">
                            Phone / WhatsApp
                          </label>
                          <input
                            id="m-phone"
                            type="tel"
                            required
                            placeholder="+91 98765 43210"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-amber-500"
                          />
                        </div>
                        <div>
                          <label htmlFor="m-email" className="block text-xs font-bold text-slate-700 mb-1">
                            Email Address
                          </label>
                          <input
                            id="m-email"
                            type="email"
                            required
                            placeholder="you@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-amber-500"
                          />
                        </div>
                      </div>

                      {activeModal === 'hire' ? (
                        <div>
                          <label htmlFor="m-company" className="block text-xs font-bold text-slate-700 mb-1">
                            Company / Agency Name
                          </label>
                          <input
                            id="m-company"
                            type="text"
                            required
                            placeholder="e.g., Schbang / Growth Agency"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-amber-500"
                          />
                        </div>
                      ) : (
                        <>
                          <div>
                            <label htmlFor="m-course" className="block text-xs font-bold text-slate-700 mb-1">
                              Select Dedicated Course
                            </label>
                            <select
                              id="m-course"
                              value={course}
                              onChange={(e) => setCourse(e.target.value as CourseId)}
                              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-amber-500"
                            >
                              {COURSES.map((c) => (
                                <option key={c.id} value={c.id}>
                                  {c.title} ({c.fee})
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label htmlFor="m-mode" className="block text-xs font-bold text-slate-700 mb-1">
                              Preferred Learning Mode
                            </label>
                            <select
                              id="m-mode"
                              value={mode}
                              onChange={(e) => setMode(e.target.value)}
                              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-amber-500"
                            >
                              <option value="Live Online Cohort">Pan-India Live Online Cohort</option>
                              <option value="Offline Classroom">Offline Classroom Studio</option>
                            </select>
                          </div>
                        </>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full inline-flex items-center justify-center gap-2 bg-[#F5B800] hover:bg-amber-400 disabled:opacity-60 text-[#000000] font-extrabold text-sm py-3 rounded-xl shadow-sm transition-colors cursor-pointer"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            {activeModal === 'brochure'
                              ? 'Unlock & Download Brochure PDF'
                              : activeModal === 'demo'
                                ? 'Reserve My Free Demo Seat'
                                : activeModal === 'hire'
                                  ? 'Request Candidate Portfolios'
                                  : 'Submit Application Request'}
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
