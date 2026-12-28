import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  COURSES,
  FAQS,
  HIRING_PARTNERS,
  MEDIA_MENTIONS,
  MENTORS,
  PLACEMENT_STORIES,
  TOOL_CATEGORIES,
  TRUST_STATS,
  UPCOMING_BATCHES,
  type CourseId,
  type CourseItem,
  type ToolCategory,
} from '../data/instituteData';
import { fetchPublicBootstrap } from '../lib/api';

export interface InstituteAnnouncement {
  enabled: boolean;
  badge: string;
  message: string;
  cohortDate: string;
}

export interface InstituteContact {
  helplinePhone: string;
  admissionsEmail: string;
  whatsappNumber: string;
  campusesLabel: string;
}

export interface LiveInstituteState {
  courses: CourseItem[];
  batches: typeof UPCOMING_BATCHES;
  mentors: typeof MENTORS;
  placements: typeof PLACEMENT_STORIES;
  toolCategories: ToolCategory[];
  faqs: typeof FAQS;
  trustStats: typeof TRUST_STATS;
  hiringPartners: string[];
  mediaMentions: string[];
  announcement: InstituteAnnouncement;
  contact: InstituteContact;
  isLiveHydrated: boolean;
}

const DEFAULT_STATE: LiveInstituteState = {
  courses: COURSES,
  batches: UPCOMING_BATCHES,
  mentors: MENTORS,
  placements: PLACEMENT_STORIES,
  toolCategories: TOOL_CATEGORIES,
  faqs: FAQS,
  trustStats: TRUST_STATS,
  hiringPartners: HIRING_PARTNERS,
  mediaMentions: MEDIA_MENTIONS,
  announcement: {
    enabled: true,
    badge: 'Admissions Open',
    message:
      'New Pan-India Online & Classroom Cohorts starting 12 Jan 2027 — Limited seats per agency pod.',
    cohortDate: '12 Jan 2027',
  },
  contact: {
    helplinePhone: '+91 98765 43210',
    admissionsEmail: 'admissions@yellowlearning.in',
    whatsappNumber: '919876543210',
    campusesLabel: 'Pan-India Live Online & Studio Campuses',
  },
  isLiveHydrated: false,
};

const CATEGORY_META: Record<string, string> = {
  marketing: 'Digital Marketing & Analytics',
  ai: 'AI Tools & Automation',
  design: 'Graphic Designing',
  video: 'Video Editing & Motion',
};

const InstituteDataContext = createContext<LiveInstituteState>(DEFAULT_STATE);

export const InstituteDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<LiveInstituteState>(DEFAULT_STATE);

  useEffect(() => {
    let active = true;
    fetchPublicBootstrap().then((payload) => {
      if (!active || !payload) return;

      setState((prev) => {
        const nextCourses: CourseItem[] =
          payload.courses && payload.courses.length > 0
            ? payload.courses.map((c) => ({
                id: c.slug as CourseId,
                shortTitle: c.shortTitle,
                title: c.title,
                badge: c.badge,
                isFlagship: c.isFlagship,
                tagline: c.tagline,
                description: c.description,
                duration: c.duration,
                format: c.format,
                cohortSize: c.cohortSize,
                fee: c.fee,
                emi: c.emi,
                toolsCount: c.toolsCount,
                projectsCount: c.projectsCount,
                nextBatch: c.nextBatch,
                highlights: c.highlights || [],
                outcomes: c.outcomes || [],
                modules: c.modules || [],
              }))
            : prev.courses;

        const nextBatches =
          payload.batches && payload.batches.length > 0
            ? payload.batches.map((b) => ({
                course: b.courseTitle,
                courseId: b.courseSlug as CourseId,
                startDate: b.startDate,
                schedule: b.schedule,
                mode: b.mode,
                seatsLeft: b.status === 'closed' ? 'Waitlist Open' : `${b.seatsLeft} Seats Left`,
              }))
            : prev.batches;

        const nextMentors =
          payload.mentors && payload.mentors.length > 0
            ? payload.mentors.map((m) => ({
                name: m.name,
                role: m.role,
                experience: m.experience,
                specialty: m.specialty,
                photo: m.photoUrl || '/images/mentor-rohan.jpg',
              }))
            : prev.mentors;

        const nextPlacements =
          payload.placements && payload.placements.length > 0
            ? payload.placements.map((p) => ({
                name: p.name,
                course: p.course,
                before: p.before,
                after: p.after,
                ctc: p.ctc,
                quote: p.quote,
              }))
            : prev.placements;

        let nextToolCategories = prev.toolCategories;
        if (payload.tools && payload.tools.length > 0) {
          const grouped: Record<string, { name: string; role: string }[]> = {};
          for (const t of payload.tools) {
            if (!grouped[t.category]) grouped[t.category] = [];
            grouped[t.category].push({ name: t.name, role: t.role });
          }
          nextToolCategories = Object.entries(grouped).map(([id, tools]) => ({
            id,
            label: CATEGORY_META[id] || id,
            tools,
          }));
        }

        const nextFaqs =
          payload.faqs && payload.faqs.length > 0
            ? payload.faqs.map((f) => ({ q: f.question, a: f.answer }))
            : prev.faqs;

        const s = payload.settings;
        return {
          courses: nextCourses,
          batches: nextBatches,
          mentors: nextMentors,
          placements: nextPlacements,
          toolCategories: nextToolCategories,
          faqs: nextFaqs,
          trustStats: s?.trustStats?.length ? s.trustStats : prev.trustStats,
          hiringPartners: s?.hiringPartners?.length ? s.hiringPartners : prev.hiringPartners,
          mediaMentions: s?.mediaMentions?.length ? s.mediaMentions : prev.mediaMentions,
          announcement: s?.announcement ? { ...prev.announcement, ...s.announcement } : prev.announcement,
          contact: s?.contact ? { ...prev.contact, ...s.contact } : prev.contact,
          isLiveHydrated: true,
        };
      });
    });

    return () => {
      active = false;
    };
  }, []);

  return <InstituteDataContext.Provider value={state}>{children}</InstituteDataContext.Provider>;
};

export const useInstituteData = (): LiveInstituteState => useContext(InstituteDataContext);
