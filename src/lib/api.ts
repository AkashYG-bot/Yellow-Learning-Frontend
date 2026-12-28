const API_BASE = ((import.meta as unknown as { env?: Record<string, string> }).env?.VITE_API_BASE_URL || '')
  .trim()
  .replace(/\/+$/, '');

export const isBackendConfigured = (): boolean => Boolean(API_BASE);

export interface PublicLeadPayload {
  name: string;
  phone: string;
  email?: string;
  courseSlug: string;
  mode?: string;
  source: 'hero_quick_form' | 'apply_counseling' | 'brochure_download' | 'free_demo';
}

export interface PublicRecruiterPayload {
  name: string;
  phone: string;
  workEmail: string;
  companyName?: string;
  hiringTracks?: string[];
  notes?: string;
}

export interface StudentSessionProfile {
  name: string;
  email: string;
  courseTitle: string;
  batchLabel: string;
  mode: string;
  paymentStatus: string;
  certificateId: string;
  certificateIssued: boolean;
}

export interface PublicBootstrapPayload {
  courses?: Array<{
    slug: string;
    shortTitle: string;
    title: string;
    badge: string;
    isFlagship?: boolean;
    tagline: string;
    description: string;
    duration: string;
    format: string;
    cohortSize: string;
    fee: string;
    emi: string;
    toolsCount: string;
    projectsCount: string;
    nextBatch: string;
    highlights: string[];
    outcomes: string[];
    modules: Array<{
      number: string;
      title: string;
      duration: string;
      topics: string[];
      deliverable: string;
    }>;
  }>;
  batches?: Array<{
    courseSlug: string;
    courseTitle: string;
    startDate: string;
    schedule: string;
    mode: string;
    seatsLeft: number;
    status: string;
  }>;
  mentors?: Array<{
    name: string;
    role: string;
    experience: string;
    specialty: string;
    photoUrl: string;
  }>;
  placements?: Array<{
    name: string;
    course: string;
    before: string;
    after: string;
    ctc: string;
    quote: string;
  }>;
  tools?: Array<{
    category: 'marketing' | 'ai' | 'design' | 'video';
    name: string;
    role: string;
  }>;
  faqs?: Array<{
    question: string;
    answer: string;
  }>;
  settings?: {
    announcement?: {
      enabled: boolean;
      badge: string;
      message: string;
      cohortDate: string;
    };
    trustStats?: Array<{ value: string; label: string }>;
    placementKpis?: Array<{ stat: string; label: string }>;
    hiringPartners?: string[];
    mediaMentions?: string[];
    contact?: {
      helplinePhone: string;
      admissionsEmail: string;
      whatsappNumber: string;
      campusesLabel: string;
    };
  };
}

export async function fetchPublicBootstrap(): Promise<PublicBootstrapPayload | null> {
  if (!API_BASE) return null;
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4500);
    const res = await fetch(`${API_BASE}/api/public/bootstrap`, { signal: controller.signal });
    window.clearTimeout(timer);
    if (!res.ok) return null;
    const json = await res.json();
    return (json?.data as PublicBootstrapPayload) || null;
  } catch {
    return null;
  }
}

export async function submitPublicLead(payload: PublicLeadPayload): Promise<{ synced: boolean }> {
  if (!API_BASE) return { synced: false };
  try {
    const res = await fetch(`${API_BASE}/api/public/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody?.message || 'Unable to submit request right now.');
    }
    return { synced: true };
  } catch (err) {
    // If backend is sleeping or offline on free tier, gracefully avoid blocking user confirmation
    if (err instanceof TypeError) {
      return { synced: false };
    }
    throw err;
  }
}

export async function submitRecruiterInquiry(
  payload: PublicRecruiterPayload
): Promise<{ synced: boolean }> {
  if (!API_BASE) return { synced: false };
  try {
    const res = await fetch(`${API_BASE}/api/public/recruiters`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody?.message || 'Unable to submit recruiter inquiry right now.');
    }
    return { synced: true };
  } catch (err) {
    if (err instanceof TypeError) {
      return { synced: false };
    }
    throw err;
  }
}

export async function requestStudentOtp(
  email: string
): Promise<{ message: string; devPreviewOtp?: string; synced: boolean }> {
  if (!API_BASE) {
    return {
      message: 'Preview Mode: Use OTP 123456 to view sample LMS enrollment card.',
      devPreviewOtp: '123456',
      synced: false,
    };
  }
  const res = await fetch(`${API_BASE}/api/public/student/request-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body?.message || 'Could not send OTP to that email.');
  }
  return {
    message: body?.message || 'OTP sent to your registered email.',
    devPreviewOtp: body?.devPreviewOtp,
    synced: true,
  };
}

export async function verifyStudentOtp(
  email: string,
  otp: string
): Promise<StudentSessionProfile> {
  if (!API_BASE) {
    if (otp.trim() !== '123456') {
      throw new Error('In offline preview mode, enter 123456 to test the student portal.');
    }
    return {
      name: 'Aarav Sharma',
      email,
      courseTitle: 'Advanced Digital Marketing Program',
      batchLabel: '12 Jan 2027 Cohort',
      mode: 'Live Online Cohort',
      paymentStatus: 'paid',
      certificateId: 'YL-2026-DM-8492',
      certificateIssued: true,
    };
  }
  const res = await fetch(`${API_BASE}/api/public/student/verify-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, otp }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body?.message || 'Invalid or expired OTP.');
  }
  return body.data as StudentSessionProfile;
}
