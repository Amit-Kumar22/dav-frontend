import { api } from './api';
import { API_ENDPOINTS } from './config';

// ─── Features ────────────────────────────────────────────────────────────────
// Modules the company switches on or off per school from the company panel.
// Keys match the backend's SchoolFeature enum. This only hides menus and
// pages — the backend refuses the API calls of a switched-off feature itself.

export type Feature =
  | 'FEES'
  | 'SALARY'
  | 'TRANSPORT'
  | 'TIMETABLE'
  | 'HOMEWORK'
  | 'EXAMS'
  | 'COMMUNICATION'
  | 'NOTICES'
  | 'DOCUMENTS'
  | 'BRANCHES'
  | 'AI_ASSISTANT'
  | 'CHATBOT';

export type FeatureMap = Partial<Record<Feature, boolean>>;

/** Panel pages of each feature, without the role prefix (/principal, /teacher…). */
const FEATURE_PAGES: Record<Feature, string[]> = {
  FEES: ['fee-structure'],
  SALARY: ['salary-template', 'staff-salary', 'salary'],
  TRANSPORT: ['transport'],
  TIMETABLE: ['time-table'],
  HOMEWORK: ['homework'],
  EXAMS: ['exams'],
  COMMUNICATION: ['communication'],
  NOTICES: ['notice'],
  DOCUMENTS: ['documents'],
  BRANCHES: ['branches'],
  AI_ASSISTANT: ['ai-search'],
  CHATBOT: ['chatbot'],
};

/** The feature a panel path belongs to, or null for core pages. */
export function featureForPath(pathname: string): Feature | null {
  const [panel, page] = pathname.split('/').filter(Boolean);
  if (panel === 'transport') return 'TRANSPORT';
  const match = (Object.keys(FEATURE_PAGES) as Feature[]).find((feature) => FEATURE_PAGES[feature].includes(page));
  return match ?? null;
}

/** Anything not explicitly off counts as on, so an older backend or a failed lookup never hides a menu. */
export function isPathEnabled(pathname: string, features: FeatureMap): boolean {
  const feature = featureForPath(pathname);
  return feature === null || features[feature] !== false;
}

const CACHE_KEY = 'school.features';

/** Last known features — shown first so a switched-off menu doesn't flash on every page load. */
export function getCachedFeatures(): FeatureMap {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) ?? '{}');
  } catch {
    return {};
  }
}

export const getFeatures = async (): Promise<FeatureMap> => {
  const response = await api.get<FeatureMap>(API_ENDPOINTS.FREE.FEATURES);
  localStorage.setItem(CACHE_KEY, JSON.stringify(response.data));
  return response.data;
};
