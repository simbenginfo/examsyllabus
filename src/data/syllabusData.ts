import liveSnapshot from './liveSnapshot.json';
import type {
  AppDataResponse,
  ClassItem,
  ClassSyllabusResponse,
  GlobalSearchHit,
  GlobalSearchResponse,
} from '../types/syllabus';

interface SnapshotBundle {
  syncedAt: string;
  appData: AppDataResponse;
  syllabi: Record<string, ClassSyllabusResponse>;
}

const snapshot = liveSnapshot as unknown as SnapshotBundle;

export const SCHOOL_INFO = {
  name: snapshot.appData?.config?.school || '2 in 1 Omega Public School and Kindergarten',
  portalTitle: snapshot.appData?.config?.app || 'OMEGA SYLLABUS 2026',
  subtitle: 'Final Examination Syllabus Portal · Academic Year 2026',
  appsScriptUrl:
    'https://script.google.com/macros/s/AKfycbz-rI6ukWOoDnA7oldkGUjvu65F0DTpWzayxLKilf-YfJhhDD1FsdUAbQezlFGLJAU6/exec',
};

function buildApiQuery(params: Record<string, string | undefined>): string {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v) sp.set(k, v);
  }
  const qs = sp.toString();
  return qs ? `?${qs}` : '';
}

async function fetchJsonDirect<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    credentials: 'same-origin',
    headers: {
      Accept: 'application/json',
      ...init?.headers,
    },
  });

  const contentType = res.headers.get('content-type') || '';
  const rawText = await res.text();
  const trimmed = rawText.trimStart();

  if (
    trimmed.startsWith('<') ||
    (!contentType.includes('application/json') && !trimmed.startsWith('{'))
  ) {
    throw new Error('Live API returned HTML instead of JSON.');
  }

  const parsed = JSON.parse(rawText) as T & { ok?: boolean; error?: string };
  if (!res.ok && !parsed.error) {
    throw new Error(`Server error (${res.status})`);
  }
  return parsed;
}

export async function fetchLiveAppData(options?: {
  endpoint?: string;
  refresh?: boolean;
}): Promise<AppDataResponse> {
  const qs = buildApiQuery({
    endpoint: options?.endpoint,
    refresh: options?.refresh ? '1' : undefined,
  });

  try {
    const live = await fetchJsonDirect<AppDataResponse>(`/api/app-data${qs}`);
    if (live.ok && Array.isArray(live.classes) && live.classes.length > 0) {
      return live;
    }
    if (options?.endpoint) {
      return live;
    }
  } catch (err) {
    if (options?.endpoint) {
      throw err;
    }
  }

  // Fallback to synced Google Apps Script snapshot when browser iframe cookies or static hosting block /api/*
  return {
    ...snapshot.appData,
    classes: snapshot.appData.classes as ClassItem[],
  };
}

export async function fetchLiveClassSyllabus(
  className: string,
  options?: { endpoint?: string; refresh?: boolean }
): Promise<ClassSyllabusResponse> {
  const qs = buildApiQuery({
    endpoint: options?.endpoint,
    refresh: options?.refresh ? '1' : undefined,
  });

  try {
    const live = await fetchJsonDirect<ClassSyllabusResponse>(
      `/api/syllabus/${encodeURIComponent(className)}${qs}`
    );
    if (live.ok || options?.endpoint) {
      return live;
    }
  } catch (err) {
    if (options?.endpoint) {
      throw err;
    }
  }

  const fallback = snapshot.syllabi[className];
  if (fallback) {
    return fallback;
  }

  return {
    ok: false,
    notFound: true,
    error: `Syllabus tab for Class ${className} was not found.`,
    stats: { subjects: 0, lessons: 0 },
    subjects: [],
  };
}

export async function searchLiveSyllabus(
  query: string,
  options?: { endpoint?: string; signal?: AbortSignal }
): Promise<GlobalSearchResponse> {
  const qs = buildApiQuery({
    q: query,
    endpoint: options?.endpoint,
  });

  try {
    const live = await fetchJsonDirect<GlobalSearchResponse>(`/api/search${qs}`, {
      signal: options?.signal,
    });
    if (live.ok || options?.endpoint) {
      return live;
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    if (options?.endpoint) {
      throw err;
    }
  }

  const q = query.trim().toLowerCase();
  if (!q) return { ok: true, hits: [] };

  const hits: GlobalSearchHit[] = [];
  for (const cls of snapshot.appData.classes) {
    const syl = snapshot.syllabi[cls.name];
    if (!syl?.ok) continue;

    for (const subj of syl.subjects) {
      const subjMatch = subj.subject.toLowerCase().includes(q);
      for (const lesson of subj.lessons) {
        if (
          subjMatch ||
          String(lesson.no).toLowerCase().includes(q) ||
          String(lesson.detail).toLowerCase().includes(q) ||
          `class ${cls.name}`.toLowerCase().includes(q)
        ) {
          hits.push({
            className: cls.name,
            subject: subj.subject,
            teacher: subj.teacher,
            lessonNo: String(lesson.no || ''),
            detail: String(lesson.detail || ''),
          });
        }
      }
    }
  }

  return { ok: true, hits: hits.slice(0, 60) };
}
