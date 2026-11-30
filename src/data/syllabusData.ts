import type {
  AppDataResponse,
  ClassSyllabusResponse,
  GlobalSearchResponse,
} from '../types/syllabus';

export const SCHOOL_INFO = {
  name: '2 in 1 Omega Public School and Kindergarten',
  portalTitle: 'OMEGA SYLLABUS 2026',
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

export async function fetchLiveAppData(options?: {
  endpoint?: string;
  refresh?: boolean;
}): Promise<AppDataResponse> {
  const qs = buildApiQuery({
    endpoint: options?.endpoint,
    refresh: options?.refresh ? '1' : undefined,
  });
  const res = await fetch(`/api/app-data${qs}`);
  const data = (await res.json()) as AppDataResponse;
  if (!res.ok && !data.error) {
    throw new Error(`Server error (${res.status})`);
  }
  return data;
}

export async function fetchLiveClassSyllabus(
  className: string,
  options?: { endpoint?: string; refresh?: boolean }
): Promise<ClassSyllabusResponse> {
  const qs = buildApiQuery({
    endpoint: options?.endpoint,
    refresh: options?.refresh ? '1' : undefined,
  });
  const res = await fetch(`/api/syllabus/${encodeURIComponent(className)}${qs}`);
  const data = (await res.json()) as ClassSyllabusResponse;
  if (!res.ok && !data.error) {
    throw new Error(`Server error (${res.status})`);
  }
  return data;
}

export async function searchLiveSyllabus(
  query: string,
  options?: { endpoint?: string; signal?: AbortSignal }
): Promise<GlobalSearchResponse> {
  const qs = buildApiQuery({
    q: query,
    endpoint: options?.endpoint,
  });
  const res = await fetch(`/api/search${qs}`, { signal: options?.signal });
  const data = (await res.json()) as GlobalSearchResponse;
  if (!res.ok && !data.error) {
    throw new Error(`Server error (${res.status})`);
  }
  return data;
}
